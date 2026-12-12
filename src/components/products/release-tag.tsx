import type { StageView } from "@/i18n/content";

/**
 * Release stage. A filled bronze marker appears only when the release is on a
 * public address; every other stage is drawn as an outline.
 */
export function ReleaseTag({ stage, prefix }: { stage: StageView; prefix: string }) {
  return (
    <span className="type-meta inline-flex items-center gap-2" title={stage.description}>
      <span
        aria-hidden
        className={`h-2 w-4 ${stage.usable ? "bg-bronze" : "border border-ivory-faint bg-transparent"}`}
      />
      <span className="sr-only">{prefix} </span>
      {stage.label}
    </span>
  );
}
