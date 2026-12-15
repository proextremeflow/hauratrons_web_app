import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { findArea, getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";

export function SoftwareView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).software;
  const area = findArea(getContent(locale), "software");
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
      <AreaView area="software" label={t.list} locale={locale} />
    </>
  );
}
