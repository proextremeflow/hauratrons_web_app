import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { locales } from "@/i18n/config";
import { allPaths, alternatesFor, localizePath } from "@/i18n/routes";
import { siteUrl } from "@/lib/site";

/** Every page in every language; each entry lists the page in all languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const absolute = (path: string) => new URL(path, base).toString();
  const flagships = new Set(
    products.filter((product) => product.flagship).map((product) => `/products/${product.slug}`),
  );

  return allPaths.flatMap((path) => {
    const product = path.startsWith("/products/");
    const languages = Object.fromEntries(
      Object.entries(alternatesFor(path, "en").languages).map(([key, value]) => [key, absolute(value)]),
    );
    return locales.map((locale) => ({
      url: absolute(localizePath(path, locale)),
      changeFrequency: product ? ("monthly" as const) : ("weekly" as const),
      priority: path === "/" ? 1 : flagships.has(path) ? 0.8 : product ? 0.5 : 0.7,
      alternates: { languages },
    }));
  });
}
