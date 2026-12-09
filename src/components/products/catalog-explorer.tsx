"use client";

import { useState } from "react";
import type { Product, ProductCategory, ProductStatus } from "@/data/types";
import { categoryMeta, categoryOrder, statusMeta } from "@/data/status";
import { emptyCatalogFilters, filterProducts } from "@/data/catalog-search";
import { ProductCard } from "./product-card";

const fieldClass = "mt-2 block min-w-0 w-full border border-line-strong bg-obsidian px-3 py-3 text-ivory";

export function CatalogExplorer({ items }: { items: Product[] }) {
  const [filters, setFilters] = useState(emptyCatalogFilters);
  const matches = filterProducts(items, filters);

  return (
    <>
      <section aria-labelledby="catalog-filter-title" className="shell border-b border-line py-10">
        <h2 id="catalog-filter-title" className="type-heading text-2xl">Explore the catalog</h2>
        <p className="mt-2 text-ivory-soft">
          Search product descriptions, disciplines and planned features. Filter by field or development status.
        </p>
        <form aria-label="Product filters" role="search" className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr_1fr]"
          onSubmit={(event) => event.preventDefault()}>
          <label className="min-w-0">
            <span className="type-meta">Search products</span>
            <input type="search" value={filters.query} maxLength={160}
              onChange={(event) => setFilters({ ...filters, query: event.target.value })}
              className={fieldClass} placeholder="e.g. digital twin, music" autoComplete="off" />
          </label>
          <label className="min-w-0">
            <span className="type-meta">Field</span>
            <select className={fieldClass} value={filters.category}
              onChange={(event) => setFilters({ ...filters, category: event.target.value as ProductCategory | "all" })}>
              <option value="all">All fields</option>
              {categoryOrder.map((category) => <option key={category} value={category}>{categoryMeta[category].label}</option>)}
            </select>
          </label>
          <label className="min-w-0">
            <span className="type-meta">Development status</span>
            <select className={fieldClass} value={filters.status}
              onChange={(event) => setFilters({ ...filters, status: event.target.value as ProductStatus | "all" })}>
              <option value="all">All statuses</option>
              {(Object.keys(statusMeta) as ProductStatus[]).map((status) =>
                <option key={status} value={status}>{statusMeta[status].label}</option>)}
            </select>
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-3">
            <p role="status" className="type-meta">{matches.length} of {items.length} products</p>
            <button type="button" className="border border-line-strong px-4 py-2 text-ivory hover:border-bronze"
              onClick={() => setFilters(emptyCatalogFilters)}>Clear filters</button>
          </div>
        </form>
      </section>

      {matches.length === 0 && (
        <section className="shell py-16" aria-labelledby="catalog-empty-title">
          <h2 id="catalog-empty-title" className="type-heading text-2xl">No matching products</h2>
          <p className="mt-2 text-ivory-soft">Try a shorter search or clear the filters.</p>
        </section>
      )}

      {categoryOrder.map((category) => {
        const group = matches.filter((product) => product.category === category);
        if (!group.length) return null;
        return (
          <section key={category} aria-labelledby={`category-${category}`}
            className="shell grid gap-8 border-b border-line py-16 lg:grid-cols-[1fr_3fr]">
            <div>
              <h2 id={`category-${category}`} className="type-heading text-2xl">{categoryMeta[category].label}</h2>
              <p className="mt-2 text-ivory-soft">{categoryMeta[category].description}</p>
            </div>
            <ul className="grid gap-5 md:grid-cols-2">
              {group.map((product) => (
                <li key={product.slug} className={product.flagship ? "md:col-span-2" : ""}>
                  <ProductCard product={product} size={product.flagship ? "feature" : "compact"} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
