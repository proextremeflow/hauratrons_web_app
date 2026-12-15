import Link from "next/link";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { SystemMap } from "@/components/home/system-map";
import { ProductRegister } from "@/components/products/product-register";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath } from "@/i18n/routes";

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home;
  const { areas, disciplines, principles, products, studio } = getContent(locale);
  const inDevelopment = products.filter((product) => !product.flagship);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="shell grid items-center gap-12 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
          <div className="relative z-10">
            <h1>
              <span className="type-display block text-[clamp(2.75rem,11vw,8.75rem)] min-[360px]:text-[clamp(3.25rem,11vw,8.75rem)]">
                Hauratrons
              </span>
              <span className="type-heading mt-4 block text-[clamp(1.35rem,3vw,2.25rem)] text-ivory-soft">
                {t.descriptor}
              </span>
            </h1>
            <p className="type-heading mt-12 text-[clamp(1.6rem,3.4vw,2.75rem)] text-bronze">
              {studio.slogan}
            </p>
            <p className="prose-measure mt-6 text-lg text-ivory-soft">{studio.description}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href={localizePath("/products", locale)}
                className="bg-bronze px-6 py-3 font-medium text-obsidian transition-colors hover:bg-ivory"
              >
                {t.explore}
              </Link>
              <Link href={localizePath("/roadmap", locale)} className="link-quiet text-ivory-soft hover:text-ivory">
                {t.seeRoadmap}
              </Link>
            </div>
          </div>

          <div aria-hidden className="relative mx-auto w-full max-w-md lg:max-w-none">
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 size-full scale-[1.45] rotate-30 opacity-35"
              fill="none"
            >
              <path
                d="M50 4 L89.84 27 L89.84 73 L50 96 L10.16 73 L10.16 27 Z"
                stroke="var(--color-graphite)"
                strokeWidth={0.6}
              />
            </svg>
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 size-full scale-[1.95] opacity-50"
              fill="none"
            >
              <path
                d="M50 4 L89.84 27 L89.84 73 L50 96 L10.16 73 L10.16 27 Z"
                stroke="var(--color-graphite)"
                strokeWidth={0.4}
              />
            </svg>
            <HauratronsMark animated className="relative aspect-square w-full" />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="shell grid gap-10 py-24 md:grid-cols-2 md:py-32">
        <h2 className="type-display text-4xl md:text-6xl">{studio.motto}</h2>
        <div className="prose-measure space-y-5 text-lg text-ivory-soft md:pt-3">
          {t.philosophy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Portal areas */}
      <section aria-labelledby="areas" className="shell py-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="areas" className="type-display text-4xl md:text-5xl">
            {t.areas}
          </h2>
          <Link href={localizePath("/status", locale)} className="link-quiet text-ivory-soft hover:text-ivory">
            {t.releaseStatus}
          </Link>
        </div>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <li key={area.area} className="bg-obsidian">
              <Link href={area.href} className="group block h-full p-6 md:p-8">
                <h3 className="type-heading text-2xl group-hover:text-bronze">{area.label}</h3>
                <p className="mt-3 text-ivory-soft">{area.description}</p>
              </Link>
            </li>
          ))}
          <li className="bg-obsidian">
            <Link href={localizePath("/about", locale)} className="group block h-full p-6 md:p-8">
              <h3 className="type-heading text-2xl group-hover:text-bronze">{t.studioArea}</h3>
              <p className="mt-3 text-ivory-soft">{t.studioAreaText}</p>
            </Link>
          </li>
        </ul>
      </section>

      {/* Flagship products and how they connect */}
      <section aria-labelledby="connected" className="shell py-12">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="connected" className="type-display text-4xl md:text-5xl">
            {t.connected}
          </h2>
          <p className="prose-measure text-ivory-soft">
            {t.connectedText}
          </p>
        </div>
        <SystemMap locale={locale} />
      </section>

      {/* Research areas */}
      <section aria-labelledby="fields" className="shell py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="fields" className="type-display text-4xl md:text-5xl">
              {t.fields}
            </h2>
            <p className="mt-6 text-ivory-soft">
              {t.fieldsText}
            </p>
          </div>
          <dl className="grid sm:grid-cols-2 sm:gap-x-10">
            {disciplines.map((field) => (
              <div key={field.name} className="border-t border-line py-6">
                <dt className="type-heading text-xl">{field.name}</dt>
                <dd className="mt-2 text-ivory-soft">{field.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* In development */}
      <section aria-labelledby="in-development" className="shell py-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="in-development" className="type-display text-4xl md:text-5xl">
            {t.also}
          </h2>
          <Link href={localizePath("/products", locale)} className="link-quiet text-ivory-soft hover:text-ivory">
            {t.openCatalog}
          </Link>
        </div>
        <ProductRegister items={inDevelopment} caption={t.registerCaption} labels={getDictionary(locale).register} />
      </section>

      {/* Studio */}
      <section aria-labelledby="studio" className="shell py-24 md:py-32">
        <div className="border border-line bg-panel/60 p-8 md:p-14">
          <h2 id="studio" className="type-display text-4xl md:text-5xl">
            {t.howItWorks}
          </h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h3 className="type-heading text-xl text-bronze">{principle.title}</h3>
                <p className="mt-3 text-ivory-soft">{principle.body}</p>
              </li>
            ))}
          </ul>
          <Link href={localizePath("/about", locale)} className="link-quiet mt-12 inline-block text-ivory-soft hover:text-ivory">
            {t.moreAbout}
          </Link>
        </div>
      </section>
    </>
  );
}
