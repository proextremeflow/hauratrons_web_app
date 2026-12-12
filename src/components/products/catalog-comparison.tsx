"use client";

import { compareProducts } from "@/data/catalog-comparison";
import type { ProductView } from "@/i18n/content";
import type { Dictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { StatusTag } from "./status-tag";
import { useQueryState } from "./use-query-state";

export function CatalogComparison({ items, t }: { items: ProductView[]; t: Dictionary["comparison"] }) {
  const [compared, setCompared] = useQueryState("compare");
  // Unknown or repeated products in a hand-edited address leave their place empty.
  const slots = [0, 1, 2].map((index, _, all) => {
    const slug = compared.split(",")[index] ?? "";
    const repeated = all.slice(0, index).some((i) => compared.split(",")[i] === slug);
    return !repeated && items.some((item) => item.slug === slug) ? slug : "";
  });
  const selected = compareProducts(items, slots);

  return (
    <section className="shell border-b border-line py-12" aria-labelledby="compare-title">
      <h2 id="compare-title" className="type-heading text-2xl">{t.title}</h2>
      <p className="mt-2 text-ivory-soft">
        {t.intro}
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {slots.map((slug, index) => (
          <label key={index} className="min-w-0">
            <span className="type-meta">{format(t.slot, { n: index + 1 })}</span>
            <select className="mt-2 block w-full min-w-0 border border-line-strong bg-obsidian px-3 py-3 text-ivory"
              value={slug}
              onChange={(event) => {
                const value = event.target.value;
                const next = slots.map((entry, i) => (i === index ? value : entry));
                setCompared(next.some(Boolean) ? next.join(",") : "");
              }}>
              <option value="">{t.select}</option>
              {items.map((item) => <option key={item.slug} value={item.slug}
                disabled={slug !== item.slug && slots.includes(item.slug)}>{item.name}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="type-meta">{format(t.selected, { n: selected.length })}</p>
        <button type="button" className="border border-line-strong px-4 py-2 hover:border-bronze"
          onClick={() => setCompared("")}>{t.clear}</button>
      </div>
      {selected.length < 2 ? (
        <p className="mt-6 text-ivory-soft">{t.atLeastTwo}</p>
      ) : (
        <ul aria-label={t.list} className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {selected.map((item) => (
            <li key={item.slug} className="min-w-0 border border-line bg-panel p-5">
              <h3 className="type-heading break-words text-xl">{item.name}</h3>
              <p className="mt-2"><StatusTag status={item.statusView} /></p>
              <p className="type-meta mt-3">{item.categoryLabel}</p>
              <p className="mt-3 text-ivory-soft">{item.summary}</p>
              <h4 className="mt-5 font-semibold">{t.current}</h4>
              {item.current.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-ivory-soft">
                {item.current.map((feature) => <li key={feature}>{feature}</li>)}
              </ul> : <p className="mt-2 text-ivory-soft">{t.noCurrent}</p>}
              <h4 className="mt-5 font-semibold">{t.planned}</h4>
              {item.planned.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-ivory-soft">
                {item.planned.map((feature) => <li key={feature}>{feature}</li>)}
              </ul> : <p className="mt-2 text-ivory-soft">{t.noPlanned}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
