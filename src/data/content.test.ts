import { describe, expect, it } from "vitest";
import { navigation } from "./navigation";
import { getProduct, products } from "./products";
import { devlog, roadmap } from "./studio";
import { statusMeta } from "./status";
import { releases } from "./releases";
import { areas } from "./areas";

describe("product catalog", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = products.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("only relates to products that exist, never to itself", () => {
    for (const product of products) {
      for (const slug of product.related) {
        expect(getProduct(slug), `${product.slug} -> ${slug}`).toBeDefined();
        expect(slug).not.toBe(product.slug);
      }
    }
  });

  it("does not list current capabilities for concepts", () => {
    for (const product of products.filter((item) => item.status === "concept")) {
      expect(product.current, product.slug).toEqual([]);
    }
  });

  it("claims nothing as released yet", () => {
    // Flip this test deliberately when the first product ships.
    expect(products.filter((product) => product.status === "available")).toEqual([]);
  });

  it("uses known statuses everywhere", () => {
    for (const product of products) {
      expect(statusMeta[product.status]).toBeDefined();
      for (const edition of product.editions ?? []) expect(statusMeta[edition.status]).toBeDefined();
    }
  });
});

describe("public content safety", () => {
  // Public pages must not leak studio internals.
  const forbidden = [
    /[a-z]:\\/i, // Windows paths
    /127\.0\.0\.1|localhost:\d+/i, // local services
    /\b(?:token|password|secret)\s*[:=]/i,
    /@[a-z0-9-]+\.[a-z]{2,}/i, // e-mail addresses
  ];
  const corpus = JSON.stringify({ products, devlog, roadmap, navigation, releases, areas });

  it.each(forbidden.map((pattern) => [pattern.source, pattern]))(
    "contains no match for %s",
    (_, pattern) => {
      expect(corpus).not.toMatch(pattern);
    },
  );
});

describe("devlog", () => {
  it("is ordered newest first with valid dates", () => {
    const dates = devlog.map((entry) => entry.date);
    for (const date of dates) expect(Number.isNaN(Date.parse(date))).toBe(false);
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});
