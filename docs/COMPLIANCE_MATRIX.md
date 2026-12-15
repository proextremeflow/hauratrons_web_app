# Compliance matrix

Maps each security, privacy and quality requirement to what implements it, the evidence, who owns it and whether it was actually verified.

**This is not a compliance claim.** The project is *informed by* ISO/IEC 27001:2022 and 27002, ISO/IEC 27005, ISO/IEC 25010, OWASP ASVS and Top 10, the GDPR and WCAG 2.2 AA. It is not certified, audited or assessed against any of them, and nothing here is legal advice. Certification or a legal opinion would need independent verification.

**Verification status** (a row never claims more than its evidence):

| Status | Meaning |
|---|---|
| Verified locally | A command or test was run in the development sandbox and passed. Evidence is named. |
| Written, not run | The file exists and passes static checks, but it has not been executed where it matters (GitHub, a server). |
| Documented only | Described in a document; no code or test yet. |
| Owner action | Needs a decision or a setting that only the owner can make. |
| Not implemented | Does not exist. Listed so the gap is visible. |

Owner column: **O** = owner, **A** = agent can maintain it, **O+A** = both.

## Governance and process

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| G-01 | Documented risks, reviewed | [RISK_REGISTER.md](RISK_REGISTER.md) | 20 risks with treatment | O+A | Documented only |
| G-02 | Documentation is part of the change | Rule in [AGENTS.md](../AGENTS.md); docs change in the same pull request | This repository's history | O+A | Documented only |
| G-03 | Honest status; no unverified claims | [PROJECT_STATUS.md](PROJECT_STATUS.md) lists commands and results | Command output recorded there | A | Verified locally |
| G-04 | Production changes need the owner | `deploy.yml` guard job; environment reviewers | `actionlint` clean; reviewers not configured | O | Owner action |
| G-05 | Changes reviewed before `main` | Pull requests, branch protection | Branch protection not configured | O | Owner action |
| G-06 | Incident response defined | [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md) | Never exercised | O+A | Documented only |
| G-07 | Backup and recovery defined and tested | [BACKUP_AND_RECOVERY.md](BACKUP_AND_RECOVERY.md) | No restore has ever been performed | O | Documented only |

## Access control and authentication

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| A-01 | Admin interface uses MFA | None: no admin interface exists | Mission Control has no route | O | Not implemented |
| A-02 | Authorisation on the server, deny by default | `src/features/mission-control/access.ts` | Unit tests; e2e: `/mission-control` is 404 | A | Verified locally (policy only, no routes use it yet) |
| A-03 | Least privilege on the host | Non-sudo `deploy` user, dedicated deploy key, no published app port | `deploy/compose.yaml` passes `docker compose config` | O | Written, not run |
| A-04 | Key-only SSH, no root login | `docs/DEPLOYMENT.md` setup commands | No server | O | Documented only |
| A-05 | Least-privilege CI tokens | `permissions:` blocks on every workflow and job | `actionlint` clean | A | Written, not run |

## Secure communication and configuration

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| C-01 | HTTPS everywhere, automatic renewal | Caddy automatic TLS | Not run; `caddy validate` not yet executed | O | Written, not run |
| C-02 | HSTS | `deploy/Caddyfile` (one year, no preload) | Not run | O | Written, not run |
| C-03 | Security response headers | `src/lib/security-headers.ts`, `next.config.ts` | Unit tests and e2e on desktop and mobile profiles; also seen on a 404 response with `curl` | A | Verified locally |
| C-04 | No framework disclosure header | `poweredByHeader: false` | e2e asserts `X-Powered-By` is absent | A | Verified locally |
| C-05 | DNSSEC and CAA on the domain | Registrar settings | Supported by the registrar according to its pages | O | Owner action |
| C-06 | Hardened containers | Non-root, read-only filesystem, no capabilities, limits | CI `docker` job smoke-tests these flags; has not run | A | Written, not run |

