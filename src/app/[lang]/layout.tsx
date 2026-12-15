import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteDocument, siteMetadata, siteViewport } from "@/components/layout/site-document";
import { defaultLocale, isLocale, locales } from "@/i18n/config";

export const viewport = siteViewport;

export function generateStaticParams() {
  return locales.filter((locale) => locale !== defaultLocale).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? siteMetadata(lang) : {};
}

export default async function LanguageLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <SiteDocument locale={lang}>{children}</SiteDocument>;
}
