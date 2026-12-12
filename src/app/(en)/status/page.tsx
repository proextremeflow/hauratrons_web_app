import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { ReleaseTag } from "@/components/products/release-tag";
import { getArea } from "@/data/areas";
import { getProduct, products } from "@/data/products";
import { countByStage, releases, releaseStageMeta, releaseStageOrder } from "@/data/releases";

export const metadata: Metadata = {
  title: "Release status",
  description:
    "Where every Hauratrons product stands: planned, in development, built, deployed or verified in production.",
};

export default function StatusPage() {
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
        title="Release status"
        lead={
          <p>
            One list of everything the studio makes and whether anyone can use it today. A
            product moves up only when there is evidence, and the date says when that evidence was
            last checked.
          </p>
        }
      >
        <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-5">
          {counts.map(({ stage, count }) => (
            <div key={stage} className="bg-obsidian p-4">
              <dt className="type-meta">{releaseStageMeta[stage].label}</dt>
              <dd className="type-heading mt-1 text-3xl">{count}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      <section aria-labelledby="stages" className="shell border-b border-line py-16">
        <h2 id="stages" className="type-heading text-3xl">
          What the stages mean
        </h2>
        <dl className="mt-8 grid gap-6 md:grid-cols-5">
          {releaseStageOrder.map((stage) => (
            <div key={stage} className="border-t border-line-strong pt-4">
              <dt>
                <ReleaseTag stage={stage} />
              </dt>
              <dd className="mt-2 text-ivory-soft">{releaseStageMeta[stage].description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="register" className="shell py-16">
        <h2 id="register" className="type-heading text-3xl">
          Every product and edition
        </h2>
        <table className="mt-8 w-full border-collapse text-left">
          <caption className="sr-only">Release stage of every product and edition</caption>
          <thead className="sr-only md:not-sr-only">
            <tr className="border-b border-line-strong">
              <th scope="col" className="type-meta py-3 pr-6 font-normal">
                Product
              </th>
              <th scope="col" className="type-meta py-3 pr-6 font-normal">
                Stage
              </th>
              <th scope="col" className="type-meta py-3 pr-6 font-normal">
                Evidence
              </th>
              <th scope="col" className="type-meta py-3 font-normal">
                Checked
              </th>
            </tr>
          </thead>
          <tbody>
            {ordered.map((release) => {
              const product = getProduct(release.product);
              if (!product) return null;
              const area = getArea(product.area);
              return (
                <tr
                  key={`${release.product}:${release.edition ?? ""}`}
                  className="grid grid-cols-1 gap-1 border-b border-line py-5 md:table-row md:py-0"
                >
                  <th scope="row" className="font-normal md:py-5 md:pr-6 md:align-top">
                    <Link
                      href={`/products/${product.slug}`}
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
                    <ReleaseTag stage={release.stage} />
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
                    <time dateTime={release.checkedOn}>{release.checkedOn}</time>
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
