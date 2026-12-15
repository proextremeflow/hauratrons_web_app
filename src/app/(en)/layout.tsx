import { SiteDocument, siteMetadata, siteViewport } from "@/components/layout/site-document";

// English, the default language, has no prefix. Every other language: `app/[lang]`.
export const metadata = siteMetadata("en");
export const viewport = siteViewport;

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
