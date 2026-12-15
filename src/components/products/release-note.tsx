import type { Locale } from "@/i18n/config";
import type { ReleaseView } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";
import { format, formatDate } from "@/i18n/format";
import { ReleaseTag } from "./release-tag";

/** Release stage with its evidence, check date and public address, if any. */
export function ReleaseNote({ release, locale }: { release: ReleaseView; locale: Locale }) {
  const t = getDictionary(locale).product;
  return (
    <div className="space-y-2">
      <ReleaseTag stage={release.stageView} prefix={t.releasePrefix} />
      <p className="text-[0.95rem] text-ivory-soft">{release.evidence}</p>
      <p className="type-meta">
        <time dateTime={release.checkedOn}>
          {format(t.checked, { date: formatDate(release.checkedOn, locale) })}
        </time>
      </p>
      {release.url ? (
        <p>
          <a href={release.url} className="link-quiet text-ivory hover:text-bronze" rel="noopener">
            {format(t.open, { host: new URL(release.url).host })}
          </a>
        </p>
      ) : (
        <p className="type-meta">{t.noAddress}</p>
      )}
    </div>
  );
}
