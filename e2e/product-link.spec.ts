import { expect, test } from "@playwright/test";

const address = "https://lunaguard.51-161-178-207.sslip.io/#/safety";

for (const [path, name] of [
  ["/products/lunaguard", "Open LunaGuard"],
  ["/pl/products/lunaguard", "Otwórz LunaGuard"],
  ["/de/products/lunaguard", "LunaGuard öffnen"],
  ["/es/products/lunaguard", "Abrir LunaGuard"],
] as const) {
  test(`${path} offers a clear way into the running product`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole("article").getByRole("link", { name, exact: true });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute("href", address);
  });
}

for (const [path, name] of [
  ["/ai-laboratory", "Open Hauratrons AI Lab"],
  ["/pl/ai-laboratory", "Otwórz Hauratrons AI Lab"],
  ["/pl/products/ai-lab", "Otwórz Hauratrons AI Lab"],
] as const) {
  test(`${path} offers a clear way to the AI Lab sign-in page`, async ({ page }) => {
    await page.goto(path);
    const button = page.getByRole("main").getByRole("link", { name, exact: true });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute("href", "https://hauratrons-lab.51-161-178-207.sslip.io/");
  });
}

test("a product without a public address offers no such button", async ({ page }) => {
  await page.goto("/products/phantom-grid");
  await expect(page.getByRole("link", { name: "Open Phantom Grid" })).toHaveCount(0);
});
