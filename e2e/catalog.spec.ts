import { expect, test } from "@playwright/test";

test("catalog filters, empty state and reset", async ({ page }) => {
  await page.goto("/products");
  const search = page.getByRole("searchbox", { name: "Search products" });
  await page.getByRole("combobox", { name: "Field", exact: true }).selectOption("security");
  await page.getByRole("combobox", { name: "Development status", exact: true }).selectOption("prototype");
  await expect(page.getByRole("status")).toContainText("2 of");
  await search.fill("operator console");
  await expect(page.getByRole("heading", { name: "LunaGuard", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Phantom Grid", exact: true })).toHaveCount(0);
  await search.fill("no-matching-product-zz");
  await expect(page.getByRole("heading", { name: "No matching products" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText("0 of");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(search).toHaveValue("");
  await expect(page.getByRole("heading", { name: "Plot Armor", exact: true })).toBeVisible();
});
