import { describe, expect, it } from "vitest";
import { areas, getProductsByArea } from "./areas";
import { navigation } from "./navigation";
import { getProduct, products } from "./products";
import { getLiveReleases, getRelease, releases, releaseStageMeta } from "./releases";

describe("release status file", () => {
  it("has exactly one product-level record per product", () => {
    for (const product of products) {
      const records = releases.filter(
        (release) => release.product === product.slug && release.edition === undefined,
      );
      expect(records, product.slug).toHaveLength(1);
    }
  });

  it("only refers to products and editions that exist, once each", () => {
    const keys = releases.map((release) => `${release.product}:${release.edition ?? ""}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const release of releases) {
      const product = getProduct(release.product);
      expect(product, release.product).toBeDefined();
      if (release.edition !== undefined) {
        const names = (product?.editions ?? []).map((edition) => edition.name);
        expect(names, `${release.product} / ${release.edition}`).toContain(release.edition);
      }
    }
  });

  it("uses known stages, non-empty evidence and real check dates", () => {
    for (const release of releases) {
      expect(releaseStageMeta[release.stage]).toBeDefined();
      expect(release.evidence.trim().length).toBeGreaterThan(10);
      expect(release.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(release.checkedOn))).toBe(false);
    }
  });

  it("gives an address only to deployed releases, and only over HTTPS", () => {
    for (const release of releases) {
      if (release.url === undefined) continue;
      expect(releaseStageMeta[release.stage].usable, release.product).toBe(true);
      const url = new URL(release.url);
      expect(url.protocol).toBe("https:");
      // Administrative and agent services are never linked from the public site. The one
      // exception, chosen by the owner on 2026-12-15, is the sign-in page of the AI Lab.
      expect(url.hostname).not.toMatch(/^(ailab|admin|mission-control|agents?)\./);
    }
  });

  it("never shows a planned or concept product as further along than planned", () => {
    for (const product of products.filter((item) => item.status === "concept")) {
      expect(getRelease(product.slug)?.stage, product.slug).toBe("planned");
    }
    for (const release of releases.filter((item) => item.stage === "planned")) {
      expect(getProduct(release.product)?.current ?? [], release.product).toEqual([]);
    }
  });

  it("claims only the addresses that were checked as deployed", () => {
    // Add a product here deliberately, after its public address was opened and
    // seen to respond. LunaGuard and AI Lab: checked on 2026-12-15.
    expect(getLiveReleases().map((release) => release.product)).toEqual(["lunaguard", "ai-lab"]);
  });
});

describe("portal areas", () => {
  it("put every product in exactly one known area", () => {
    const known = new Set(areas.map((area) => area.area));
    for (const product of products) expect(known.has(product.area), product.slug).toBe(true);
    const total = areas.reduce((sum, area) => sum + getProductsByArea(area.area).length, 0);
    expect(total).toBe(products.length);
  });

  it("are all reachable from the navigation", () => {
    const hrefs = navigation.map((item) => item.href);
    for (const area of areas) expect(hrefs, area.area).toContain(area.href);
    expect(hrefs).toContain("/status");
    expect(hrefs).toContain("/about");
  });

  it("never link a private or administrative route", () => {
    for (const item of navigation) {
      expect(item.href).toMatch(/^\/[a-z0-9-/]*$/);
      expect(item.href).not.toMatch(/mission-control|admin|owner|dashboard|login|api/);
    }
  });
});
