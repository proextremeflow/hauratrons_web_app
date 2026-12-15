"use client";

import { filterProducts } from "@/data/catalog-search";
import type { ProductCategory, ProductStatus } from "@/data/types";
import type { ProductView } from "@/i18n/content";
import type { Dictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { ProductCard } from "./product-card";
import { useQueryState } from "./use-query-state";

const fieldClass = "mt-2 block min-w-0 w-full border border-line-strong bg-obsidian px-3 py-3 text-ivory";

type CatalogExplorerProps = {
  items: ProductView[];
  /** In display order. */
  categories: { id: ProductCategory; label: string; description: string }[];
  statuses: { id: ProductStatus; label: string }[];
  t: Dictionary["explorer"];
};

export function CatalogExplorer({ items, categories, statuses, t }: CatalogExplorerProps) {
  const [query, setQuery] = useQueryState("q");
  const [field, setField] = useQueryState("field");
  const [state, setState] = useQueryState("status");
  // Values from a hand-edited address that do not exist count as "all".
  const category = categories.find((item) => item.id === field)?.id ?? "all";
  const status = statuses.find((item) => item.id === state)?.id ?? "all";
  const matches = filterProducts(items, { query, category, status });

  return (
    <>
      <section aria-labelledby="catalog-filter-title" className="shell border-b border-line py-10">
        <h2 id="catalog-filter-title" className="type-heading text-2xl">{t.title}</h2>
        <p className="mt-2 text-ivory-soft">
          {t.intro}
        </p>
        <form aria-label={t.form} role="search" className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr_1fr]"
          onSubmit={(event) => event.preventDefault()}>
          <label className="min-w-0">
            <span className="type-meta">{t.search}</span>
            <input type="search" value={query} maxLength={160}
              onChange={(event) => setQuery(event.target.value)}
              className={fieldClass} placeholder={t.placeholder} autoComplete="off" />
          </label>
          <label className="min-w-0">
            <span className="type-meta">{t.field}</span>
            <select className={fieldClass} value={category}
              onChange={(event) => setField(event.target.value === "all" ? "" : event.target.value)}>
              <option value="all">{t.allFields}</option>
              {categories.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label className="min-w-0">
            <span className="type-meta">{t.status}</span>
            <select className={fieldClass} value={status}
              onChange={(event) => setState(event.target.value === "all" ? "" : event.target.value)}>
              <option value="all">{t.allStatuses}</option>
              {statuses.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3 md:col-span-3">
            <p role="status" className="type-meta">{format(t.count, { n: matches.length, total: items.length })}</p>
            <button type="button" className="border border-line-strong px-4 py-2 text-ivory hover:border-bronze"
              onClick={() => { setQuery(""); setField(""); setState(""); }}>{t.clear}</button>
          </div>
        </form>
      </section>

      {matches.length === 0 && (
        <section className="shell py-16" aria-labelledby="catalog-empty-title">
          <h2 id="catalog-empty-title" className="type-heading text-2xl">{t.emptyTitle}</h2>
          <p className="mt-2 text-ivory-soft">{t.emptyText}</p>
        </section>
      )}

      {categories.map(({ id, label, description }) => {
        const group = matches.filter((product) => product.category === id);
        if (!group.length) return null;
        return (
          <section key={id} aria-labelledby={`category-${id}`}
            className="shell grid gap-8 border-b border-line py-16 lg:grid-cols-[1fr_3fr]">
            <div>
              <h2 id={`category-${id}`} className="type-heading text-2xl">{label}</h2>
              <p className="mt-2 text-ivory-soft">{description}</p>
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
