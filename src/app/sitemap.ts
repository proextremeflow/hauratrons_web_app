import type { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";
import { products } from "@/data/products";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = navigation.map((item) => ({
    url: new URL(item.href, base).toString(),
    changeFrequency: "weekly" as const,
    priority: item.href === "/" ? 1 : 0.7,
  }));
  const productPages = products.map((product) => ({
    url: new URL(`/products/${product.slug}`, base).toString(),
    changeFrequency: "monthly" as const,
    priority: product.flagship ? 0.8 : 0.5,
  }));
  return [...pages, ...productPages];
}
