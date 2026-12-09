import { categoryMeta, statusMeta } from "./status";
import type { Product, ProductCategory, ProductStatus } from "./types";

export type CatalogFilters = {
  query: string;
  category: ProductCategory | "all";
  status: ProductStatus | "all";
};

export const emptyCatalogFilters: CatalogFilters = {
  query: "",
  category: "all",
  status: "all",
};

function normalize(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/ł/g, "l");
}

/** Search only the existing public catalog. All words must match; filters combine with AND. */
export function filterProducts(items: readonly Product[], filters: CatalogFilters): Product[] {
  const tokens = normalize(filters.query).trim().split(/\s+/).filter(Boolean);
  return items.filter((product) => {
    if (filters.category !== "all" && product.category !== filters.category) return false;
    if (filters.status !== "all" && product.status !== filters.status) return false;
    if (!tokens.length) return true;
    const searchable = normalize([
      product.name, product.slug, product.tagline, product.summary,
      categoryMeta[product.category].label, statusMeta[product.status].label,
      ...product.disciplines, ...product.current, ...product.planned,
      ...(product.editions ?? []).flatMap((edition) => [edition.name, edition.summary]),
    ].join(" "));
    return tokens.every((token) => searchable.includes(token));
  });
}
