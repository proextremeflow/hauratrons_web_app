import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { locales } from "@/i18n/config";
import { allPaths, localizePath } from "@/i18n/routes";
import { proxy } from "./proxy";

const ask = (path: string, headers?: HeadersInit) => proxy(new NextRequest(`http://localhost${path}`, { headers }));

/** Stands in for this server: answers with the path it was asked for. */
const serve = () =>
  vi.stubGlobal("fetch", vi.fn(async (address: string) => new Response(`page ${new URL(address).pathname}`)));

afterEach(() => vi.unstubAllGlobals());

describe("proxy", () => {
  it("lets every page in every language through unchanged", async () => {
    for (const locale of locales) {
      for (const path of allPaths) {
        const response = await ask(localizePath(path, locale));
        expect(response.headers.get("x-middleware-next"), `${locale} ${path}`).toBe("1");
      }
    }
  });

  it.each([
    ["/foo", "/page-not-found"],
    ["/products/nope", "/page-not-found"],
    ["/products/..%2Fsecret", "/page-not-found"],
    ["/products/%E0%A4%A", "/page-not-found"],
    ["/fr", "/page-not-found"],
    ["/en/foo", "/page-not-found"],
    ["/mission-control", "/page-not-found"],
    ["/pl/foo", "/pl/page-not-found"],
    ["/de/products/nope", "/de/page-not-found"],
  ])("answers %s with 404 and the page %s", async (path, page) => {
    serve();
    const response = await ask(path);
    expect(response.status).toBe(404);
    expect(await response.text()).toBe(`page ${page}`);
  });

  it("still answers 404 when the page cannot be read", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new Error("down"))));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await ask("/es/foo")).status).toBe(404);
    expect(log).toHaveBeenCalledOnce();
    log.mockRestore();
  });

  it("does not intercept its own request for the 404 page", async () => {
    for (const path of ["/page-not-found", "/pl/page-not-found"]) {
      expect((await ask(path)).headers.get("x-middleware-next")).toBe("1");
    }
  });

  it("keeps one address per English page", async () => {
    const response = await ask("/en/products/plot-armor?q=x");
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("http://localhost/products/plot-armor?q=x");
    expect((await ask("/en")).headers.get("location")).toBe("http://localhost/");
  });

  it("never redirects by the language of the browser", async () => {
    expect((await ask("/", { "accept-language": "pl" })).headers.get("x-middleware-next")).toBe("1");
  });
});
