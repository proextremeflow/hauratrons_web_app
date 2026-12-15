import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import { knownPath, localizePath, notFoundPath, splitPath } from "@/i18n/routes";

/**
 * Streamed pages always start with HTTP 200, so `notFound()` inside a page
 * cannot change the status for an address that was not prerendered. This check
 * runs before streaming starts and answers every unknown address with a real
 * 404, in the language of the address.
 *
 * It only compares the path with the static list of pages. It never looks at
 * cookies or Accept-Language: the address alone decides the language.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The default language has one address only, without a prefix.
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    if (knownPath(url.pathname)) return NextResponse.redirect(url, 308);
  }

  const { locale, path } = splitPath(pathname);
  // The prerendered 404 page passes, because this function reads it itself.
  if (knownPath(pathname) || path === notFoundPath) return NextResponse.next();

  return new NextResponse(await notFoundHtml(locale), {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

const notFoundPages = new Map<Locale, string>();

/**
 * The prerendered "page not found" document of one language. Next.js ignores
 * the status of a rewrite and prerenders `notFound()` as an empty document, so
 * the page is read from this same server, once per language, and then kept.
 */
async function notFoundHtml(locale: Locale): Promise<string> {
  const kept = notFoundPages.get(locale);
  if (kept) return kept;
  const address = `http://127.0.0.1:${process.env.PORT ?? 3000}${localizePath(notFoundPath, locale)}`;
  try {
    const response = await fetch(address, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    if (process.env.NODE_ENV === "production") notFoundPages.set(locale, html);
    return html;
  } catch (error) {
    console.error("The 404 page could not be read:", error);
    return "<!doctype html><title>404</title><h1>404</h1>";
  }
}

export const config = {
  // Pages only: no build assets, API routes or files (sitemap.xml, icon.svg, ...).
  matcher: "/((?!_next/|api/|.*\\.[a-z0-9]+$).*)",
};
