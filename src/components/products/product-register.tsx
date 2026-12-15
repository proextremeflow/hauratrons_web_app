import Link from "next/link";
import type { ProductView } from "@/i18n/content";
import type { Dictionary } from "@/i18n/dictionaries";
import { StatusTag } from "./status-tag";

/** Dense, scannable list of products: one row each. */
export function ProductRegister({
  items,
  caption,
  labels,
}: {
  items: ProductView[];
  caption: string;
  labels: Dictionary["register"];
}) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only md:not-sr-only">
        <tr className="border-b border-line-strong">
          <th scope="col" className="type-meta py-3 pr-6 font-normal">
            {labels.product}
          </th>
          <th scope="col" className="type-meta py-3 pr-6 font-normal">
            {labels.what}
          </th>
          <th scope="col" className="type-meta hidden py-3 pr-6 font-normal lg:table-cell">
            {labels.field}
          </th>
          <th scope="col" className="type-meta py-3 font-normal">
            {labels.status}
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((product) => (
          <tr
            key={product.slug}
            className="grid grid-cols-1 gap-1 border-b border-line py-5 md:table-row md:py-0"
          >
            <th scope="row" className="font-normal md:py-5 md:pr-6 md:align-top">
              <Link
                href={product.href}
                className="type-heading text-xl hover:text-bronze"
              >
                {product.name}
              </Link>
            </th>
            <td className="text-ivory-soft md:py-5 md:pr-6 md:align-top">{product.tagline}</td>
            <td className="type-meta hidden md:py-5 md:pr-6 md:align-top lg:table-cell">
              {product.categoryLabel}
            </td>
            <td className="md:whitespace-nowrap md:py-5 md:align-top">
              <StatusTag status={product.statusView} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
