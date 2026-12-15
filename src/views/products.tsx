import { PageIntro } from "@/components/layout/page-intro";
import { CatalogComparison } from "@/components/products/catalog-comparison";
import { CatalogExplorer } from "@/components/products/catalog-explorer";
import { StatusTag } from "@/components/products/status-tag";
import { categoryOrder, statusMeta } from "@/data/status";
import type { ProductStatus } from "@/data/types";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";

export function ProductsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const content = getContent(locale);
  const statuses = (Object.keys(statusMeta) as ProductStatus[]).map((id) => ({ id, ...content.statuses[id] }));
  return (
    <>
      <PageIntro
        title={t.products.title}
        lead={
          <p>
            {t.products.lead}
          </p>
        }
      >
        <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {statuses.map((status) => (
            <div key={status.id} className="flex items-center gap-2">
              <dt>
                <StatusTag status={status} />
              </dt>
              <dd className="sr-only">{status.description}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      <CatalogComparison items={content.products} t={t.comparison} />
      <CatalogExplorer
        items={content.products}
        categories={categoryOrder.map((id) => ({ id, ...content.categories[id] }))}
        statuses={statuses}
        t={t.explorer}
      />
    </>
  );
}
