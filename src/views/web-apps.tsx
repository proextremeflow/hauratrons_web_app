import { PageIntro } from "@/components/layout/page-intro";
import { ChannelView } from "@/components/products/channel-view";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function WebAppsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).webApps;
  return (
    <>
      <PageIntro title={t.title} lead={<p>{t.lead}</p>} />
      <ChannelView channel="web-app" label={t.list} locale={locale} />
    </>
  );
}
