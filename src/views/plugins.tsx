import { PageIntro } from "@/components/layout/page-intro";
import { ChannelView } from "@/components/products/channel-view";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export function PluginsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).plugins;
  return (
    <>
      <PageIntro title={t.title} lead={<p>{t.lead}</p>} />
      <ChannelView channel="plugin" label={t.list} locale={locale} />
    </>
  );
}
