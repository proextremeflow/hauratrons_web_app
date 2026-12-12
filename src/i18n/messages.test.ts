import { describe, expect, it } from "vitest";
import { alternatesFor, defaultLocale, locales, routes, type RouteKey } from "./config";
import { messages } from "./messages";

/** Flatten a dictionary into `path -> value` for strings, so locales can be compared. */
function flatten(value: unknown, path = ""): Map<string, string> {
  const out = new Map<string, string>();
  if (typeof value === "string") {
    out.set(path, value);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => {
      for (const [key, text] of flatten(item, `${path}[${index}]`)) out.set(key, text);
    });
  } else if (value && typeof value === "object") {
    for (const [name, child] of Object.entries(value)) {
      for (const [key, text] of flatten(child, path ? `${path}.${name}` : name)) out.set(key, text);
    }
  }
  return out;
}

describe("messages", () => {
  it("has a dictionary for every locale", () => {
    for (const locale of locales) expect(messages[locale], locale).toBeDefined();
  });

  it("has the same keys in every locale, including list lengths", () => {
    const reference = [...flatten(messages[defaultLocale]).keys()].sort();
    for (const locale of locales) {
      expect([...flatten(messages[locale]).keys()].sort(), locale).toEqual(reference);
    }
  });

  it("has no empty strings", () => {
    for (const locale of locales) {
      for (const [path, text] of flatten(messages[locale])) {
        expect(text.trim(), `${locale}: ${path}`).not.toBe("");
      }
    }
  });

  it("keeps privacy sections in the same order across locales", () => {
    const ids = (locale: (typeof locales)[number]) =>
      messages[locale].privacy.sections.map((section) => section.id);
    for (const locale of locales) expect(ids(locale)).toEqual(ids(defaultLocale));
  });

  it("does not reuse the English text in other locales for headings", () => {
    for (const locale of locales.filter((item) => item !== defaultLocale)) {
      expect(messages[locale].privacy.title).not.toBe(messages[defaultLocale].privacy.title);
      expect(messages[locale].contact.title).not.toBe(messages[defaultLocale].contact.title);
    }
  });

  it("states no e-mail address (the contact comes from the environment)", () => {
    for (const locale of locales) {
      for (const [path, text] of flatten(messages[locale])) {
        expect(text, `${locale}: ${path}`).not.toMatch(/@[a-z0-9-]+\.[a-z]{2,}/i);
      }
    }
  });
});

describe("routes", () => {
  const keys = Object.keys(routes[defaultLocale]) as RouteKey[];

  it("defines every route in every locale, as unique absolute paths", () => {
    const seen = new Set<string>();
    for (const locale of locales) {
      expect(Object.keys(routes[locale]).sort(), locale).toEqual([...keys].sort());
      for (const key of keys) {
        const path = routes[locale][key];
        expect(path, `${locale}.${key}`).toMatch(/^\/[a-z0-9\-/]*$/);
        expect(seen.has(path), `duplicate ${path}`).toBe(false);
        seen.add(path);
      }
    }
  });

  it("builds alternates that point at every locale and the default", () => {
    for (const key of keys) {
      const alternates = alternatesFor(key, "pl");
      expect(alternates.canonical).toBe(routes.pl[key]);
      expect(alternates.languages).toEqual({
        en: routes.en[key],
        pl: routes.pl[key],
        "x-default": routes.en[key],
      });
    }
  });
});