## Secure development (OWASP ASVS / Top 10 themes)

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| D-01 | Lint, typecheck, unit tests, build on every change | `ci.yml` job `check` | Run locally: see [PROJECT_STATUS.md](PROJECT_STATUS.md) | A | Verified locally; not run on GitHub |
| D-02 | End-to-end tests on the production artifact | Playwright suite (`e2e/`) | Run locally against `.next/standalone` | A | Verified locally; not run on GitHub |
| D-03 | Dependency vulnerabilities scanned | `npm audit` job, dependency review, Dependabot | `npm audit`: 0 vulnerabilities locally on 2026-12-07 | A | Verified locally; workflows not run |
| D-04 | Secrets scanned | gitleaks in `security.yml` | Not run | A | Written, not run |
| D-05 | Static analysis | CodeQL in `security.yml` | Not run | A | Written, not run |
| D-06 | Injection and unsafe input handled | No inputs reach storage, templates or commands. Slugs validated in `src/proxy.ts`. Build-time contact address validated. Deploy script validates image and version before use. | Unit tests; deploy tests with hostile arguments | A | Verified locally |
| D-07 | No sensitive data in the repository | `.gitignore`, `.dockerignore`, rules in `AGENTS.md` | Manual checks of `git status` before each commit; secret scan not run | O+A | Partly verified |
| D-08 | Reproducible builds from the lockfile | `npm ci` in CI and in the Dockerfile; fonts self-hosted so the build needs no network beyond the registry | Local build passes offline for fonts | A | Verified locally |
| D-09 | Rate limiting on authentication | None: no authentication | | O | Not implemented |
| D-10 | Session management | None: no sessions, no cookies | e2e: no cookies on 7 pages | A | Verified locally (nothing to manage) |

## Privacy (GDPR themes)

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| P-01 | Minimise personal data | No accounts, forms, cookies or analytics | e2e: one origin, no cookies, on 7 pages | A | Verified locally |
| P-02 | No third-party requests (fonts, scripts) | Self-hosted Archivo font | e2e same-origin test; build runs offline | A | Verified locally |
| P-03 | Inventory of personal data | [DATA_INVENTORY.md](DATA_INVENTORY.md) | | O+A | Documented only |
| P-04 | Privacy notice in the languages offered | `/privacy`, `/pl/privacy`, `/de/privacy`, `/es/privacy` | Pages exist and are tested; text is a draft, **not legal advice**; controller identity, hosting provider and retention are still pending | O | Owner action |
| P-05 | Defined log retention | Size-based rotation exists; no time limit chosen | | O | Owner action |
| P-06 | Processor agreement with the hosting provider | Provider's standard terms | Not reviewed | O | Owner action |
| P-07 | Rights requests and breach handling | [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md) | Never exercised | O | Documented only |

## Accessibility (WCAG 2.2 AA)

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| W-01 | No automatically detectable violations | axe rules wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa | 17 pages × 2 profiles pass | A | Verified locally (automated rules only) |
| W-02 | Keyboard access, skip link, visible focus | Skip link first in tab order; focus ring in the design system | e2e: first Tab stop is the skip link | A | Verified locally for the skip link; the rest is not tested |
| W-03 | Reflow and no horizontal scrolling on small screens | Responsive layout, fluid headings | e2e overflow checks at 412 px and 320 px on 17 pages | A | Verified locally |
| W-04 | Language of page declared; language switcher | `lang` on `<html>`, `hreflang` links | e2e checks `lang` on every page | A | Verified locally |
| W-05 | Reduced motion respected | CSS media query | Not tested | A | Documented only |
| W-06 | Screen reader and zoom review | | | O | Not implemented |

## Availability and resilience (ISO/IEC 25010 themes)

| ID | Requirement | Implementation | Evidence | Owner | Status |
|---|---|---|---|---|---|
| V-01 | Health checks | `/api/health`, container and Caddy checks | e2e on the health endpoint | A | Verified locally |
| V-02 | Release rolls back automatically | `deploy/deploy.sh` | `deploy/test-deploy.sh` with fake `docker` and `curl`; fails when rollback is disabled | A | Verified locally |
| V-03 | External uptime monitoring | None configured | | O | Owner action |
| V-04 | Staging rehearsal before production | Same Compose file on a second host | No staging host exists | O | Owner action |
| V-05 | Browser support and responsiveness | Chrome desktop and a Pixel 7 profile | Other browsers untested | A | Partly verified |
