/**
 * Languages of the portal.
 *
 * English is the default and lives at the site root (`/`, `/products`, ...).
 * Every other language uses the same addresses under its prefix (`/pl`,
 * `/pl/products`, ...). The address alone decides the language: nothing is
 * stored and nobody is redirected.
 *
 * To add a language:
 * 1. add it here,
 * 2. add `src/i18n/<code>.json` (interface and page texts) and
 *    `src/i18n/content/<code>.json` (catalog texts),
 * 3. register both files in `dictionaries.ts` and `content.ts`.
 * The compiler and `i18n.test.ts` reject anything missing. Routes, metadata,
 * the sitemap and the language selector follow from this list.
 */
export const locales = ["en", "pl", "de", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { /** Name in its own language. */ name: string; /** Open Graph locale. */ og: string; /** For dates. */ intl: string }
> = {
  en: { name: "English", og: "en_GB", intl: "en-GB" },
  pl: { name: "Polski", og: "pl_PL", intl: "pl-PL" },
  de: { name: "Deutsch", og: "de_DE", intl: "de-DE" },
  es: { name: "Español", og: "es_ES", intl: "es-ES" },
};

/** Order shown in the language selector. */
export const selectorOrder: readonly Locale[] = ["pl", "en", "de", "es"];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
