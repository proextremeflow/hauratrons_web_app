/**
 * Security response headers for every route.
 *
 * Content-Security-Policy: pages are statically prerendered, so a per-request
 * nonce is not possible, and Next.js inlines small scripts and styles. The
 * policy therefore allows 'unsafe-inline' for scripts and styles but locks
 * everything else down: same-origin only, no plugins, no framing, no foreign
 * form targets. Moving to a nonce-based policy means rendering every page
 * dynamically (see docs/SECURITY.md, "Known limitations").
 *
 * Strict-Transport-Security and `upgrade-insecure-requests` belong to the TLS
 * terminating reverse proxy (see deploy/Caddyfile), not to the app: the app
 * also runs over plain http on localhost.
 */
export type HeaderEntry = { key: string; value: string };

export function contentSecurityPolicy({ development }: { development: boolean }): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // 'unsafe-eval' is needed by React's dev tooling only, never in production.
    "script-src": ["'self'", "'unsafe-inline'", ...(development ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'", ...(development ? ["ws:", "wss:"] : [])],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };
  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
}

export function securityHeaders({ development }: { development: boolean }): HeaderEntry[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy({ development }) },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), browsing-topics=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}
