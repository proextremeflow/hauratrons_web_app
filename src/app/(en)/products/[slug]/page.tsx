import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReleaseNote } from "@/components/products/release-note";
import { StatusTag } from "@/components/products/status-tag";
import { getArea } from "@/data/areas";
import { getProduct, getRelated, products } from "@/data/products";
import { getEditionReleases, getRelease } from "@/data/releases";
import { statusMeta } from "@/data/status";

// Every catalog product is prerendered. Unknown slugs fall through to notFound().
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: { title: product.name, description: product.summary },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelated(product);
  const area = getArea(product.area);
  const release = getRelease(product.slug);
  const editionReleases = getEditionReleases(product.slug);

  return (
    <article>
      <header className="shell border-b border-line pb-14 pt-16 md:pt-24">
        <nav aria-label="Breadcrumb" className="type-meta mb-10">
          <Link href="/products" className="link-quiet hover:text-ivory">
            Products
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <Link href={area.href} className="link-quiet hover:text-ivory">
            {area.label}
          </Link>
        </nav>
        <StatusTag status={product.status} />
        <h1 className="type-display mt-5 text-5xl md:text-8xl">{product.name}</h1>
        <p className="type-heading prose-measure mt-8 text-2xl text-ivory md:text-3xl">
          {product.tagline}
        </p>
        <p className="prose-measure mt-6 text-lg text-ivory-soft">{product.summary}</p>
      </header>

      <div className="shell grid gap-16 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-16">
          <section aria-labelledby="current">
            <h2 id="current" className="type-heading text-3xl">
              What exists today
            </h2>
            {product.current.length > 0 ? (
              <ul className="mt-6 border-t border-line">
                {product.current.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-4">
                    <span aria-hidden className="mt-2 size-2 shrink-0 rotate-45 bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-ivory-soft">
                No public build yet. {product.name} is defined as a concept; the plan below shows
                where it is heading.
              </p>
            )}
          </section>

          {product.planned.length > 0 ? (
            <section aria-labelledby="planned">
              <h2 id="planned" className="type-heading text-3xl">
                Planned
              </h2>
              <p className="mt-2 text-ivory-soft">Not built yet. Order and scope may change.</p>
              <ul className="mt-6 border-t border-line">
                {product.planned.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-4 text-ivory-soft">
                    <span
                      aria-hidden
                      className="mt-2 size-2 shrink-0 rotate-45 border border-ivory-faint"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {product.editions ? (
            <section aria-labelledby="editions">
              <h2 id="editions" className="type-heading text-3xl">
                Product family
              </h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {product.editions.map((edition) => (
                  <li key={edition.name} className="border border-line p-6">
                    <StatusTag status={edition.status} />
                    <h3 className="type-heading mt-3 text-xl">{edition.name}</h3>
                    <p className="mt-2 text-ivory-soft">{edition.summary}</p>
                    {editionReleases
                      .filter((item) => item.edition === edition.name)
                      .map((item) => (
                        <div key={item.edition} className="mt-4 border-t border-line pt-4">
                          <ReleaseNote release={item} />
                        </div>
                      ))}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-10 lg:border-l lg:border-line lg:pl-10">
          <div>
            <h2 className="type-meta">Status</h2>
            <p className="mt-2">{statusMeta[product.status].description}</p>
          </div>
          {release ? (
            <div>
              <h2 className="type-meta">
                <Link href="/status" className="link-quiet hover:text-ivory">
                  Release
                </Link>
              </h2>
              <div className="mt-2">
                <ReleaseNote release={release} />
              </div>
            </div>
          ) : null}
          <div>
            <h2 className="type-meta">Disciplines</h2>
            <ul className="mt-2 space-y-1">
              {product.disciplines.map((discipline) => (
                <li key={discipline}>{discipline}</li>
              ))}
            </ul>
          </div>
          {related.length > 0 ? (
            <div>
              <h2 className="type-meta">Works with</h2>
              <ul className="mt-2 space-y-1">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/products/${item.slug}`} className="link-quiet hover:text-bronze">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
