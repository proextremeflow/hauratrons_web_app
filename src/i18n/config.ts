/**
 * Locales and routes.
 *
 * English is the default and lives at the site root (`/`, `/privacy`, ...).
 * Polish lives under `/pl`. Adding a language means: add it to `locales`,
 * add its routes here, add its dictionary in `messages.ts` (the compiler and
 * the unit tests reject a dictionary with missing keys) and add a route
 * folder with its own root layout.
 */
export const locales = ["en", "pl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type RouteKey = "home" | "privacy" | "contact";

export const routes: Record<Locale, Record<RouteKey, string>> = {
  en: { home: "/", privacy: "/privacy", contact: "/contact" },
  pl: { home: "/pl", privacy: "/pl/prywatnosc", contact: "/pl/kontakt" },
};

/** Metadata `alternates` for a page that exists in every locale. */
export function alternatesFor(key: RouteKey, locale: Locale) {
  return {
    canonical: routes[locale][key],
    languages: {
      en: routes.en[key],
      pl: routes.pl[key],
      "x-default": routes[defaultLocale][key],
    },
  };
}

/**
 * The page in locale `to` that corresponds to `pathname`, for language
 * switchers. Pages that exist in every locale map to their translation; any
 * other page falls back to the home page of the target locale, because linking
 * to a URL that does not exist would be worse than linking to the home page.
 */
export function alternatePath(pathname: string, to: Locale): string {
  const clean = pathname.split(/[?#]/)[0].replace(/(.)\/+$/, "$1");
  for (const key of Object.keys(routes.en) as RouteKey[]) {
    if (locales.some((locale) => routes[locale][key] === clean)) {
      return routes[to][key];
    }
  }
  return routes[to].home;
}
