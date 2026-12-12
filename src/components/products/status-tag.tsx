import type { StatusView } from "@/i18n/content";

/** Product status. A filled signal dot means a working build exists today. */
export function StatusTag({ status }: { status: StatusView }) {
  return (
    <span className="type-meta inline-flex items-center gap-2" title={status.description}>
      <span
        aria-hidden
        className={`size-2 rotate-45 ${
          status.live ? "bg-signal" : "border border-ivory-faint bg-transparent"
        }`}
      />
      {status.label}
    </span>
  );
}
