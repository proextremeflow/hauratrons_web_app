import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactContent } from "@/components/legal/contact-content";
import { PrivacyContent } from "@/components/legal/privacy-content";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { findArea, getContent } from "@/i18n/content";
import { getDictionary, type Dictionary } from "@/i18n/dictionaries";
import { alternatesFor, isStaticPath, type StaticPath } from "@/i18n/routes";
import { AboutView } from "./about";
import { AiLaboratoryView } from "./ai-laboratory";
import { DevlogView } from "./devlog";
import { DocumentationView } from "./documentation";
import { GamesView } from "./games";
import { HardwareView } from "./hardware";
import { HomeView } from "./home";
import { MediaView } from "./media";
import { PluginsView } from "./plugins";
import { ProductView } from "./product";
import { ProductsView } from "./products";
import { RoadmapView } from "./roadmap";
import { SecurityView } from "./security";
import { SoftwareView } from "./software";
import { StatusView } from "./status";
import { WebAppsView } from "./web-apps";

type View = (props: { locale: Locale }) => ReactNode;
type Head = { title: string; description: string };

const fromTexts =
  (pick: (t: Dictionary) => Head) =>
  (locale: Locale): Head => {
    const { title, description } = pick(getDictionary(locale));
    return { title, description };
  };
const fromLead = (key: "contact" | "privacy") => (locale: Locale) => {
  const { title, lead } = getDictionary(locale)[key];
  return { title, description: lead };
};
const fromArea = (area: "games" | "software" | "hardware") => (locale: Locale) => ({
  title: getDictionary(locale)[area].title,
  description: findArea(getContent(locale), area).description,
});

/** What each page shows and how it introduces itself, for every language. */
const pages: Record<StaticPath, { View: View; head: (locale: Locale) => Head }> = {
  "/": {
    View: HomeView,
    head: (locale) => {
      const { studio } = getContent(locale);
      return { title: "", description: studio.description };
    },
  },
  "/products": { View: ProductsView, head: fromTexts((t) => t.products) },
  "/games": { View: GamesView, head: fromArea("games") },
  "/software": { View: SoftwareView, head: fromArea("software") },
  "/ai-laboratory": { View: AiLaboratoryView, head: fromTexts((t) => t.aiLaboratory) },
  "/hardware": { View: HardwareView, head: fromArea("hardware") },
  "/media": { View: MediaView, head: fromTexts((t) => t.media) },
  "/status": { View: StatusView, head: fromTexts((t) => t.status) },
  "/about": {
    View: AboutView,
    head: (locale) => ({
      title: getDictionary(locale).about.title,
      description: getContent(locale).studio.description,
    }),
  },
  "/web-apps": { View: WebAppsView, head: fromTexts((t) => t.webApps) },
  "/plugins": { View: PluginsView, head: fromTexts((t) => t.plugins) },
  "/documentation": { View: DocumentationView, head: fromTexts((t) => t.documentation) },
  "/devlog": { View: DevlogView, head: fromTexts((t) => t.devlog) },
  "/roadmap": { View: RoadmapView, head: fromTexts((t) => t.roadmap) },
  "/security": { View: SecurityView, head: fromTexts((t) => t.security) },
  "/contact": { View: ContactContent, head: fromLead("contact") },
  "/privacy": { View: PrivacyContent, head: fromLead("privacy") },
};

const productSlug = (path: string) => /^\/products\/([^/]+)$/.exec(path)?.[1];

/** Title, description, canonical address, language alternates and social card of one page. */
export function pageMetadata(path: string, locale: Locale): Metadata {
  const { studio, products } = getContent(locale);
  const product = products.find((item) => item.slug === productSlug(path));
  const head = product
    ? { title: product.name, description: product.summary }
    : isStaticPath(path)
      ? pages[path].head(locale)
      : undefined;
  if (!head) return {};
  const alternates = alternatesFor(path, locale);
  return {
    ...(head.title && { title: head.title }),
    description: head.description,
    alternates,
    openGraph: {
      type: "website",
      siteName: studio.name,
      title: head.title || `${studio.name} — ${studio.slogan}`,
      description: head.description,
      url: alternates.canonical,
      locale: localeMeta[locale].og,
      alternateLocale: locales.filter((item) => item !== locale).map((item) => localeMeta[item].og),
    },
  };
}

/** The content of one page, or null for an address that does not exist. */
export function PageContent({ path, locale }: { path: string; locale: Locale }): ReactNode {
  const slug = productSlug(path);
  if (slug) return <ProductView slug={slug} locale={locale} />;
  if (!isStaticPath(path)) return null;
  const { View } = pages[path];
  return <View locale={locale} />;
}
