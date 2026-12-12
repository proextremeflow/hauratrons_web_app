import { describe, expect, it } from "vitest";
import { emptyCatalogFilters, filterProducts } from "./catalog-search";
import { getContent } from "@/i18n/content";

const { products } = getContent("en");

describe("catalog discovery", () => {
  it("preserves the source order with blank filters", () => {
    expect(filterProducts(products, { ...emptyCatalogFilters, query: "   " })).toEqual(products);
  });
  it("matches words across fields regardless of case or accents", () => {
    const found = filterProducts(products, { ...emptyCatalogFilters, query: "LUNAGUARD opérator" });
    expect(found.some((product) => product.slug === "lunaguard")).toBe(true);
    expect(filterProducts(products, { ...emptyCatalogFilters, query: "LunaGuard nowherezz" })).toEqual([]);
  });
  it("combines category and status", () => {
    const found = filterProducts(products, { ...emptyCatalogFilters, category: "security", status: "prototype" });
    expect(found.map((product) => product.slug)).toEqual(["lunaguard", "phantom-grid"]);
    expect(filterProducts(products, { ...emptyCatalogFilters, status: "available" })).toEqual([]);
  });
  it("does not mutate the source catalog", () => {
    const before = JSON.stringify(products);
    filterProducts(products, { ...emptyCatalogFilters, query: "music" });
    expect(JSON.stringify(products)).toBe(before);
  });
  it("searches the texts of the chosen language, with or without diacritics", () => {
    const slugs = (locale: "pl" | "de", query: string) =>
      filterProducts(getContent(locale).products, { ...emptyCatalogFilters, query }).map((product) => product.slug);
    expect(slugs("pl", "muzyka").length).toBeGreaterThan(0);
    expect(slugs("pl", "bezpieczeństwo")).toEqual(slugs("pl", "bezpieczenstwo"));
    expect(slugs("pl", "bezpieczeństwo").length).toBeGreaterThan(0);
  });
});
