import { locales, type Locale } from "../src/i18n/config";
import { allPaths, localizePath } from "../src/i18n/routes";

/** Every public page in every language: the same list the site is built from. */
export const pages: ReadonlyArray<{ path: string; lang: Locale }> = locales.flatMap((lang) =>
  allPaths.map((path) => ({ path: localizePath(path, lang), lang })),
);
