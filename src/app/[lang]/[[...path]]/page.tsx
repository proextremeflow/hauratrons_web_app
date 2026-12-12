import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { allPaths, notFoundPath } from "@/i18n/routes";
import { NotFoundView } from "@/views/not-found";
import { PageContent, pageMetadata } from "@/views/pages";

/**
 * Every page in every language except English, from the same views. The whole
 * list is prerendered; the proxy answers any other address with 404.
 */
export function generateStaticParams() {
  return locales
    .filter((locale) => locale !== defaultLocale)
    .flatMap((lang) =>
      [...allPaths, notFoundPath].map((path) => ({ lang, path: path.split("/").filter(Boolean) })),
    );
}

type Params = PageProps<"/[lang]/[[...path]]">["params"];

async function resolve(params: Params): Promise<{ locale: Locale; path: string }> {
  const { lang, path = [] } = await params;
  if (!isLocale(lang)) notFound();
  return { locale: lang, path: `/${path.join("/")}` };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[[...path]]">): Promise<Metadata> {
  const { locale, path } = await resolve(params);
  if (path === notFoundPath) {
    return { title: getDictionary(locale).notFound.title, robots: { index: false } };
  }
  return pageMetadata(path, locale);
}

export default async function LocalizedPage({ params }: PageProps<"/[lang]/[[...path]]">) {
  const { locale, path } = await resolve(params);
  if (path === notFoundPath) return <NotFoundView locale={locale} />;
  return <PageContent path={path} locale={locale} />;
}
