import Link from "next/link";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath } from "@/i18n/routes";

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  const { disciplines, principles, studio } = getContent(locale);
  return (
    <>
      <PageIntro title={t.title} lead={<p>{studio.description}</p>} />

      <section className="shell grid gap-12 border-b border-line py-20 lg:grid-cols-[1fr_1.4fr]">
        <HauratronsMark className="mx-auto w-full max-w-xs" title={t.markAlt} />
        <div className="prose-measure space-y-5 text-lg text-ivory-soft">
          <h2 className="type-heading text-3xl text-ivory">{t.mark}</h2>
          {t.markText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="principles" className="shell border-b border-line py-20">
        <h2 id="principles" className="type-display text-4xl md:text-5xl">
          {t.principles}
        </h2>
        <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((principle) => (
            <li key={principle.title} className="border-t border-line-strong pt-5">
              <h3 className="type-heading text-2xl">{principle.title}</h3>
              <p className="mt-3 text-ivory-soft">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fields" className="shell py-20">
        <h2 id="fields" className="type-display text-4xl md:text-5xl">
          {t.disciplines}
        </h2>
        <p className="prose-measure mt-6 text-ivory-soft">
          {t.disciplinesText}
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {disciplines.map((field) => (
            <li key={field.name} className="border border-line px-4 py-2 text-ivory-soft">
              {field.name}
            </li>
          ))}
        </ul>
        <Link href={localizePath("/products", locale)} className="link-quiet mt-12 inline-block text-ivory-soft hover:text-ivory">
          {t.see}
        </Link>
      </section>
    </>
  );
}
