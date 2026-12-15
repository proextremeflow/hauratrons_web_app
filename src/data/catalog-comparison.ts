import type { Product } from "./types";

/** Preserve selection order; do not compare a product with itself. */
export function compareProducts<T extends Pick<Product, "slug">>(items: readonly T[], slugs: readonly string[]): T[] {
  const index = new Map(items.map((item) => [item.slug, item]));
  return [...new Set(slugs)]
    .flatMap((slug) => {
      const item = index.get(slug);
      return item ? [item] : [];
    })
    .slice(0, 3);
}
