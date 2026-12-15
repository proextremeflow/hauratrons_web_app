import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { pages } from "./pages";

const KEY = "hauratrons.style";
const background = { cinema: "rgb(9, 9, 11)", heaven: "rgb(245, 249, 253)", limbo: "rgb(54, 59, 61)" };
const pageStyle = (page: Page) => page.evaluate(() => document.documentElement.dataset.style);
const stored = (page: Page) => page.evaluate((key) => localStorage.getItem(key), KEY);

test("a new visitor gets the cinema look and nothing is stored", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".cinema .style-option[aria-pressed=true]")).toHaveText("Cinema");
  await expect(page.locator("input[type=range]")).toHaveCount(0);
  expect(await stored(page)).toBeNull();
});

test("the hero switches the look, and it lasts on other pages and languages", async ({ page }) => {
  const messages: string[] = [];
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type())) messages.push(message.text());
  });
  await page.goto("/");
  for (const [name, style] of [["Limbo", "limbo"], ["Cinema", "cinema"], ["Heaven", "heaven"]] as const) {
    const button = page.locator(".cinema").getByRole("button", { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("html")).toHaveCSS("background-color", background[style]);
    await expect(page.locator("canvas.ambience")).toHaveCount(1);
    expect(await stored(page)).toBe(style);
  }
  await page.goto("/pl/status");
  expect(await pageStyle(page)).toBe("heaven");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#f5f9fd");
  expect(messages).toEqual([]);
});

test("every page offers the switch: in the header, or in the menu on a phone", async ({ page, isMobile }) => {
  await page.goto("/status");
  if (isMobile) await page.getByRole("button", { name: "All sections" }).click();
  await page.locator("header").getByRole("button", { name: "Limbo", exact: true }).click();
  expect(await pageStyle(page)).toBe("limbo");
});

test("an unknown stored value falls back to the default look", async ({ page }) => {
  await page.addInitScript((key) => localStorage.setItem(key, "unknown"), KEY);
  await page.goto("/");
  expect(await pageStyle(page)).toBe("cinema");
});

// The default look is covered by quality.spec.ts.
for (const style of ["heaven", "limbo"] as const) {
  test.describe(`${style}: accessibility (axe, WCAG 2.2 AA rules)`, () => {
    for (const { path } of pages) {
      test(`${path} has no automatically detectable violations`, async ({ page }) => {
        await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [KEY, style]);
        await page.goto(path);
        expect(await pageStyle(page)).toBe(style);
        // Axe skips contrast on top of pictures, so measure against the plain page colour.
        await page.addStyleTag({ content: "html{background-image:none!important}" });
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(
          results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((node) => node.html.slice(0, 120)) })),
        ).toEqual([]);
      });
    }
  });
}
