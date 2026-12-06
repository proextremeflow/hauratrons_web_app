/**
 * Public site URL, used for canonical links, the sitemap and social cards.
 * Set NEXT_PUBLIC_SITE_URL in production; local development falls back to
 * http://localhost:3000.
 */
export function siteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}
