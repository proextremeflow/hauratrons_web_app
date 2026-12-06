import { getProduct } from "@/data/products";
import type { Product } from "@/data/types";
import { ProductCard } from "@/components/products/product-card";

type LinkState = "today" | "planned";

/**
 * A labelled link between two products. Vertical on small screens; on wide
 * screens a "row" connector becomes one horizontal line between two cards.
 */
function Connector({
  label,
  state,
  orientation,
  className = "",
}: {
  label: string;
  state: LinkState;
  orientation: "row" | "column";
  className?: string;
}) {
  const row = orientation === "row";
  const line = state === "today" ? "border-bronze" : "border-dashed border-ivory-faint";
  const segment = `block h-8 border-l ${line} ${
    row ? "lg:h-0 lg:w-full lg:border-l-0 lg:border-t" : ""
  }`;

  return (
    <div
      className={`flex flex-col items-center ${row ? "lg:w-36 lg:self-center" : ""} ${className}`}
    >
      <span aria-hidden className={segment} />
      <span className="type-meta max-w-36 py-2 text-center">
        {label}
        <span className="sr-only">{state === "today" ? " (exists today)" : " (planned)"}</span>
      </span>
      <span aria-hidden className={`${segment} ${row ? "lg:hidden" : ""}`} />
    </div>
  );
}

/**
 * How the flagship products depend on each other. Solid lines are
 * connections that exist today; dashed lines are planned.
 */
export function SystemMap() {
  const [plotArmor, resonance, lunaguard, phantomGrid] = [
    "plot-armor",
    "resonance-engine",
    "lunaguard",
    "phantom-grid",
  ].map((slug) => getProduct(slug)) as Product[];

  return (
    <div className="grid lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
      <ProductCard product={plotArmor} size="feature" />
      <Connector label="Adaptive music, today" state="today" orientation="row" />
      <ProductCard product={resonance} size="feature" />
      <Connector label="Operator recommendations, planned" state="planned" orientation="row" />
      <ProductCard product={lunaguard} size="feature" />

      <Connector
        label="Simulated events, today"
        state="today"
        orientation="column"
        className="lg:col-start-5"
      />

      <p className="type-meta order-last mt-6 lg:order-none lg:col-span-4 lg:mt-0 lg:self-end lg:pb-2 lg:pr-10 lg:text-right">
        Solid lines exist today. Dashed lines are planned.
      </p>
      <ProductCard product={phantomGrid} />
    </div>
  );
}
