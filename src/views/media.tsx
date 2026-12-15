import Link from "next/link";
import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { richText } from "@/i18n/rich-text";
import { localizePath } from "@/i18n/routes";

export function MediaView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).media;
  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <p>
            {richText(t.lead, (label) => (
              <Link href={localizePath("/products/creative-lab", locale)} className="link-quiet text-ivory">
                {label}
              </Link>
            ))}
          </p>
        }
      />
      <section aria-label={t.formatsLabel} className="shell py-16">
        <ul className="grid gap-x-12 md:grid-cols-2">
          {t.formats.map((format) => (
            <li key={format.title} className="border-b border-line py-8">
              <h2 className="type-heading text-2xl">{format.title}</h2>
              <p className="mt-3 text-ivory-soft">{format.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <AreaView area="creative" label={t.list} locale={locale} />
    </>
  );
}
