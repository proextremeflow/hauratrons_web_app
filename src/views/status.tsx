import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { ReleaseTag } from "@/components/products/release-tag";
import { countByStage, releaseStageOrder } from "@/data/releases";
import type { Locale } from "@/i18n/config";
import { findArea, getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/i18n/format";

export function StatusView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).status;
  const prefix = getDictionary(locale).product.releasePrefix;
  const content = getContent(locale);
  const { products, releases, stages } = content;
  const counts = countByStage();
  const ordered = [...releases].sort(
    (a, b) =>
      products.findIndex((product) => product.slug === a.product) -
        products.findIndex((product) => product.slug === b.product) ||
      Number(a.edition !== undefined) - Number(b.edition !== undefined),
  );

  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <p>
            {t.lead}
          </p>
        }
      >
        <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-5">
          {counts.map(({ stage, count }) => (
            <div key={stage} className="bg-obsidian p-4">
              <dt className="type-meta">{stages[stage].label}</dt>
              <dd className="type-heading mt-1 text-3xl">{count}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      <section aria-labelledby="stages" className="shell border-b border-line py-16">
        <h2 id="stages" className="type-heading text-3xl">
          {t.stages}
        </h2>
        <dl className="mt-8 grid gap-6 md:grid-cols-5">
          {releaseStageOrder.map((stage) => (
            <div key={stage} className="border-t border-line-strong pt-4">
              <dt>
                <ReleaseTag stage={stages[stage]} prefix={prefix} />
              </dt>
              <dd className="mt-2 text-ivory-soft">{stages[stage].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="register" className="shell py-16">
        <h2 id="register" className="type-heading text-3xl">
          {t.every}
        </h2>
        <table className="mt-8 w-full border-collapse text-left">
          <caption className="sr-only">{t.caption}</caption>
          <thead className="sr-only md:not-sr-only">
            <tr className="border-b border-line-strong">
              <th scope="col" className="type-meta py-3 pr-6 font-normal">
                {t.product}
              </th>
              <th scope="col" className="type-meta py-3 pr-6 font-normal">
                {t.stage}
              </th>
              <th scope="col" className="type-meta py-3 pr-6 font-normal">
                {t.evidence}
              </th>
              <th scope="col" className="type-meta py-3 font-normal">
                {t.checked}
              </th>
            </tr>
          </thead>
          <tbody>
            {ordered.map((release) => {
              const product = products.find((item) => item.slug === release.product);
              if (!product) return null;
              const area = findArea(content, product.area);
              return (
                <tr
                  key={`${release.product}:${release.edition ?? ""}`}
                  className="grid grid-cols-1 gap-1 border-b border-line py-5 md:table-row md:py-0"
                >
                  <th scope="row" className="font-normal md:py-5 md:pr-6 md:align-top">
                    <Link
                      href={product.href}
                      className="type-heading text-lg hover:text-bronze"
                    >
                      {release.edition ?? product.name}
                    </Link>
                    <span className="type-meta block">
                      <Link href={area.href} className="link-quiet hover:text-ivory">
                        {area.label}
                      </Link>
                    </span>
                  </th>
                  <td className="md:whitespace-nowrap md:py-5 md:pr-6 md:align-top">
                    <ReleaseTag stage={release.stageView} prefix={prefix} />
                  </td>
                  <td className="text-ivory-soft md:py-5 md:pr-6 md:align-top">
                    {release.evidence}
                    {release.url ? (
                      <>
                        {" "}
                        <a href={release.url} className="link-quiet text-ivory" rel="noopener">
                          {new URL(release.url).host}
                        </a>
                      </>
                    ) : null}
                  </td>
                  <td className="type-meta md:whitespace-nowrap md:py-5 md:align-top">
                    <time dateTime={release.checkedOn}>{formatDate(release.checkedOn, locale)}</time>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}
