import Link from "next/link";
import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import { OpenProduct } from "@/components/products/open-product";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { richText } from "@/i18n/rich-text";
import { localizePath } from "@/i18n/routes";

export function AiLaboratoryView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).aiLaboratory;
  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <>
            <p>
              {richText(t.lead, (label) => (
                <Link href={localizePath("/products/resonance-engine", locale)} className="link-quiet text-ivory">
                  {label}
                </Link>
              ))}
            </p>
            <OpenProduct slug="ai-lab" locale={locale} />
          </>
        }
      />
      <section aria-labelledby="method" className="shell border-b border-line py-16">
        <h2 id="method" className="type-heading text-3xl">
          {t.method}
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2">
          {t.methods.map((method) => (
            <li key={method.title} className="border-t border-line-strong pt-5">
              <h3 className="type-heading text-xl text-bronze">{method.title}</h3>
              <p className="mt-3 text-ivory-soft">{method.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <AreaView area="ai-laboratory" label={t.projects} locale={locale} />
      <section aria-labelledby="private" className="shell border-t border-line py-16">
        <h2 id="private" className="type-heading text-3xl">
          {t.private}
        </h2>
        <p className="prose-measure mt-4 text-ivory-soft">
          {t.privateText}
        </p>
      </section>
    </>
  );
}
