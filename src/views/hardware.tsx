import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { findArea, getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";

export function HardwareView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).hardware;
  const area = findArea(getContent(locale), "hardware");
  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <p>
            {area.description} {t.lead}
          </p>
        }
      />
      <AreaView area="hardware" label={t.list} locale={locale} />
    </>
  );
}
