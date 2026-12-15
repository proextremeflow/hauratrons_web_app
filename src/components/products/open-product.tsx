import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";

/** A clear button to the running product. Nothing when it has no public address. */
export function OpenProduct({ slug, locale }: { slug: string; locale: Locale }) {
  const { products, releases } = getContent(locale);
  const product = products.find((item) => item.slug === slug);
  const url = releases.find((item) => item.product === slug && item.edition === undefined)?.url;
  if (!product || !url) return null;
  return (
    <a
      href={url}
      rel="noopener"
      className="mt-10 inline-block bg-bronze px-8 py-4 text-lg font-semibold text-obsidian hover:bg-ivory"
    >
      {format(getDictionary(locale).product.open, { host: product.name })} <span aria-hidden>↗</span>
    </a>
  );
}
