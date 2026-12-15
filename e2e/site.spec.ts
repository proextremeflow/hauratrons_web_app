import { expect, test } from "@playwright/test";
import { knownPath, splitPath } from "../src/i18n/routes";
import { pages } from "./pages";

test.describe("pages", () => {
  for (const { path, lang } of pages) {
    test(`${path} renders in ${lang}`, async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
      });
      page.on("pageerror", (error) => problems.push(error.message));
      const response = await page.goto(path, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).trim().length).toBeGreaterThan(0);
      // One canonical address, and links to the page in all languages.
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical!).pathname).toBe(path);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(5);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical!);
      // Every internal link stays in the language of the page, except the language links.
      const hrefs = await page
        .locator('a[href^="/"]:not([hreflang])')
        .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
      for (const href of hrefs) expect(knownPath(href.split("#")[0]), href).not.toBeNull();
      for (const href of hrefs) expect(splitPath(href.split("#")[0]).locale, href).toBe(lang);
      expect(problems).toEqual([]);
    });
  }
});

test.describe("unknown routes", () => {
  for (const path of ["/foo", "/pl/foo", "/products/nope", "/products/..%2Fsecret", "/products/%E0%A4%A"]) {
    test(`${path} returns a real 404`, async ({ request }) => {
      const response = await request.get(path);
      expect(response.status()).toBe(404);
    });
  }

  for (const [path, lang, title] of [
    ["/nope", "en", "This page does not exist"],
    ["/pl/nope", "pl", "Ta strona nie istnieje"],
    ["/de/products/nope", "de", "Diese Seite gibt es nicht"],
    ["/es/nope", "es", "Esta página no existe"],
  ] as const) {
    test(`${path} explains itself in ${lang}`, async ({ page }) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(error.message));
      const response = await page.goto(path, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
      expect(problems).toEqual([]);
    });
  }
});

test("addresses with the prefix of the default language lead to the plain ones", async ({ request }) => {
  const response = await request.get("/en/products", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(new URL(response.headers().location, "http://x").pathname).toBe("/products");
});

test("health endpoint reports status and version, uncached", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ status: "ok", version: "e2e" });
  expect(response.headers()["cache-control"]).toContain("no-store");
});

test("security headers are present and the framework is not advertised", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(headers["set-cookie"]).toBeUndefined();
});

test.describe("privacy claims made on the privacy page", () => {
  const sample = ["/", "/products", "/products/plot-armor", "/privacy", "/contact", "/pl", "/de/privacy", "/es/products"];
  for (const path of sample) {
    test(`${path} loads nothing from other origins and sets no cookies`, async ({ page, baseURL }) => {
      const origins = new Set<string>();
      page.on("request", (request) => {
        const url = new URL(request.url());
        if (url.protocol === "http:" || url.protocol === "https:") origins.add(url.origin);
      });
      await page.goto(path, { waitUntil: "networkidle" });
      expect([...origins]).toEqual([new URL(baseURL!).origin]);
      expect(await page.context().cookies()).toEqual([]);
    });
  }
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Disallow: /mission-control");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const text = await sitemap.text();
  for (const lang of ["en", "pl", "de", "es", "x-default"]) expect(text).toContain(`hreflang="${lang}"`);
  expect(text.match(/<loc>/g)).toHaveLength(pages.length);
});

test("Mission Control is not routable", async ({ request }) => {
  const response = await request.get("/mission-control");
  expect(response.status()).toBe(404);
});
