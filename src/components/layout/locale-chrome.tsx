import Link from "next/link";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { routes, type Locale } from "@/i18n/config";
import { messages } from "@/i18n/messages";
import { studio } from "@/data/studio";

/**
 * Header and footer for locales other than English. The English site has its
 * own, richer chrome. This one is small on purpose: few pages, no menu panel.
 */
export function LocaleHeader({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const other: Locale = locale === "pl" ? "en" : "pl";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-obsidian/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link
          href={routes[locale].home}
          className="flex items-center gap-3"
          aria-label={`${studio.name}, ${t.nav.home}`}
        >
          <HauratronsMark className="size-8" />
          <span className="type-heading hidden text-[1.05rem] min-[400px]:inline">{studio.shortName}</span>
        </Link>
        <nav aria-label={t.nav.label}>
          <ul className="flex items-center gap-4 text-[0.95rem] sm:gap-6">
            <li>
              <Link href={routes[locale].privacy} className="text-ivory-soft hover:text-ivory">
                {t.nav.privacy}
              </Link>
            </li>
            <li>
              <Link href={routes[locale].contact} className="text-ivory-soft hover:text-ivory">
                {t.nav.contact}
              </Link>
            </li>
            <li>
              <LanguageSwitch
                to={other}
                label={t.nav.otherLanguage}
                className="text-bronze hover:text-ivory"
              />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function LocaleFooter({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <footer className="mt-32 border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-10">
        <div className="flex items-center gap-4">
          <HauratronsMark className="size-10" />
          <div>
            <p className="type-heading text-lg">{studio.name}</p>
            <p className="type-meta mt-1">{studio.slogan}</p>
          </div>
        </div>
        <ul className="flex gap-6 text-ivory-soft">
          <li>
            <Link href={routes[locale].privacy} className="hover:text-ivory">
              {t.nav.privacy}
            </Link>
          </li>
          <li>
            <Link href={routes[locale].contact} className="hover:text-ivory">
              {t.nav.contact}
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
