import Link from "next/link";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { LanguageLinks } from "@/components/layout/language-links";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { navigation, products, studio } = getContent(locale);

  return (
    <footer className="mt-32 border-t border-line">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <HauratronsMark className="size-12" />
          <p className="type-heading mt-6 text-xl">{studio.name}</p>
          <p className="mt-2 text-ivory-soft">{studio.motto}</p>
          <div className="mt-6">
            <LanguageLinks locale={locale} label={t.footer.languages} />
          </div>
        </div>

        <nav aria-label={t.footer.studioNav}>
          <h2 className="type-meta mb-4">{t.footer.studio}</h2>
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory-soft hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.productsNav}>
          <h2 className="type-meta mb-4">{t.footer.products}</h2>
          <ul className="space-y-2">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={product.href} className="text-ivory-soft hover:text-ivory">
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="shell flex flex-wrap justify-between gap-4 border-t border-line py-6">
        <p className="type-meta">{studio.slogan}</p>
        <p className="type-meta">{t.common.everythingConnected}</p>
      </div>
    </footer>
  );
}
