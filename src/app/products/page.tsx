import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { ProductCard } from "@/components/products/product-card";
import { StatusTag } from "@/components/products/status-tag";
import { getProductsByCategory } from "@/data/products";
import { categoryMeta, categoryOrder, statusMeta } from "@/data/status";
import type { ProductStatus } from "@/data/types";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The Hauratrons product catalog: games, security and simulation, AI technology, electronics, learning tools and creative work, each with its real status.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        title="Products"
        lead={
          <p>
            Every product is an independent project with its own code and release cycle. Each one
            carries its real stage of development: what is listed as current runs today; everything
            else is marked as planned.
          </p>
        }
      >
        <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {(Object.keys(statusMeta) as ProductStatus[]).map((status) => (
            <div key={status} className="flex items-center gap-2">
              <dt>
                <StatusTag status={status} />
              </dt>
              <dd className="sr-only">{statusMeta[status].description}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      {categoryOrder.map((category) => {
        const items = getProductsByCategory(category);
        if (items.length === 0) return null;
        return (
          <section
            key={category}
            aria-labelledby={`category-${category}`}
            className="shell grid gap-8 border-b border-line py-16 lg:grid-cols-[1fr_3fr]"
          >
            <div>
              <h2 id={`category-${category}`} className="type-heading text-2xl">
                {categoryMeta[category].label}
              </h2>
              <p className="mt-2 text-ivory-soft">{categoryMeta[category].description}</p>
            </div>
            <ul className="grid gap-5 md:grid-cols-2">
              {items.map((product) => (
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
