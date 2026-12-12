import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { CatalogComparison } from "@/components/products/catalog-comparison";
import { CatalogExplorer } from "@/components/products/catalog-explorer";
import { StatusTag } from "@/components/products/status-tag";
import { products } from "@/data/products";
import { statusMeta } from "@/data/status";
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

      <CatalogComparison items={products} />
      <CatalogExplorer items={products} />
    </>
  );
}
