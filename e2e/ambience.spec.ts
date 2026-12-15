import { expect, test, type Page } from "@playwright/test";

const picture = (page: Page) =>
  page.evaluate(() => document.querySelector<HTMLCanvasElement>("canvas.ambience")?.toDataURL() ?? "");
const drawn = (page: Page) =>
  page.evaluate(() => {
    const canvas = document.querySelector<HTMLCanvasElement>("canvas.ambience");
    if (!canvas?.width) return 0;
    return canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data.filter((v, i) => i % 4 === 3 && v > 0).length;
  });
const choose = (page: Page, style: string) =>
  page.addInitScript((value) => localStorage.setItem("hauratrons.style", value), style);

for (const style of ["cinema", "heaven", "limbo"]) {
  for (const path of ["/", "/products/lunaguard"]) {
    test(`${style}: the air of ${path} moves`, async ({ page }) => {
      await choose(page, style);
      await page.goto(path);
      await expect.poll(() => drawn(page)).toBeGreaterThan(100);
      const before = await picture(page);
      await expect.poll(() => picture(page)).not.toBe(before);
    });
  }

  test(`${style}: nothing is drawn with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await choose(page, style);
    await page.goto("/");
    await expect(page.locator("canvas.ambience")).toHaveCount(1);
    await page.waitForTimeout(700);
    expect(await drawn(page)).toBe(0);
  });
}
