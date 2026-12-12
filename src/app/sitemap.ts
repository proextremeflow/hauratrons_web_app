import type { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";
import { products } from "@/data/products";
import { routes, type RouteKey } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const absolute = (path: string) => new URL(path, base).toString();

  // Pages that exist in more than one language list their alternates.
  const translated = new Map<string, RouteKey>(
    (Object.keys(routes.en) as RouteKey[]).map((key) => [routes.en[key], key]),
  );

  const pages: MetadataRoute.Sitemap = navigation.map((item) => {
    const key = translated.get(item.href);
    return {
      url: absolute(item.href),
      changeFrequency: "weekly" as const,
      priority: item.href === "/" ? 1 : 0.7,
      ...(key && {
        alternates: {
          languages: { en: absolute(routes.en[key]), pl: absolute(routes.pl[key]) },
        },
      }),
    };
  });

  const polishPages: MetadataRoute.Sitemap = (Object.keys(routes.pl) as RouteKey[]).map((key) => ({
    url: absolute(routes.pl[key]),
    changeFrequency: "monthly" as const,
    priority: 0.5,
    alternates: {
      languages: { en: absolute(routes.en[key]), pl: absolute(routes.pl[key]) },
    },
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: absolute(`/products/${product.slug}`),
    changeFrequency: "monthly" as const,
    priority: product.flagship ? 0.8 : 0.5,
  }));

  return [...pages, ...polishPages, ...productPages];
}
