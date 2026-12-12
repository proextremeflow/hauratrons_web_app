"use client";

import { useState } from "react";
import type { Product } from "@/data/types";
import { compareProducts } from "@/data/catalog-comparison";
import { categoryMeta } from "@/data/status";
import { StatusTag } from "./status-tag";

export function CatalogComparison({ items }: { items: Product[] }) {
  const [slots, setSlots] = useState(["", "", ""]);
  const selected = compareProducts(items, slots);

  return (
    <section className="shell border-b border-line py-12" aria-labelledby="compare-title">
      <h2 id="compare-title" className="type-heading text-2xl">Compare products</h2>
      <p className="mt-2 text-ivory-soft">
        Select up to three products. Compare their purpose, existing capabilities and planned work, not an estimated readiness score.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {slots.map((slug, index) => (
          <label key={index} className="min-w-0">
            <span className="type-meta">Product {index + 1}</span>
            <select className="mt-2 block w-full min-w-0 border border-line-strong bg-obsidian px-3 py-3 text-ivory"
              value={slug}
              onChange={(event) => {
                const value = event.target.value;
                setSlots((previous) => previous.map((entry, i) => i === index ? value : entry));
              }}>
              <option value="">Select a product</option>
              {items.map((item) => <option key={item.slug} value={item.slug}
                disabled={slug !== item.slug && slots.includes(item.slug)}>{item.name}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="type-meta">Selected for comparison: {selected.length} of 3</p>
        <button type="button" className="border border-line-strong px-4 py-2 hover:border-bronze"
          onClick={() => setSlots(["", "", ""])}>Clear comparison</button>
      </div>
      {selected.length < 2 ? (
        <p className="mt-6 text-ivory-soft">Select at least two products to compare.</p>
      ) : (
        <ul aria-label="Product comparison" className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {selected.map((item) => (
            <li key={item.slug} className="min-w-0 border border-line bg-panel p-5">
              <h3 className="type-heading break-words text-xl">{item.name}</h3>
              <p className="mt-2"><StatusTag status={item.status} /></p>
              <p className="type-meta mt-3">{categoryMeta[item.category].label}</p>
              <p className="mt-3 text-ivory-soft">{item.summary}</p>
              <h4 className="mt-5 font-semibold">Current capabilities</h4>
              {item.current.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-ivory-soft">
                {item.current.map((feature) => <li key={feature}>{feature}</li>)}
              </ul> : <p className="mt-2 text-ivory-soft">No current capabilities listed.</p>}
              <h4 className="mt-5 font-semibold">Planned capabilities</h4>
              {item.planned.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-ivory-soft">
                {item.planned.map((feature) => <li key={feature}>{feature}</li>)}
              </ul> : <p className="mt-2 text-ivory-soft">No planned capabilities listed.</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
