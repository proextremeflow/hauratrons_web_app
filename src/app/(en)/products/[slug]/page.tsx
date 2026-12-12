import type { Metadata } from "next";
import { productSlugs } from "@/data/slugs";
import { PageContent, pageMetadata } from "@/views/pages";

// Every catalog product is prerendered; the proxy answers unknown slugs with 404.
export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  return pageMetadata(`/products/${(await params).slug}`, "en");
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return <PageContent path={`/products/${(await params).slug}`} locale="en" />;
}
