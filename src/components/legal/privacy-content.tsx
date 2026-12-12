import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath } from "@/i18n/routes";

/** Privacy notice. One component for every locale; the text lives in the dictionary. */
export function PrivacyContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).privacy;

  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <>
            <p>{t.lead}</p>
            <p className="type-meta mt-6">{t.updated}</p>
          </>
        }
      />
      {t.sections.map((section) => (
        <section
          key={section.id}
          aria-labelledby={`privacy-${section.id}`}
          className="shell grid gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr]"
        >
          <h2 id={`privacy-${section.id}`} className="type-heading text-2xl">
            {section.title}
          </h2>
          <div className="prose-measure space-y-4 text-ivory-soft">
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items.length > 0 ? (
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-bronze" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}
      <p className="shell py-12">
        <Link href={localizePath("/contact", locale)} className="link-quiet text-ivory-soft hover:text-ivory">
          {t.contactLink}
        </Link>
      </p>
    </>
  );
}
