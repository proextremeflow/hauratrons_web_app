import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pages } from "./pages";

test.describe("accessibility (axe, WCAG 2.2 AA rules)", () => {
  for (const { path } of pages) {
    test(`${path} has no automatically detectable violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
      ).toEqual([]);
    });
  }
});

test.describe("responsive layout", () => {
  for (const { path } of pages) {
    test(`${path} has no horizontal overflow`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("narrow screens (320 px wide)", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const { path } of pages) {
    test(`${path} has no horizontal overflow and no broken word in the title`, async ({ page, isMobile }) => {
      test.skip(isMobile, "the narrow viewport is checked once, on the desktop project");
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      // `overflow-wrap` would hide a title word that is too long by cutting it.
      const tooLong = await page.locator("h1").evaluate((title) => {
        title.style.overflowWrap = "normal";
        title.style.hyphens = "manual";
        return title.scrollWidth - title.clientWidth;
      });
      expect(tooLong).toBeLessThanOrEqual(0);
    });
  }
});

test("the first Tab stop is the skip link", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard navigation is checked on desktop");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toHaveAttribute("href", "#main");
});
