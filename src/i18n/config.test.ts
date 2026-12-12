import { describe, expect, it } from "vitest";
import { alternatePath, locales, routes } from "./config";

describe("alternatePath", () => {
  it("maps every translated page to its counterpart in the other locale, both ways", () => {
    for (const key of ["home", "privacy", "contact"] as const) {
      expect(alternatePath(routes.en[key], "pl")).toBe(routes.pl[key]);
      expect(alternatePath(routes.pl[key], "en")).toBe(routes.en[key]);
    }
  });

  it("falls back to the home page of the target locale for untranslated pages", () => {
    expect(alternatePath("/products", "pl")).toBe("/pl");
    expect(alternatePath("/products/plot-armor", "pl")).toBe("/pl");
    expect(alternatePath("/pl/nieistnieje", "en")).toBe("/");
  });

  it("ignores a trailing slash and a query string", () => {
    expect(alternatePath("/privacy/", "pl")).toBe("/pl/prywatnosc");
    expect(alternatePath("/pl/kontakt?x=1", "en")).toBe("/contact");
  });

  it("returns the same page when asked for the current locale", () => {
    expect(alternatePath("/privacy", "en")).toBe("/privacy");
    expect(locales).toContain("pl");
  });
});
