import { ProductCard } from "@/components/products/product-card";
import { StatusTag } from "@/components/products/status-tag";
import type { Channel } from "@/data/types";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";

/** Products and product editions published through one channel. */
export function ChannelView({
  channel,
  label,
  locale,
}: {
  channel: Channel;
  label: string;
  locale: Locale;
}) {
  const { products } = getContent(locale);
  const items = products.filter((product) => product.channels.includes(channel));
  const editions = products.flatMap((product) =>
    product.editions
      .filter((edition) => edition.channel === channel)
      .map((edition) => ({ ...edition, parent: product.name })),
  );

  return (
    <section aria-label={label} className="shell py-16">
      {items.length > 0 ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : null}

      {editions.length > 0 ? (
        <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {editions.map((edition) => (
            <li key={edition.name} className="border border-line p-6">
              <StatusTag status={edition.statusView} />
              <h2 className="type-heading mt-4 text-2xl">{edition.name}</h2>
              <p className="mt-3">{edition.summary}</p>
              <p className="type-meta mt-6">{format(getDictionary(locale).product.partOf, { name: edition.parent })}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
