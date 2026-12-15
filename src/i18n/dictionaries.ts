import type { Locale } from "./config";
import de from "./de.json";
import en from "./en.json";
import es from "./es.json";
import pl from "./pl.json";

/**
 * Interface and page texts. English defines the shape; a key missing in
 * another language is a compile error, and `i18n.test.ts` also rejects extra
 * keys, empty texts, different list lengths and lost placeholders.
 *
 * Import this from Server Components only and hand the texts to client
 * components as props, so that no dictionary is sent to the browser.
 */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, pl, de, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
