import Link from "next/link";
import { notFound } from "next/navigation";
import { NeuralField } from "@/components/home/neural-field";
import { ReleaseNote } from "@/components/products/release-note";
import { StatusTag } from "@/components/products/status-tag";
import type { Locale } from "@/i18n/config";
import { findArea, getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { localizePath } from "@/i18n/routes";

export function ProductView({ slug, locale }: { slug: string; locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.product;
  const content = getContent(locale);
  const product = content.products.find((item) => item.slug === slug);
  if (!product) notFound();

  const related = product.related.flatMap((item) => content.products.filter(({ slug }) => slug === item));
  const area = findArea(content, product.area);
  const releases = content.releases.filter((item) => item.product === product.slug);
  const release = releases.find((item) => item.edition === undefined);
  const editionReleases = releases.filter((item) => item.edition !== undefined);

  return (
    <article>
      <header data-product={slug} className="product-cinema shell border-b border-line pb-14 pt-16 md:pt-24">
        <NeuralField />
        <nav aria-label={t.breadcrumb} className="type-meta mb-10">
          <Link href={localizePath("/products", locale)} className="link-quiet hover:text-ivory">
            {dictionary.products.title}
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <Link href={area.href} className="link-quiet hover:text-ivory">
            {area.label}
          </Link>
        </nav>
        <StatusTag status={product.statusView} />
        <h1 className="type-display mt-5 text-[clamp(2.25rem,11.5vw,3rem)] md:text-8xl">{product.name}</h1>
        <p className="type-heading prose-measure mt-8 text-2xl text-ivory md:text-3xl">
          {product.tagline}
        </p>
        <p className="prose-measure mt-6 text-lg text-ivory-soft">{product.summary}</p>
        {release?.url ? (
          <a
            href={release.url}
            rel="noopener"
            className="mt-10 inline-block bg-bronze px-8 py-4 text-lg font-semibold text-obsidian hover:bg-ivory"
          >
            {format(t.open, { host: product.name })} <span aria-hidden>↗</span>
          </a>
        ) : null}
      </header>

      <div className="shell grid gap-16 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-16">
          <section aria-labelledby="current">
            <h2 id="current" className="type-heading text-3xl">
              {t.current}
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
                {format(t.noBuild, { name: product.name })}
              </p>
            )}
          </section>

          {product.planned.length > 0 ? (
            <section aria-labelledby="planned">
              <h2 id="planned" className="type-heading text-3xl">
                {t.planned}
              </h2>
              <p className="mt-2 text-ivory-soft">{t.plannedNote}</p>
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

          {product.editions.length > 0 ? (
            <section aria-labelledby="editions">
              <h2 id="editions" className="type-heading text-3xl">
                {t.family}
              </h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {product.editions.map((edition) => (
                  <li key={edition.name} className="border border-line p-6">
                    <StatusTag status={edition.statusView} />
                    <h3 className="type-heading mt-3 text-xl">{edition.name}</h3>
                    <p className="mt-2 text-ivory-soft">{edition.summary}</p>
                    {editionReleases
                      .filter((item) => item.edition === edition.name)
                      .map((item) => (
                        <div key={item.edition} className="mt-4 border-t border-line pt-4">
                          <ReleaseNote release={item} locale={locale} />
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
            <h2 className="type-meta">{t.status}</h2>
            <p className="mt-2">{product.statusView.description}</p>
          </div>
          {release ? (
            <div>
              <h2 className="type-meta">
                <Link href={localizePath("/status", locale)} className="link-quiet hover:text-ivory">
                  {t.release}
                </Link>
              </h2>
              <div className="mt-2">
                <ReleaseNote release={release} locale={locale} />
              </div>
            </div>
          ) : null}
          <div>
            <h2 className="type-meta">{t.disciplines}</h2>
            <ul className="mt-2 space-y-1">
              {product.disciplines.map((discipline) => (
                <li key={discipline}>{discipline}</li>
              ))}
            </ul>
          </div>
          {related.length > 0 ? (
            <div>
              <h2 className="type-meta">{t.worksWith}</h2>
              <ul className="mt-2 space-y-1">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={item.href} className="link-quiet hover:text-bronze">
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
