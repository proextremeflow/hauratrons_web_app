import Link from "next/link";
import { categoryMeta } from "@/data/status";
import type { Product } from "@/data/types";
import { StatusTag } from "./status-tag";

/** Dense, scannable list of products: one row each. */
export function ProductRegister({ items, caption }: { items: Product[]; caption: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only md:not-sr-only">
        <tr className="border-b border-line-strong">
          <th scope="col" className="type-meta py-3 pr-6 font-normal">
            Product
          </th>
          <th scope="col" className="type-meta py-3 pr-6 font-normal">
            What it is
          </th>
          <th scope="col" className="type-meta hidden py-3 pr-6 font-normal lg:table-cell">
            Field
          </th>
          <th scope="col" className="type-meta py-3 font-normal">
            Status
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
                href={`/products/${product.slug}`}
                className="type-heading text-xl hover:text-bronze"
              >
                {product.name}
              </Link>
            </th>
            <td className="text-ivory-soft md:py-5 md:pr-6 md:align-top">{product.tagline}</td>
            <td className="type-meta hidden md:py-5 md:pr-6 md:align-top lg:table-cell">
              {categoryMeta[product.category].label}
            </td>
            <td className="md:whitespace-nowrap md:py-5 md:align-top">
              <StatusTag status={product.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
