import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { richText } from "@/i18n/rich-text";
import { localizePath } from "@/i18n/routes";

export function DocumentationView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).documentation;
  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <p>
            {richText(t.lead, (label) => (
              <Link href={localizePath("/products", locale)} className="link-quiet text-ivory">
                {label}
              </Link>
            ))}
          </p>
        }
      />
      <section aria-labelledby="standard" className="shell py-16">
        <h2 id="standard" className="type-heading text-3xl">
          {t.standard}
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {t.rules.map((rule) => (
            <li key={rule.title} className="border-t border-line-strong pt-5">
              <h3 className="type-heading text-xl text-bronze">{rule.title}</h3>
              <p className="mt-3 text-ivory-soft">{rule.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
