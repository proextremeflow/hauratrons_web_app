import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function SecurityView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).security;
  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <p>
            {t.lead}
          </p>
        }
      />
      <section aria-labelledby="commitments" className="shell border-b border-line py-16">
        <h2 id="commitments" className="sr-only">
          {t.commitmentsTitle}
        </h2>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {t.commitments.map((item) => (
            <li key={item.title} className="border-b border-line py-8">
              <h3 className="type-heading text-2xl">{item.title}</h3>
              <p className="mt-3 text-ivory-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="website" className="shell grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 id="website" className="type-heading text-3xl">
          {t.websiteTitle}
        </h2>
        <ul className="space-y-4 text-ivory-soft">
          {t.website.map((line) => (
            <li key={line} className="flex gap-4">
              <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-bronze" />
              {line}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="report" className="shell grid gap-8 pb-8 lg:grid-cols-[1fr_2fr]">
        <h2 id="report" className="type-heading text-3xl">
          {t.reportTitle}
        </h2>
        <p className="prose-measure text-ivory-soft">
          {t.report}
        </p>
      </section>
    </>
  );
}
