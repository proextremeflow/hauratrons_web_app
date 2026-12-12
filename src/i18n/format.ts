import { localeMeta, type Locale } from "./config";

/** Replaces `{name}` placeholders. */
export function format(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}

/** A calendar date (`2026-12-06`) written out in the given language. */
export function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeMeta[locale].intl, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
