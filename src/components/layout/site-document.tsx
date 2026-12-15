import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { localeMeta, type Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";
import { siteUrl } from "@/lib/site";
import "@/app/globals.css";

/** Defaults shared by every page of one language. */
export function siteMetadata(locale: Locale): Metadata {
  const { studio } = getContent(locale);
  return {
    metadataBase: siteUrl(),
    title: {
      default: `${studio.name} — ${studio.slogan}`,
      template: `%s — ${studio.shortName}`,
    },
    description: studio.description,
    applicationName: studio.name,
    twitter: { card: "summary_large_image" },
  };
}

export const siteViewport: Viewport = { themeColor: "#0c1016", colorScheme: "dark" };

/** The whole HTML document around a page, in one language. */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { common, header } = getDictionary(locale);
  return (
    <html lang={locale} className="antialiased">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-bronze px-4 py-2 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {common.skipToContent}
        </a>
        <SiteHeader
          locale={locale}
          navigation={getContent(locale).navigation}
          labels={{
            home: common.homeLabel,
            primary: header.primary,
            allSections: header.allSections,
            close: header.close,
            language: format(header.language, { language: localeMeta[locale].name }),
            languages: header.languages,
          }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
