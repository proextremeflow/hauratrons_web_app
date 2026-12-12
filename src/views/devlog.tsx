import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { formatDate } from "@/i18n/format";

export function DevlogView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).devlog;
  const { devlog, products } = getContent(locale);
  return (
    <>
      <PageIntro
        title={t.title}
        lead={<p>{t.lead}</p>}
      />
      <ol className="shell py-10">
        {devlog.map((entry) => {
          const product = products.find((item) => item.slug === entry.product);
          return (
            <li
              key={entry.id}
              className="grid gap-4 border-b border-line py-10 md:grid-cols-[12rem_1fr]"
            >
              <div className="type-meta space-y-1">
                <time dateTime={entry.date} className="block">
                  {formatDate(entry.date, locale)}
                </time>
                {product ? (
                  <Link href={product.href} className="link-quiet block">
                    {product.name}
                  </Link>
                ) : null}
              </div>
              <article>
                <h2 className="type-heading text-2xl">{entry.title}</h2>
                <p className="prose-measure mt-3 text-ivory-soft">{entry.body}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </>
  );
}
