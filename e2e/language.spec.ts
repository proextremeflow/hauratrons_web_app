import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const button = (page: Page) => page.getByTestId("language-button");
const list = (page: Page) => page.locator("header ul").filter({ has: page.locator("a[hreflang]") });

async function choose(page: Page, name: string) {
  await button(page).click();
  await list(page).getByRole("link", { name }).click();
}

test("shows the current language and offers the four languages in order", async ({ page }) => {
  await page.goto("/pl");
  await expect(button(page)).toHaveText("PL");
  await expect(button(page)).toHaveAttribute("aria-expanded", "false");
  await expect(list(page)).toBeHidden();
  await button(page).click();
  await expect(button(page)).toHaveAttribute("aria-expanded", "true");
  await expect(list(page).getByRole("link")).toHaveText(["Polski", "English", "Deutsch", "Español"]);
  const current = list(page).locator('[aria-current="true"]');
  await expect(current).toHaveText("Polski");
  await expect(current.locator("svg")).toBeVisible();
  const results = await new AxeBuilder({ page }).include("header").analyze();
  expect(results.violations.map((item) => item.id)).toEqual([]);
});

test("keeps the product when the language changes, and the language afterwards", async ({ page }) => {
  await page.goto("/products/plot-armor");
  await choose(page, "Deutsch");
  await expect(page).toHaveURL(/\/de\/products\/plot-armor$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await page.locator("header").getByRole("link", { name: /Hauratrons/ }).click();
  await expect(page).toHaveURL(/\/de$/);
  await choose(page, "English");
  await expect(page).toHaveURL(/:\d+\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("keeps catalog filters, comparison and fragment", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("combobox", { name: "Field", exact: true }).selectOption("security");
  await page.getByRole("combobox", { name: "Product 1", exact: true }).selectOption("lunaguard");
  await page.getByRole("combobox", { name: "Product 2", exact: true }).selectOption("phantom-grid");
  await expect(page).toHaveURL(/field=security/);
  await expect(page).toHaveURL(/compare=lunaguard/);
  await page.evaluate(() => window.history.replaceState(null, "", `${window.location.href}#main`));
  await choose(page, "Español");
  await expect(page).toHaveURL(/\/es\/products\?.*#main$/);
  await expect(page.locator("select").filter({ has: page.locator('option[value="security"]') })).toHaveValue("security");
  await expect(page.locator("main").getByRole("heading", { name: "LunaGuard", exact: true }).first()).toBeVisible();
  // Two filtered products and two compared ones.
  await expect(page.getByRole("status")).toContainText("2 de 12");
  await page.reload();
  await expect(page.getByRole("status")).toContainText("2 de 12");
});

test("ignores filter values that do not exist", async ({ page }) => {
  await page.goto("/products?field=nope&status=x&compare=lunaguard,lunaguard,zzz");
  await expect(page.getByRole("status")).toContainText("12 of 12");
  await expect(page.getByRole("combobox", { name: "Product 1", exact: true })).toHaveValue("lunaguard");
  await expect(page.getByRole("combobox", { name: "Product 2", exact: true })).toHaveValue("");
});

test("works with the keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard use is checked on desktop");
  await page.goto("/roadmap");
  await button(page).focus();
  await page.keyboard.press("Enter");
  const focused = page.locator(":focus");
  await expect(focused).toHaveText("English");
  await page.keyboard.press("ArrowDown");
  await expect(focused).toHaveText("Deutsch");
  await page.keyboard.press("End");
  await expect(focused).toHaveText("Español");
  await page.keyboard.press("ArrowDown");
  await expect(focused).toHaveText("Polski");
  await page.keyboard.press("Escape");
  await expect(list(page)).toBeHidden();
  await expect(button(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Home");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/pl\/roadmap$/);
});

test("closes on an outside click and never shares the screen with the menu", async ({ page }) => {
  await page.goto("/de/about");
  const menu = page.locator("header button[aria-controls]").last();
  await button(page).click();
  await expect(list(page)).toBeVisible();
  await page.locator("h1").click({ position: { x: 4, y: 4 } });
  await expect(list(page)).toBeHidden();
  await button(page).click();
  await menu.click();
  await expect(list(page)).toBeHidden();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await button(page).click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(list(page)).toBeVisible();
});

test.describe("header at every width", () => {
  for (const width of [320, 390, 430, 768, 1024, 1280, 1366, 1920, 3440]) {
    for (const prefix of ["", "/pl", "/de", "/es"]) {
      test(`${prefix || "/"} at ${width} px`, async ({ page, isMobile }) => {
        test.skip(isMobile, "widths are set explicitly, once");
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`${prefix}/products`);
        await button(page).click();
        const boxes = await page.evaluate(() => {
          const box = (element: Element) => {
            const { left, right, top, bottom } = element.getBoundingClientRect();
            return { left, right, top, bottom };
          };
          const row = document.querySelector("header .shell")!;
          return {
            parts: [...row.children].flatMap((child) =>
              child.matches("div") ? [...child.children] : [child],
            ).filter((child) => (child as HTMLElement).offsetWidth > 0).map(box),
            list: box(document.querySelector("header ul:has(a[hreflang])")!),
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        });
        expect(boxes.overflow).toBeLessThanOrEqual(0);
        // Brand, navigation, language, menu: one row, in order, nothing touching.
        for (let i = 1; i < boxes.parts.length; i += 1) {
          expect(boxes.parts[i].left).toBeGreaterThanOrEqual(boxes.parts[i - 1].right + 8);
        }
        for (const part of boxes.parts) expect(part.bottom).toBeLessThanOrEqual(64);
        expect(boxes.parts.at(-1)!.right).toBeLessThanOrEqual(width);
        expect(boxes.list.left).toBeGreaterThanOrEqual(0);
        expect(boxes.list.right).toBeLessThanOrEqual(width);
      });
    }
  }
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("pages are complete and the footer changes the language", async ({ page }) => {
    await page.goto("/pl/products/lunaguard");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("LunaGuard");
    await page.locator("footer").getByRole("link", { name: "Deutsch" }).click();
    await expect(page).toHaveURL(/\/de\/products\/lunaguard$/);
  });
});
