import { expect, test } from "@playwright/test";

test("compare distinct products and reset", async ({ page }) => {
  await page.goto("/products");
  await page.getByLabel("Product 1", { exact: true }).selectOption("lunaguard");
  const second = page.getByLabel("Product 2", { exact: true });
  await expect(second.locator('option[value="lunaguard"]')).toBeDisabled();
  await second.selectOption("phantom-grid");
  const results = page.getByRole("list", { name: "Product comparison" });
  await expect(results.getByRole("heading", { name: "LunaGuard", exact: true })).toBeVisible();
  await expect(results.getByRole("heading", { name: "Phantom Grid", exact: true })).toBeVisible();
  await expect(results.getByRole("heading", { name: "Current capabilities" })).toHaveCount(2);
  await page.getByRole("button", { name: "Clear comparison" }).click();
  await expect(results).toHaveCount(0);
  await expect(second).toHaveValue("");
});
