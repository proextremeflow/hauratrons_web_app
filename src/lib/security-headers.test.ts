import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, securityHeaders } from "./security-headers";

describe("content security policy", () => {
  const production = contentSecurityPolicy({ development: false });

  it("restricts everything to the same origin by default", () => {
    expect(production).toContain("default-src 'self'");
    expect(production).toContain("object-src 'none'");
    expect(production).toContain("base-uri 'self'");
    expect(production).toContain("form-action 'self'");
    expect(production).toContain("frame-ancestors 'none'");
  });

  it("allows no foreign origins in production", () => {
    expect(production).not.toMatch(/https?:/);
    expect(production).not.toContain("*");
  });

  it("allows eval and web sockets in development only", () => {
    expect(production).not.toContain("'unsafe-eval'");
    expect(production).not.toContain("ws:");
    const development = contentSecurityPolicy({ development: true });
    expect(development).toContain("'unsafe-eval'");
    expect(development).toContain("ws:");
  });
});

describe("security headers", () => {
  const headers = securityHeaders({ development: false });
  const get = (key: string) => headers.find((header) => header.key === key)?.value;

  it("sets the baseline headers once each", () => {
    const keys = headers.map((header) => header.key);
    expect(new Set(keys).size).toBe(keys.length);
    expect(get("X-Content-Type-Options")).toBe("nosniff");
    expect(get("X-Frame-Options")).toBe("DENY");
    expect(get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(get("Cross-Origin-Opener-Policy")).toBe("same-origin");
    expect(get("Permissions-Policy")).toContain("camera=()");
  });

  it("leaves HSTS to the TLS-terminating proxy", () => {
    expect(get("Strict-Transport-Security")).toBeUndefined();
    expect(get("Content-Security-Policy")).not.toContain("upgrade-insecure-requests");
  });
});
