# Project status

What is done, and how it was checked. Every result below comes from a command that was actually run; nothing is carried over from memory or from an earlier run. Where something has **not** been run, it says so.

## Verified state

| | |
|---|---|
| Date | 2026-12-07 |
| Branch | `feature/production-readiness` |
| Code state verified | commit `188ee46` (later commits on the branch change documentation only) |
| Machine | Linux development sandbox, Node.js 22.23.5, npm 10.9.9, Google Chrome for Testing 158 |
| Starting point | clean `npm ci` from the lockfile, `.next` and `node_modules` removed first |

## Checks that were run

| Check | Command | Result |
|---|---|---|
| Install from lockfile | `npm ci` | exit 0, 0 vulnerabilities |
| Lint | `npm run lint` | exit 0 |
| Typecheck | `npm run typecheck` | exit 0 |
| Unit tests | `npm test` | 7 files, **40 tests passed** |
| Production build | `npm run build` | exit 0, 34 static pages generated |
| End-to-end and accessibility | `npx playwright test` (desktop Chrome and Pixel 7 profile, against `.next/standalone/server.js`) | **158 passed, 0 failed**, 18 skipped by design (narrow-screen and keyboard checks run on one profile only) |
| Deploy and rollback logic | `bash deploy/test-deploy.sh` | **25 checks passed**; disabling the rollback in a copy made the suite fail |
| Shell scripts | `shellcheck -s sh deploy/deploy.sh`, `shellcheck -s bash deploy/test-deploy.sh` | exit 0 |
| Workflow files | `actionlint -shellcheck=shellcheck .github/workflows/*.yml` | exit 0 |
| Compose file | `docker compose --env-file deploy/env.example -f deploy/compose.yaml config -q` | exit 0 |
| Dependency vulnerabilities | `npm audit --omit=dev --audit-level=high` | 0 vulnerabilities |

What the end-to-end suite covers, on each of 17 public pages unless stated: HTTP 200, `lang`, exactly one `h1`, a title; axe rules for WCAG 2.0, 2.1 and 2.2 level A and AA with no violations; no horizontal overflow at 412 px (and at 320 px on the desktop profile). Also: real 404s for unknown, traversal-style and malformed product slugs and for unknown routes in both languages; the health endpoint; security headers and the absence of `X-Powered-By` and `Set-Cookie`; the language switcher in both directions and its fallback; `robots.txt` and the sitemap alternates; `/mission-control` returns 404; the skip link is the first Tab stop; on seven pages, every request goes to the site's own origin and no cookie is set.

Automated accessibility rules find only part of the problems. A manual review is still needed.

## Defects found by these checks and fixed

1. Unknown product slugs returned HTTP 200 on the first request (a streamed page cannot change its status). Fixed with `src/proxy.ts`; verified on the standalone server.
2. The language switcher always went to the other language's home page. It now goes to the matching page when there is one.
3. The Polish header overflowed by 2 px on a 412 px phone, and the English header by 14 px at 320 px.
4. Page titles such as "Documentation" were as wide as a 412 px screen and overflowed on narrower common phones; headings now scale down.
5. The first end-to-end run attached to a stale server from an earlier build, which would have produced meaningless results. The Playwright configuration now refuses to reuse a running server.

## Not verified

| Item | Why | What would verify it |
|---|---|---|
| GitHub Actions workflows | Never run; this environment has no way to run them | Open the pull request and read the checks |
| Container image build and the hardened start | Container registries are unreachable from the development sandbox, so the base image could not be pulled | The `docker` job in `ci.yml`, or a build on any machine with registry access |
| Caddyfile syntax | A Caddy binary was downloaded to check it, but the sandbox's permission rules declined to run it, so it was removed unused | The `docker` job runs `caddy validate` |
| TLS issuance, renewal, HSTS, HTTP/3 | No host or domain | Staging server |
| Staging deploy, rollback and backup restore on a real host | No server | Staging server; see the drills below |
| Behaviour in Firefox, Safari and real phones | Only Chrome profiles were used | Manual or extended browser matrix |
| Screen reader, keyboard-only and zoom review | Not done | Manual review |
| CodeQL, gitleaks, dependency review | Never run | Pull request |

## Drills and rehearsals

| Drill | Last done | Result |
|---|---|---|
| Restore from provider backup | never | |
| Rebuild on a new server | never | |
| Manual rollback on staging | never | |
| Incident response walkthrough | never | |

## Owner decisions still open

