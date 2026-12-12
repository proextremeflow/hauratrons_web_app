import { NextResponse, type NextRequest } from "next/server";
import { getProduct } from "@/data/products";

/**
 * Streamed pages always start with HTTP 200, so `notFound()` inside
 * `/products/[slug]` cannot change the status for a slug that was not
 * prerendered (the response carries `noindex`, but crawlers call it a soft 404).
 * This check runs before streaming starts and sends unknown slugs to a route
 * that does not exist, so they get a real 404.
 *
 * It only reads the static catalogue in `src/data`, no I/O, so it stays cheap.
 */
export function isKnownProductPath(pathname: string): boolean {
  const raw = pathname.split("/")[2] ?? "";
  if (raw === "") return false;
  try {
    return getProduct(decodeURIComponent(raw)) !== undefined;
  } catch {
    // Malformed percent-encoding cannot name a product.
    return false;
  }
}

export function proxy(request: NextRequest) {
  if (isKnownProductPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = "/_unknown-product";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: "/products/:slug",
};
