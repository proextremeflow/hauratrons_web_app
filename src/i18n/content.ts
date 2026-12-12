import { areas, type AreaMeta } from "@/data/areas";
import { navigation, type NavItem } from "@/data/navigation";
import { products } from "@/data/products";
import { releases, releaseStageMeta } from "@/data/releases";
import { categoryMeta, statusMeta } from "@/data/status";
import { devlog, disciplines, principles, roadmap, studio } from "@/data/studio";
import type {
  Area,
  DevlogEntry,
  Edition,
  Product,
  ProductCategory,
  ProductStatus,
  Release,
  ReleaseStage,
  RoadmapPhase,
} from "@/data/types";
import type { Locale } from "./config";
import de from "./content/de.json";
import es from "./content/es.json";
import pl from "./content/pl.json";
import { localizePath } from "./routes";

type Text = { label: string; description: string };

/** Translated catalog texts. Facts (status, stage, dates, relations) stay in `src/data`. */
export type ContentTranslation = {
  studio: { slogan: string; motto: string; description: string };
  disciplines: { name: string; detail: string }[];
  principles: { title: string; body: string }[];
  roadmap: Record<string, { title: string; window: string; goals: string[] }>;
  devlog: Record<string, { title: string; body: string }>;
  navigation: Record<string, Text>;
  areas: Record<Area, Text>;
  statuses: Record<ProductStatus, Text>;
  categories: Record<ProductCategory, Text>;
  stages: Record<ReleaseStage, Text>;
  products: Record<
    string,
    {
      tagline: string;
      summary: string;
      disciplines: string[];
      current: string[];
      planned: string[];
      /** Edition summaries by edition name; the names are brands. */
      editions: Record<string, string>;
    }
  >;
  /** Release evidence by product slug, or `slug/Edition name`. */
  releases: Record<string, string>;
};

export const translations: Record<Exclude<Locale, "en">, ContentTranslation> = { pl, de, es };

export type StatusView = Text & { live: boolean };
export type StageView = Text & { usable: boolean };
export type EditionView = Edition & { statusView: StatusView };
export type ReleaseView = Release & { stageView: StageView };

/** A product ready to render in one language, including its address. */
export type ProductView = Omit<Product, "editions"> & {
  href: string;
  statusView: StatusView;
  categoryLabel: string;
  editions: EditionView[];
};

export type Content = {
  studio: typeof studio;
  disciplines: typeof disciplines;
  principles: typeof principles;
  roadmap: RoadmapPhase[];
  devlog: DevlogEntry[];
  navigation: NavItem[];
  areas: AreaMeta[];
  statuses: Record<ProductStatus, StatusView>;
  categories: Record<ProductCategory, Text>;
  stages: Record<ReleaseStage, StageView>;
  products: ProductView[];
  releases: ReleaseView[];
};

export function releaseKey(release: Pick<Release, "product" | "edition">): string {
  return release.edition ? `${release.product}/${release.edition}` : release.product;
}

function mapValues<K extends string, V, R>(record: Record<K, V>, map: (value: V, key: K) => R): Record<K, R> {
  return Object.fromEntries(
    (Object.entries(record) as [K, V][]).map(([key, value]) => [key, map(value, key)]),
  ) as Record<K, R>;
}

function build(locale: Locale): Content {
  const t = locale === "en" ? undefined : translations[locale];
  const statuses = mapValues(statusMeta, (meta, key) => ({ ...meta, ...t?.statuses[key] }));
  const categories = mapValues(categoryMeta, (meta, key) => ({ ...meta, ...t?.categories[key] }));
  const stages = mapValues(releaseStageMeta, (meta, key) => ({ ...meta, ...t?.stages[key] }));

  return {
    studio: { ...studio, ...t?.studio },
    disciplines: t?.disciplines ?? disciplines,
    principles: t?.principles ?? principles,
    roadmap: roadmap.map((phase) => ({ ...phase, ...t?.roadmap[phase.id] })),
    devlog: devlog.map((entry) => ({ ...entry, ...t?.devlog[entry.id] })),
    navigation: navigation.map((item) => ({
      ...item,
      ...t?.navigation[item.href],
      href: localizePath(item.href, locale),
    })),
    areas: areas.map((area) => ({
      ...area,
      ...t?.areas[area.area],
      href: localizePath(area.href, locale),
    })),
    statuses,
    categories,
    stages,
    products: products.map((product) => {
      const { editions: summaries, ...text } = t?.products[product.slug] ?? { editions: undefined };
      return {
        ...product,
        ...text,
        href: localizePath(`/products/${product.slug}`, locale),
        statusView: statuses[product.status],
        categoryLabel: categories[product.category].label,
        editions: (product.editions ?? []).map((edition) => ({
          ...edition,
          summary: summaries?.[edition.name] ?? edition.summary,
          statusView: statuses[edition.status],
        })),
      };
    }),
    releases: releases.map((release) => ({
      ...release,
      evidence: t?.releases[releaseKey(release)] ?? release.evidence,
      stageView: stages[release.stage],
    })),
  };
}

const cache = new Map<Locale, Content>();

/** Catalog, navigation and studio texts in one language. Server Components only. */
export function getContent(locale: Locale): Content {
  let content = cache.get(locale);
  if (!content) {
    content = build(locale);
    cache.set(locale, content);
  }
  return content;
}

export function findArea(content: Content, area: Area): AreaMeta {
  const meta = content.areas.find((item) => item.area === area);
  if (!meta) throw new Error(`Unknown area: ${area}`);
  return meta;
}
