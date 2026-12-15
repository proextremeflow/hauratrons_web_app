import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { areas } from "@/data/areas";
import { navigation } from "@/data/navigation";
import { products } from "@/data/products";
import { releases, releaseStageMeta } from "@/data/releases";
import { productSlugs } from "@/data/slugs";
import { categoryMeta, statusMeta } from "@/data/status";
import { devlog, disciplines, principles, roadmap } from "@/data/studio";
import { locales, type Locale } from "./config";
import { getContent, releaseKey, translations, type Content } from "./content";
import { getDictionary } from "./dictionaries";

type Leaf = [path: string, text: string];

/** Every text with its address, e.g. `home.philosophy.0`. */
function leaves(value: unknown, path = ""): Leaf[] {
  if (typeof value === "string") return [[path, value]];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, item]) => leaves(item, path ? `${path}.${key}` : key));
}
const keys = (value: object) => Object.keys(value).sort();
const placeholders = (text: string) => (text.match(/\{\w+\}|<\/?link>/g) ?? []).sort();
const others = locales.filter((locale) => locale !== "en") as Exclude<Locale, "en">[];

const brands = [
  "Hauratrons", "Plot Armor", "Midnight Protocol", "LunaGuard", "Phantom Grid",
  "Resonance Engine", "Voice Lab", "Creative Lab", "CyberDeck X",
];

describe.each(others)("%s interface texts", (locale) => {
  const english = leaves(getDictionary("en"));
  const translated = new Map(leaves(getDictionary(locale)));

  it("cover exactly the English texts", () => {
    expect([...translated.keys()].sort()).toEqual(english.map(([path]) => path).sort());
  });

  it("are filled in and keep placeholders and links", () => {
    for (const [path, text] of english) {
      const own = translated.get(path) ?? "";
      if (text.trim()) expect(own.trim(), path).not.toBe("");
      expect(placeholders(own), path).toEqual(placeholders(text));
    }
  });

  it("are translated: no English sentence is left", () => {
    const left = english.filter(
      ([path, text]) => text.trim().split(/\s+/).length >= 4 && translated.get(path) === text,
    );
    expect(left).toEqual([]);
  });
});

describe.each(others)("%s catalog texts", (locale) => {
  const t = translations[locale];

  it("cover the whole catalog and nothing else", () => {
    expect(keys(t.products)).toEqual(products.map((item) => item.slug).sort());
    expect(keys(t.releases)).toEqual(releases.map(releaseKey).sort());
    expect(keys(t.devlog)).toEqual(devlog.map((item) => item.id).sort());
    expect(keys(t.roadmap)).toEqual(roadmap.map((item) => item.id).sort());
    expect(keys(t.navigation)).toEqual(navigation.map((item) => item.href).sort());
    expect(keys(t.areas)).toEqual(areas.map((item) => item.area).sort());
    expect(keys(t.statuses)).toEqual(keys(statusMeta));
    expect(keys(t.categories)).toEqual(keys(categoryMeta));
    expect(keys(t.stages)).toEqual(keys(releaseStageMeta));
    expect(t.disciplines).toHaveLength(disciplines.length);
    expect(t.principles).toHaveLength(principles.length);
  });

  it("promise exactly as much as the English catalog", () => {
    for (const product of products) {
      const own = t.products[product.slug];
      expect(own.current, product.slug).toHaveLength(product.current.length);
      expect(own.planned, product.slug).toHaveLength(product.planned.length);
      expect(own.disciplines, product.slug).toHaveLength(product.disciplines.length);
      expect(keys(own.editions), product.slug).toEqual((product.editions ?? []).map((item) => item.name).sort());
    }
    for (const phase of roadmap) expect(t.roadmap[phase.id].goals, phase.id).toHaveLength(phase.goals.length);
  });

  it("change no fact: names, statuses, stages, dates and relations", () => {
    const facts = (content: Content) => ({
      products: content.products.map((item) => [item.slug, item.name, item.status, item.area, item.channels, item.related]),
      releases: content.releases.map((item) => [item.product, item.edition, item.stage, item.checkedOn, item.url]),
      roadmap: content.roadmap.map((item) => [item.id, item.state]),
      devlog: content.devlog.map((item) => [item.id, item.date, item.product]),
    });
    expect(facts(getContent(locale))).toEqual(facts(getContent("en")));
  });

  it("are filled in and translated", () => {
    const english = new Map(leaves(getContent("en")));
    for (const [path, text] of leaves(t)) expect(text.trim(), path).not.toBe("");
    const left = leaves(getContent(locale)).filter(
      ([path, text]) =>
        !path.endsWith("name") && text.trim().split(/\s+/).length >= 4 && english.get(path) === text,
    );
    expect(left).toEqual([]);
  });
});

describe.each(others)("%s wording", (locale) => {
  // Texts only: the keys are slugs.
  const corpus = leaves([getDictionary(locale), translations[locale]]).map(([, text]) => text).join("\n");

  it("keeps brand names in their own spelling", () => {
    for (const brand of brands) {
      const spellings = corpus.match(new RegExp(brand, "gi")) ?? [];
      for (const found of spellings) expect([brand, brand.toUpperCase()]).toContain(found);
    }
  });

  it("leaks nothing private", () => {
    expect(corpus).not.toMatch(/[a-z]:\\|127\.0\.0\.1|localhost|@[a-z0-9-]+\.[a-z]{2,}/i);
  });
});

describe("Spanish punctuation", () => {
  it("opens every question and exclamation", () => {
    for (const [path, text] of leaves([getDictionary("es"), translations.es])) {
      expect((text.match(/\?/g) ?? []).length, path).toBe((text.match(/¿/g) ?? []).length);
      expect((text.match(/!/g) ?? []).length, path).toBe((text.match(/¡/g) ?? []).length);
    }
  });
});

describe("structure", () => {
  it("keeps the list of slugs in step with the catalog", () => {
    expect(products.map((item) => item.slug)).toEqual([...productSlugs]);
  });

  it("sends no dictionary to the browser: client components get their texts as props", () => {
    const files = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".tsx") || file.endsWith(".ts"));
    const client = files.filter((file) => readFileSync(join("src", file), "utf8").startsWith('"use client"'));
    expect(client.length).toBeGreaterThan(3);
    for (const file of client) {
      const source = readFileSync(join("src", file), "utf8").replace(/^import type .*$/gm, "");
      expect(source, file).not.toMatch(/i18n\/(?:dictionaries|content)|data\/(?:products|studio|releases)"/);
    }
  });
});
