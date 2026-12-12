import type { Metadata, Viewport } from "next";
import { LocaleFooter, LocaleHeader } from "@/components/layout/locale-chrome";
import { studio } from "@/data/studio";
import { messages } from "@/i18n/messages";
import { siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: `${studio.name} — ${studio.slogan}`,
    template: `%s — ${studio.shortName}`,
  },
  applicationName: studio.name,
  openGraph: {
    type: "website",
    siteName: studio.name,
    title: studio.name,
    locale: "pl_PL",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0c1016",
  colorScheme: "dark",
};

export default function PolishLayout({ children }: LayoutProps<"/pl">) {
  return (
    <html lang="pl" className="antialiased">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 bg-bronze px-4 py-2 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {messages.pl.skipToContent}
        </a>
        <LocaleHeader locale="pl" />
        <main id="main" className="flex-1">
          {children}
        </main>
        <LocaleFooter locale="pl" />
      </body>
    </html>
  );
}
