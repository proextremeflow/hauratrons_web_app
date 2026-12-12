import Link from "next/link";
import { ReleaseNote } from "@/components/products/release-note";
import { StatusTag } from "@/components/products/status-tag";
import { getProductsByArea } from "@/data/areas";
import { getEditionReleases, getRelease } from "@/data/releases";
import type { Area } from "@/data/types";

/** Every product of one portal area, with its release stage and evidence. */
export function AreaView({ area, label }: { area: Area; label: string }) {
  const items = getProductsByArea(area);

  return (
    <section aria-label={label} className="shell py-16">
      {items.length === 0 ? (
        <p className="text-ivory-soft">Nothing is listed in this area yet.</p>
      ) : (
        <ul className="space-y-10">
          {items.map((product) => {
            const release = getRelease(product.slug);
            const editions = getEditionReleases(product.slug);
            return (
              <li
                key={product.slug}
                className="grid gap-8 border border-line bg-panel/60 p-6 md:grid-cols-[2fr_1fr] md:p-10"
              >
                <div>
                  <StatusTag status={product.status} />
                  <h2 className="type-heading mt-4 text-3xl">
                    <Link href={`/products/${product.slug}`} className="hover:text-bronze">
                      {product.name}
                    </Link>
                  </h2>
                  <p className="mt-3 text-lg text-ivory">{product.tagline}</p>
                  <p className="prose-measure mt-3 text-ivory-soft">{product.summary}</p>
                  {editions.length > 0 ? (
                    <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                      {editions.map((edition) => (
                        <li key={edition.edition} className="border-t border-line-strong pt-4">
                          <h3 className="type-heading text-xl">{edition.edition}</h3>
                          <div className="mt-3">
                            <ReleaseNote release={edition} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <div className="md:border-l md:border-line md:pl-8">
                  <h3 className="type-meta mb-3">Release</h3>
                  {release ? <ReleaseNote release={release} /> : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
