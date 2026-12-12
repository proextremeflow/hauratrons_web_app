import { releaseStageMeta } from "@/data/releases";
import type { ReleaseStage } from "@/data/types";

/**
 * Release stage. A filled bronze marker appears only when the release is on a
 * public address; every other stage is drawn as an outline.
 */
export function ReleaseTag({ stage }: { stage: ReleaseStage }) {
  const meta = releaseStageMeta[stage];
  return (
    <span className="type-meta inline-flex items-center gap-2" title={meta.description}>
      <span
        aria-hidden
        className={`h-2 w-4 ${meta.usable ? "bg-bronze" : "border border-ivory-faint bg-transparent"}`}
      />
      <span className="sr-only">Release: </span>
      {meta.label}
    </span>
  );
}
