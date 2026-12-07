# Security

What this project does to stay secure, what it does not do yet, and how to report a problem.

This baseline is **informed by** ISO/IEC 27001:2022 and 27002 (control themes), ISO/IEC 27005 (risk method), ISO/IEC 25010 (quality model), the OWASP Top 10 and ASVS, the GDPR and WCAG 2.2 AA. It is **not certified** against any of them and makes no claim of legal compliance. [COMPLIANCE_MATRIX.md](COMPLIANCE_MATRIX.md) maps each requirement to what implements it, the evidence, the owner and whether it was actually verified.

## Reporting a vulnerability

Use GitHub's private vulnerability reporting for this repository (Security tab → Report a vulnerability). It must be enabled by the owner in the repository settings; until it is, no dedicated security contact exists, and the public Security page says so. A security e-mail address will be published when the owner chooses one. Please do not open a public issue for a vulnerability.

## Shape of the attack surface

The public site is static pages plus one health endpoint behind a reverse proxy. It has **no database, no user accounts, no forms, no cookies, no third-party scripts and no outbound calls**. That removes whole classes of problems (injection into stored data, session theft, CSRF, account takeover) rather than defending against them. Everything that follows is about keeping it that way and protecting the build, the host and the deployment path.

Mission Control (private dashboard) and any commerce are **not implemented**. They will change this section; see [ARCHITECTURE.md](ARCHITECTURE.md) for the rules they must meet first.

## Controls in the code

| Control | Where | Notes |
|---|---|---|
| Security response headers | `src/lib/security-headers.ts`, applied in `next.config.ts` | CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. Unit tests and e2e tests check them. |
| Framework not advertised | `poweredByHeader: false` | |
| No third-party origins | self-hosted font, no scripts | e2e test records every request on 7 pages and requires one origin and no cookies |
| Unknown product slugs return 404 | `src/proxy.ts` | Streaming pages start with HTTP 200, so the check runs before streaming. Malformed or traversal-style slugs are rejected too. |
| Contact address validated | `src/lib/contact.ts` | The value comes from the build environment, never from a visitor. Rejects whitespace, quotes and angle brackets. |
| Mission Control denied by default | `src/features/mission-control/access.ts` | No route exists. Adding one before real authentication is forbidden by [AGENTS.md](../AGENTS.md). |
| Health endpoint | `src/app/api/health/route.ts` | Returns only `{status, version}`, `Cache-Control: no-store`. The version is a release identifier. |

### Content Security Policy and its known limit

The policy is `default-src 'self'` with `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `frame-ancestors 'none'`. **`script-src` and `style-src` still allow `'unsafe-inline'`**, because the pages are prerendered and a per-request nonce needs dynamic rendering for every page. That weakens CSP as a defence against injected script. It is acceptable only while the site has no user-controlled content. When Mission Control or commerce arrive, those routes must render dynamically with nonces (see risk R-02).

HSTS and `upgrade-insecure-requests` are set by Caddy, not by the app, because they are only correct behind TLS (`deploy/Caddyfile`). HSTS is one year **without** `includeSubDomains` or `preload`; those are hard to undo and need an owner decision.

## Controls in the pipeline

| Control | Where | Status |
|---|---|---|
| Lint, typecheck, unit tests, build | `ci.yml` | Verified locally; not yet run on GitHub |
| End-to-end and axe accessibility tests | `ci.yml` (`e2e`) | Verified locally; not yet run on GitHub |
| Dependency audit (high and above) | `ci.yml` (`audit`) | `npm audit` reports 0 vulnerabilities locally on 2026-12-07 |
| Dependency review on pull requests | `security.yml` | Written; not run |
| Secret scanning | `security.yml` (gitleaks) | Written; not run. GitHub's own secret scanning for public repositories is a separate, owner-enabled setting |
| Static analysis | `security.yml` (CodeQL) | Written; not run |
| Automated dependency updates | `.github/dependabot.yml` | Written; active once merged |
| Container build, hardened start, smoke test | `ci.yml` (`docker`) | Written; **never run** |
| Deploy approvals | `deploy.yml`, `rollback.yml` | Owner-only guard job plus environment reviewers (owner setting) |

Residual supply-chain risks: workflow actions are pinned to major versions, not commit hashes, and base images are pinned to a tag, not a digest. Dependabot proposes updates; moving to hash pinning is a later hardening step (R-05).

## Controls on the host

All of these are **documented, not verified**, because no server exists yet. See [DEPLOYMENT.md](DEPLOYMENT.md).

- Ubuntu LTS with unattended security updates.
- SSH: key login only, no root login, no password authentication.
- Firewall allowing only SSH, 80, 443/tcp and 443/udp.
- A `deploy` user without sudo. It is in the `docker` group, which is root-equivalent on that host (R-06).
- Containers: non-root user (10001), read-only root file system, all capabilities dropped (Caddy keeps only the one needed to bind ports 80 and 443), `no-new-privileges`, memory, CPU and process limits, no published port for the app, internal network only.
- Caddy terminates TLS with automatic certificates and renewal, redirects HTTP to HTTPS and adds HSTS.
- Logs rotate by size (10 MB × 5 per container).

## Secrets

- The repository holds **no secrets**. `.env*` files, keys and certificates are git-ignored and excluded from Docker builds.
- Deployment secrets (`DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`) live in GitHub environment secrets, one set per environment, and the SSH key is removed from the runner after each job.
- Server env files are `chmod 600` and contain only non-secret configuration.
- Variables starting `NEXT_PUBLIC_` are public by definition. Nothing secret may use that prefix.

If a secret is ever committed, treat it as leaked: rotate it first, then remove it from history only with the owner's approval. See [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md).

## Requirements for anything that adds accounts or admin features

Before Mission Control gets a route or login:

1. Authentication with multi-factor sign-in for administrators.
2. Authorisation checked on the server for every request and every Server Function, with deny by default.
3. Signed, HTTP-only, same-site session cookies; short lifetime; revocation.
4. Input validation on every input and output encoding by default.
5. Rate limiting and lockout on sign-in.
6. Security headers with nonce-based CSP on those routes.
7. Audit log of sign-ins and administrative actions, without secrets or personal data beyond what is needed.
8. Least-privilege, read-only integration tokens (a GitHub App, not a personal token).
9. Strict separation from the public site and from anything that holds credentials, personal finance data or cryptocurrency keys. Trading or execution systems never run in this application or on its host.

## Known gaps

- Nothing in the delivery pipeline has been executed on GitHub or on a server.
- No rate limiting at the proxy (provider anti-DDoS only). Acceptable for a static site; revisit with Mission Control.
- No external uptime monitoring is configured.
- No manual accessibility review (screen reader, zoom, reduced motion). Automated rules pass; they find only part of the problems.
- No penetration test and no independent review.
