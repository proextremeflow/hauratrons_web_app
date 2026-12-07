import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { isKnownProductPath, proxy } from "./proxy";

const request = (path: string) => new NextRequest(`http://localhost${path}`);

describe("isKnownProductPath", () => {
  it("accepts every catalogue slug", () => {
    for (const product of products) {
      expect(isKnownProductPath(`/products/${product.slug}`)).toBe(true);
    }
  });

  it("rejects unknown, empty and malformed slugs", () => {
    expect(isKnownProductPath("/products/nope")).toBe(false);
    expect(isKnownProductPath("/products/")).toBe(false);
    expect(isKnownProductPath("/products/%E0%A4%A")).toBe(false);
    expect(isKnownProductPath("/products/..%2Fsecret")).toBe(false);
  });
});

describe("proxy", () => {
  it("lets a known product through unchanged", () => {
    const slug = products[0].slug;
    const response = proxy(request(`/products/${slug}`));
    expect(response.headers.get("x-middleware-next")).toBe("1");
    expect(response.headers.get("x-middleware-rewrite")).toBeNull();
  });

  it("rewrites an unknown product to a route that does not exist", () => {
    const response = proxy(request("/products/nope"));
    expect(response.headers.get("x-middleware-rewrite")).not.toBeNull();
    expect(response.headers.get("x-middleware-next")).toBeNull();
  });
});
