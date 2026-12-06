import { statusMeta } from "@/data/status";
import type { ProductStatus } from "@/data/types";

/** Product status. A filled signal dot means a working build exists today. */
export function StatusTag({ status }: { status: ProductStatus }) {
  const meta = statusMeta[status];
  return (
    <span className="type-meta inline-flex items-center gap-2" title={meta.description}>
      <span
        aria-hidden
        className={`size-2 rotate-45 ${
          meta.live ? "bg-signal" : "border border-ivory-faint bg-transparent"
        }`}
      />
      {meta.label}
    </span>
  );
}
