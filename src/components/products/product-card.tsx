import Link from "next/link";
import type { Product } from "@/data/types";
import { StatusTag } from "./status-tag";

type ProductCardProps = {
  product: Product;
  /** Flagship products get more room and their current capabilities. */
  size?: "feature" | "compact";
  headingLevel?: "h2" | "h3";
};

export function ProductCard({ product, size = "compact", headingLevel = "h3" }: ProductCardProps) {
  const Heading = headingLevel;
  const feature = size === "feature";

  return (
    <article
      className={`group relative flex h-full flex-col border border-line bg-panel/60 transition-colors hover:border-bronze/60 ${
        feature ? "p-8 md:p-10" : "p-6"
      }`}
    >
      {/* Cut corner: a geometric detail echoing the mark's hexagon. */}
      <span
        aria-hidden
        className="absolute right-0 top-0 size-5 border-b border-l border-line bg-obsidian transition-colors group-hover:border-bronze/60"
        style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
      />
      <StatusTag status={product.status} />
      <Heading className={`type-heading mt-4 ${feature ? "text-3xl md:text-4xl" : "text-2xl"}`}>
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 group-hover:text-bronze"
        >
          {product.name}
        </Link>
      </Heading>
      <p className={`mt-3 text-ivory ${feature ? "text-lg" : ""}`}>{product.tagline}</p>
      {feature ? (
        <>
          <p className="prose-measure mt-4 text-ivory-soft">{product.summary}</p>
          {product.current.length > 0 ? (
            <ul className="mt-6 space-y-1.5 border-t border-line pt-5 text-[0.95rem] text-ivory-soft">
              {product.current.slice(0, 4).map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-bronze" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </>
      ) : null}
      <p className="type-meta mt-auto pt-6">{product.disciplines.slice(0, 3).join(", ")}</p>
    </article>
  );
}
