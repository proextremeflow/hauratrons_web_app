import { expect, test, type Page } from "@playwright/test";

const picture = (page: Page) =>
  page.evaluate(() => document.querySelector<HTMLCanvasElement>("canvas.neurons")?.toDataURL() ?? "");

/** How bright the canvas is in a square around a point of the screen. */
const brightness = (page: Page, x: number, y: number) =>
  page.evaluate(
    ([px, py]) => {
      const canvas = document.querySelector<HTMLCanvasElement>("canvas.neurons")!;
      const box = canvas.getBoundingClientRect();
      const scale = canvas.width / box.width;
      const size = Math.round(120 * scale);
      const data = canvas
        .getContext("2d")!
        .getImageData(Math.round((px - box.left) * scale - size / 2), Math.round((py - box.top) * scale - size / 2), size, size).data;
      let sum = 0;
      for (let i = 3; i < data.length; i += 4) sum += data[i];
      return sum;
    },
    [x, y],
  );

for (const path of ["/", "/products/lunaguard"]) {
  test(`${path} shows neurons that move on their own`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("canvas.neurons")).toHaveCount(1);
    // The first frame is drawn after the canvas has been measured.
    await expect.poll(async () => (await picture(page)).length).toBeGreaterThan(5000);
    const before = await picture(page);
    await expect.poll(() => picture(page)).not.toBe(before);
  });
}

test("with reduced motion the neurons stand still and still answer the pointer", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect.poll(async () => (await picture(page)).length).toBeGreaterThan(5000);
  await page.waitForTimeout(400);
  const still = await picture(page);
  await page.waitForTimeout(600);
  expect(await picture(page)).toBe(still);

  const dark = await brightness(page, 250, 300);
  await page.mouse.move(250, 300);
  await expect.poll(() => brightness(page, 250, 300)).toBeGreaterThan(dark * 1.2);
});

test("the network lights up under a moving pointer and fades once the pointer rests", async ({ page }) => {
  await page.goto("/");
  await expect.poll(async () => (await picture(page)).length).toBeGreaterThan(5000);
  const asleep = await brightness(page, 250, 300);
  for (let i = 0; i <= 10; i++) await page.mouse.move(200 + i * 5, 300);
  await expect.poll(() => brightness(page, 250, 300), { intervals: [50] }).toBeGreaterThan(asleep * 1.5);
  await expect.poll(() => brightness(page, 250, 300), { timeout: 12_000 }).toBeLessThan(asleep * 1.25);
});
