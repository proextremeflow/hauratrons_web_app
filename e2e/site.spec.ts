import { expect, test } from "@playwright/test";
import { pages } from "./pages";

test.describe("pages", () => {
  for (const { path, lang } of pages) {
    test(`${path} renders in ${lang}`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toHaveCount(1);
      expect((await page.title()).trim().length).toBeGreaterThan(0);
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
  const sample = ["/", "/products", "/products/plot-armor", "/privacy", "/contact", "/pl", "/pl/prywatnosc"];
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

test("the language switcher moves between English and Polish", async ({ page }) => {
  await page.goto("/privacy");
  await page.getByRole("link", { name: "Polski" }).first().click();
  await expect(page).toHaveURL(/\/pl\/prywatnosc$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
});

test("the Polish switcher leads back to the matching English page", async ({ page }) => {
  await page.goto("/pl/kontakt");
  await page.getByRole("link", { name: "English" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("a page without a translation switches to the Polish home page", async ({ page }) => {
  await page.goto("/roadmap");
  await page.getByRole("link", { name: "Polski" }).first().click();
  await expect(page).toHaveURL(/\/pl$/);
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Disallow: /mission-control");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain('hreflang="pl"');
});

test("Mission Control is not routable", async ({ request }) => {
  const response = await request.get("/mission-control");
  expect(response.status()).toBe(404);
});