See [AGENT_HANDOFF.md](AGENT_HANDOFF.md#owner-decisions).

## Catalog discovery — follow-up (2026-12-09)

Implemented local search, field/status filters, result count, empty state and reset on the existing English product page. Added unit and browser regression tests. The checks recorded above apply to the earlier commit only. Full dependency install, lint, typecheck, unit suite, build and browser suite have not been run for this change; verification is pending in a complete development environment. No deployment or authentication changes.

Isolated verification on 2026-12-09: `git hash-object catalog-search.ts` matched the committed blob `12c643ed2d9874a99416c6d3908c54fbc74776a0`. TypeScript 5.8.3 compiled that exact search module with `--strict --target ES2020 --module commonjs` against fixture type/status modules. Node.js 22.16.0 passed 7 isolated assertions (blank input, accents and case, multiword mismatch, combined filters, empty results, planned content, immutability). This is not a full project typecheck, Vitest run or browser test.

## Catalog comparison — 2026-12-09

Added a local three-product comparison on the existing English catalog, with duplicate selection disabled, separate current/planned capabilities, and unit/browser regression cases. Full verification pending. No new dependencies, routes, external requests or persistence. The earlier verification applies only to its stated code revision.

Isolated verification on 2026-12-09: TypeScript 5.8.3, `tsc --strict --target ES2020 --module commonjs catalog-comparison.ts` against a minimal Product fixture; five Node.js 22.16.0 assertions passed (order/deduplication/cap, empty, missing, catalog immutability, selection immutability). Git blob 1fdafbc998541c04c9ab78c803a78f90017063f1 matched the committed helper. Full Next.js build and UI test not run: git remote access from the test environment failed with DNS resolution error. This is not a full project typecheck or Vitest/Playwright run.

## Four languages (2026-12-12)

Branch `feature/portal-four-language-localization`, on top of `feature/studio-portal-areas`. The whole site in English, Polish, German and Spanish, a language selector in the header, catalog filters kept in the address, real 404 pages in every language. This section replaces the pending notes above for catalog discovery and comparison.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 10 files, 90 tests passed; 131 static pages |
| End-to-end and accessibility | `npm run e2e` (desktop Chrome and Pixel 7 profile) | **910 passed, 0 failed**, 154 skipped by design (narrow-screen, width and keyboard checks run on one profile only) |

The end-to-end suite now visits all 29 pages in all four languages (116 addresses): status 200, `lang`, one `h1`, canonical address and five `hreflang` links, internal links that exist and stay in the language, no console errors or hydration warnings, axe rules, no horizontal overflow at 412 and 320 px, no title word cut at 320 px. The header with the open language list is measured in every language at 320, 390, 430, 768, 1024, 1280, 1366, 1920 and 3440 px.

Defect found and fixed: the proxy rewrite for unknown products stopped returning status 404 (it returned 200). Every unknown address now gets a real 404.

Not verified: Firefox, Safari, real phones, screen readers, and a review of the Polish, German and Spanish texts by native speakers.

## Permissions-Policy and current Chrome (2026-12-15)

Current Chrome no longer knows the `bluetooth` and `browsing-topics` features and logged a console error on every page, which failed the end-to-end suite in CI. Both entries were removed from the header; the site uses neither and loads no third-party code.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | 10 files, 90 tests passed |
| End-to-end and accessibility | `npm run e2e` | 910 passed, 0 failed, 154 skipped by design |

Open: the CI job "dependency review" fails because the dependency graph is turned off in the repository settings, which only the owner changes.

## LunaGuard address and button (2026-12-15)

LunaGuard has a public address, so its release record is now `deployed` (not `production-verified`) and its product page shows a clear button in all four languages. Any product whose record has an address gets the same button.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 90 tests passed |
| End-to-end and accessibility | `npm run e2e` | 914 passed, 6 failed, 154 skipped by design; all 6 were the new test matching two links |
| New test after its correction | `npx playwright test product-link` | 10 passed, 0 failed |

The address answered 200 and the button opened the sign-in page. Signing in on the live address was not tested.

## Golden neurons and the Plot Armor Android palette (2026-12-15)

The five colour tokens now follow the Plot Armor Android design (carbon, ivory, brass, steel) in place of graphite and red. The home page and every product page have an interactive neural network: it drifts and fires signals by itself, gathers around the pointer and answers a click or a tap. With reduced motion it stands still and only lights up around the pointer. The mood slider stays. `docs/DATA_INVENTORY.md` now names the slider's local storage value, which it had denied.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 90 tests passed |
| End-to-end and accessibility | `npm run e2e` | 926 passed, 0 failed, 154 skipped by design |

Not verified: Firefox, Safari, real phones, battery use.

## AI Lab link (2026-12-15)

At the owner's request the AI Laboratory page and the AI Lab product page link to the AI Lab sign-in page. The AI Lab release record is now `deployed`, and the note about private tools says what the link does.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 90 tests passed |
| End-to-end and accessibility | `npm run e2e` | 932 passed, 0 failed, 154 skipped by design |

The address answered 200. Signing in was not tested.

## Three visual styles (2026-12-15)

At the owner's request the mood slider is removed and the visitor picks one of three looks for the whole portal: cinema (red and black, default), heaven (white and blue) or limbo (grey, rainy concrete). The golden neural network is the same in all three; limbo adds falling rain, which is not drawn under reduced motion. The choice stays in the browser's local storage and the privacy notice says so.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 93 tests passed |
| End-to-end and accessibility, all pages in all three looks | `npm run e2e` | 1404 passed, 0 failed, 154 skipped by design |

Axe measures contrast against the plain page colour; text over the artwork was checked by eye on desktop and phone screenshots. Not verified: Firefox, Safari, real phones.

## Neural tissue, sparks and birds (2026-12-15)

The golden network is now made of nerve cells with branching dendrites and axons. It is barely visible at rest, lights up as an impulse under a moving pointer and fades after the pointer stops; now and then a cell fires by itself, so phones see it too. Behind it fly sparks (cinema), birds in a V (heaven) or rain (limbo). Nothing moves by itself under reduced motion.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 97 tests passed |
| End-to-end and accessibility | `playwright test` on port 3217, because 3210 was in use | 1406 passed, 0 failed, 154 skipped by design |

Headless Chrome on the development PC kept the full refresh rate, also at phone size with the processor slowed down six times. Not verified: Firefox, Safari, real phones, battery use.

## Neural network removed, sparks, birds and rain refined (2026-12-15)

The owner found that the neural network made texts harder to read, so it is gone from every look. Sparks have depth, a glow below the edge and bursts; birds are drawn as geese with beating and gliding wings and fly above the headings; rain has three distances, gusts, fog and splashes. Under reduced motion nothing is drawn.

| Check | Command | Result |
|---|---|---|
| Lint, typecheck, unit tests, build | `npm run check` | exit 0; 95 tests passed |
| End-to-end and accessibility | `playwright test` on port 3217 | 1416 passed, 0 failed, 154 skipped by design |

Not verified: Firefox, Safari, real phones, battery use.
