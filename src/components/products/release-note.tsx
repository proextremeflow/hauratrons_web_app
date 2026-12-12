import type { Release } from "@/data/types";
import { ReleaseTag } from "./release-tag";

/** Release stage with its evidence, check date and public address, if any. */
export function ReleaseNote({ release }: { release: Release }) {
  return (
    <div className="space-y-2">
      <ReleaseTag stage={release.stage} />
      <p className="text-[0.95rem] text-ivory-soft">{release.evidence}</p>
      <p className="type-meta">
        Checked <time dateTime={release.checkedOn}>{release.checkedOn}</time>
      </p>
      {release.url ? (
        <p>
          <a href={release.url} className="link-quiet text-ivory hover:text-bronze" rel="noopener">
            Open {new URL(release.url).host}
          </a>
        </p>
      ) : (
        <p className="type-meta">No public address</p>
      )}
    </div>
  );
}
