import { describe, expect, it } from "vitest";
import { getContent } from "@/i18n/content";
import { compareProducts } from "./catalog-comparison";

const { products } = getContent("en");

describe("catalog comparison", () => {
  it("preserves selection order and drops duplicates and unknown slugs", () => {
    const ids = ["phantom-grid", "missing", "lunaguard", "phantom-grid"];
    expect(compareProducts(products, ids).map((item) => item.slug)).toEqual(["phantom-grid", "lunaguard"]);
  });
  it("limits the comparison to three known products", () => {
    const ids = products.map((item) => item.slug);
    expect(compareProducts(products, ids).map((item) => item.slug)).toEqual(ids.slice(0, 3));
  });
  it("does not mutate the source or selections", () => {
    const ids = ["plot-armor", "plot-armor"];
    const before = JSON.stringify(products);
    compareProducts(products, ids);
    expect(ids).toEqual(["plot-armor", "plot-armor"]);
    expect(JSON.stringify(products)).toBe(before);
  });
});
