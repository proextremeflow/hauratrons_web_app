import { productSlugs } from "@/data/slugs";
import { defaultLocale, isLocale, locales, type Locale } from "./config";

/**
 * Every page of the portal except the product pages, as a language-neutral
 * path. Each one exists in every language.
 */
export const staticPaths = [
  "/",
  "/products",
  "/games",
  "/software",
  "/ai-laboratory",
  "/hardware",
  "/media",
  "/status",
  "/about",
  "/web-apps",
  "/plugins",
  "/documentation",
  "/devlog",
  "/roadmap",
  "/security",
  "/contact",
  "/privacy",
] as const;
export type StaticPath = (typeof staticPaths)[number];

/** Path of the prerendered "page not found" page that the proxy shows with status 404. */
export const notFoundPath = "/page-not-found";

const known = new Set<string>([...staticPaths, ...productSlugs.map((slug) => `/products/${slug}`)]);

/** All language-neutral page paths, product pages included. */
export const allPaths: readonly string[] = [...known];

export function isStaticPath(path: string): path is StaticPath {
  return (staticPaths as readonly string[]).includes(path);
}

/** `/products` in Polish is `/pl/products`; in the default language it stays as it is. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Splits an address into its language and its language-neutral path. */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.replace(/(.)\/+$/, "$1");
  const [, first = "", ...rest] = clean.split("/");
  if (first !== defaultLocale && isLocale(first)) {
    return { locale: first, path: `/${rest.join("/")}` };
  }
  return { locale: defaultLocale, path: clean || "/" };
}

/** The language-neutral path of an existing page, or null when there is no such page. */
export function knownPath(pathname: string): string | null {
  const { path } = splitPath(pathname);
  return known.has(path) ? path : null;
}

/** The same page in another language; from an unknown address, that language's home page. */
export function switchPath(pathname: string, to: Locale): string {
  return localizePath(knownPath(pathname) ?? "/", to);
}

/** Metadata `alternates`: canonical address and the same page in every language. */
export function alternatesFor(path: string, locale: Locale) {
  return {
    canonical: localizePath(path, locale),
    languages: {
      ...Object.fromEntries(locales.map((item) => [item, localizePath(path, item)])),
      "x-default": localizePath(path, defaultLocale),
    } as Record<Locale | "x-default", string>,
  };
}
