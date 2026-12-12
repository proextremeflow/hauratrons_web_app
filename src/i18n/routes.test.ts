import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { locales } from "./config";
import { allPaths, alternatesFor, knownPath, localizePath, splitPath, switchPath } from "./routes";

describe("localized routes", () => {
  it("prefix every language except the default one", () => {
    expect(localizePath("/products", "en")).toBe("/products");
    expect(localizePath("/products", "pl")).toBe("/pl/products");
    expect(localizePath("/", "de")).toBe("/de");
  });

  it("split back into language and path", () => {
    for (const locale of locales) {
      for (const path of allPaths) {
        expect(splitPath(localizePath(path, locale))).toEqual({ locale, path });
      }
    }
    // Only a whole first segment is a language.
    expect(splitPath("/plugins")).toEqual({ locale: "en", path: "/plugins" });
  });

  it("switch language on the same page, and go home from an unknown one", () => {
    expect(switchPath("/pl/products/plot-armor", "de")).toBe("/de/products/plot-armor");
    expect(switchPath("/es/roadmap", "en")).toBe("/roadmap");
    expect(switchPath("/pl/nope", "es")).toBe("/es");
    expect(knownPath("/pl/nope")).toBeNull();
  });

  it("declare the canonical address, every language and x-default", () => {
    expect(alternatesFor("/status", "pl")).toEqual({
      canonical: "/pl/status",
      languages: {
        en: "/status",
        pl: "/pl/status",
        de: "/de/status",
        es: "/es/status",
        "x-default": "/status",
      },
    });
  });
});

describe("sitemap", () => {
  it("lists every page once per language, each with all alternates", () => {
    const entries = sitemap();
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(allPaths.length * locales.length);
    expect(entries).toHaveLength(allPaths.length * locales.length);
    for (const entry of entries) {
      expect(Object.keys(entry.alternates?.languages ?? {}).sort()).toEqual([...locales, "x-default"].sort());
    }
  });
});
