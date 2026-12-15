# Architecture

## Goals

1. A public portal that presents the studio and its products truthfully.
2. Room to grow a private **Mission Control** without rebuilding the app.
3. No infrastructure before it is needed.

## Current shape (v0.2)

```
Browser ──HTTPS──► Caddy (TLS, HSTS, compression, logs)
                     └──► Next.js standalone server (static prerender, one health endpoint)
                            ├── src/app        routes: (en) at the root, [lang] for /pl, /de, /es
                            ├── src/components presentation
                            ├── src/data       typed public content (single source of truth)
                            ├── src/i18n       typed dictionaries and route table
                            └── src/proxy.ts   404 for unknown addresses, before streaming
```

- Every public page is static. There is no database, no user data, no cookies and no outbound request. Tests check the same-origin and no-cookie claims.
- `cacheComponents` is enabled. Every page in every language is prerendered from `generateStaticParams`. A streamed page always starts with HTTP 200, so `src/proxy.ts` compares each address with the static page list and answers unknown ones with a real 404 in the language of the address. Next.js ignores the status of a rewrite and prerenders `notFound()` as an empty document, so the proxy reads the prerendered `page-not-found` page from its own server on the loopback interface, once per language, and keeps it in memory.
- Content and presentation are separate: pages read typed objects from `src/data` and render them with shared components. A product appears in the catalog, the home page, channel pages (web apps, AI laboratory, plugins), the footer and the sitemap from one entry in `src/data/products.ts`.
- **Catalog discovery.** `/products` filters the public product data in the browser. The filters are kept in the address (`q`, `field`, `status`), so a reload, a shared link and a change of language keep them; unknown values are ignored. No external API, cookies or analytics. Search covers planned features but does not change their status.
- **Product comparison.** The catalog compares up to three distinct public products, kept in the address as `compare`. The cards present current and planned capabilities separately from the same public source.
- **Languages.** English, Polish, German and Spanish. English is the default and lives at the root URLs, so no existing link changed; the others use the same paths under `/pl`, `/de` and `/es`. The address alone decides the language: no cookie, no redirect by browser language. `/en/...` redirects permanently to the plain address. Each page is one server view in `src/views/` that receives the language; the routes are thin wrappers. Texts are typed JSON: interface in `src/i18n/*.json`, catalog in `src/i18n/content/*.json`, with the facts only in `src/data`. Unit tests reject missing, empty or untranslated texts, lost placeholders and changed facts. Dictionaries stay on the server. The selector in the header and the links in the footer lead to the same page in another language and keep query and fragment (the footer links work without JavaScript). Every page declares a canonical address, `hreflang` for all languages and `x-default`, and so does the sitemap. Adding a language is described at the top of `src/i18n/config.ts`.
- **Fonts** are self-hosted (Archivo variable, OFL-1.1, `src/app/fonts/`) so the build needs no network and the site loads nothing from other origins.
- **Security headers** come from `src/lib/security-headers.ts` through `next.config.ts`. HSTS and `upgrade-insecure-requests` are added by Caddy. See [SECURITY.md](SECURITY.md).
- **Health.** `GET /api/health` returns `{status, version}` with `no-store`. `version` comes from `APP_VERSION`, set at build and run time.

### Design system

The portal has three looks and the visitor picks one: **cinema** (red and black, the default), **heaven** (white and blue) and **limbo** (grey, rainy concrete). The look is the `data-style` attribute of `<html>`. Tokens live in `src/app/globals.css`: the defaults under `@theme`, the other two looks in `html[data-style=…]` blocks.

| Token | Cinema | Heaven | Limbo | Role |
|---|---|---|---|---|
| Obsidian | `#09090b` | `#f5f9fd` | `#363b3d` | background (light in heaven) |
| Graphite | `#29282b` | `#d5e5f4` | `#596063` | surfaces, decorative geometry |
| Bronze | `#ff635a` | `#1b5c9e` | `#ecc470` | the single accent: actions, emphasis, focus ring |
| Ivory | `#f4f1ee` | `#12253b` | `#f0f2f1` | text (dark in heaven) |
| Signal | `#8aa0ae` | `#2f7fb5` | `#b3c8d4` | reserved for "exists today" status markers |
| Neuron | `#cdb377` | `#b07d1c` | `#e2bb66` | gold of the neural network and the mark, shared by all looks |

The token names keep their original meaning, not their hue. `src/lib/visual-style.ts` owns the list of looks, the stored choice (local storage, `hauratrons.style`) and the small script in the document head that restores it before the first paint. `StyleSwitch` is in the hero, in the header and, on phones, in the menu. The neural network (`src/components/home/neurons.mjs`) is grown once per window size: cell bodies, branching dendrites and axons between cells. A moving pointer sends an impulse outwards along the branches; it fades once the pointer rests. It reads its gold from the tokens. `--ambience` names what moves behind it (`src/components/home/ambience.mjs`): sparks in cinema, a V of birds in heaven, rain in limbo. Under reduced motion none of these move. The artwork of each look is chosen by `--art` in `globals.css`; files are in `public/art/`.

Typography uses one family, Archivo, along its width axis. Display text is set expanded (`.type-display`, 125%), headings slightly expanded (`.type-heading`), metadata condensed (`.type-meta`), and body text at normal width.

The mark (`src/components/brand/hauratrons-mark.tsx`) is a hexagon holding two pillars joined through one node. It draws itself once in the home page hero. That is the only motion not started by the user, and it is disabled when the visitor prefers reduced motion.

### Accessibility baseline

Skip link, visible focus ring, semantic landmarks and headings, `aria-current` in navigation, real table markup for the product register, status conveyed in text (not only by colour), and support for reduced motion.

## Mission Control, also called Command Center (planned, not built)

Mission Control is a private dashboard for running the studio: repositories, builds and tests, releases, tasks and sprints, and reports from development agents.

### What exists now

`src/features/mission-control/`:

- `types.ts`: the domain model (repositories, check runs, releases, tasks, sprints, agent reports) and a `RepositorySource` interface for read-only data sources.
- `access.ts`: a pure, unit-tested access policy. It **denies by default**: access needs `MISSION_CONTROL_ENABLED=true`, a configured authentication provider and a verified identity on an allowlist. No provider exists yet, so every request is denied whatever the environment says.

There is no `/mission-control` route. It returns 404, and `robots.txt` disallows it in advance.

### How it will be added

1. **Authentication first.** GitHub OAuth for the owner, with verified identity checked against `MISSION_CONTROL_ALLOWLIST`. Sessions use signed, HTTP-only cookies. The route is added only after this works.
2. **Route group.** `src/app/(private)/mission-control/` with a layout that calls the access policy on every request and renders nothing without a granted decision. Mission Control pages read runtime data, so they render dynamically inside `<Suspense>` while the public site stays static.
3. **GitHub integration.** A GitHub App with read-only permissions (metadata, issues, pull requests, checks), implementing `RepositorySource` on the server. Tokens never reach the browser.
4. **Persistence when needed.** PostgreSQL for tasks, sprints and agent reports, once data that GitHub does not already hold has to be stored.
5. **Agent reports.** Reports are attached to pull requests, each with its verification commands and outcomes. Mission Control shows them with their evidence level: repository, local, agent report, planned or unverified.

Mission Control code must never be imported by public pages, and public content must never carry private data.

### Design: what it shows

| Module | Source | Notes |
|---|---|---|
| Repository inventory | GitHub App, read-only | Names and visibility only for repositories the owner chooses to list |
| Project status and milestones | Issues, milestones, project boards | Rendered with an evidence level for each claim |
| AI agent activity | Reports attached to pull requests | Each with its verification commands and result; never raw transcripts |
| Deployment status | The deploy workflows' runs and `/api/health` | Version live per environment, last release, last rollback |
| Monitoring | External uptime checks and the health endpoint | Read-only |
| Documentation | Rendered from repository docs | |
| Product management | `src/data/products.ts` and issues | |
| Finance overview | Studio-level figures the owner publishes to it | **Aggregates only.** Personal finance data of any product never enters Mission Control |

### Design: how it is kept apart

- **Separate deployment.** Its own container, its own subdomain, its own origin and cookies. The public site never reads from it and never links to its internals.
- **Separate trust zone.** It holds credentials (a GitHub App key, session secrets) that the public site must never see. Different environment files, different secrets, no shared volume.
- **Cryptocurrency or trading execution is out of scope.** Such systems run elsewhere and are never reachable from the public site or from Mission Control. At most Mission Control may display a read-only status that the owner chooses to publish.
- **Least privilege.** The GitHub integration is a GitHub App with read-only permissions. Authorisation is checked on the server for every request and every Server Function, deny by default (`access.ts`).
- **Never exposed:** private repository contents, credentials, personal finance data, internal reports. The public status of a product comes only from `src/data`.
- **Prerequisites before any route or login exists:** the list in [SECURITY.md](SECURITY.md#requirements-for-anything-that-adds-accounts-or-admin-features), including MFA for administrators and nonce-based CSP on those routes. Which sign-in method provides the MFA (a GitHub account with enforced two-factor, or passkeys) is an owner decision.

## Deployment

```
GitHub (main) ──► ci: lint, types, unit, e2e + axe, audit, image build ─┐
                                                                         ├─► deploy (manual, owner only, approval)
developer ──► security: secret scan, CodeQL, dependency review ─────────┘        │
                                                                                  ▼
                              GHCR image (by digest) ──► VPS: Docker Compose: Caddy ──► web (non-root, read-only)
                                                          deploy.sh: health gate ──► automatic rollback
```

Details, purchase requirements, server setup and verification status: [DEPLOYMENT.md](DEPLOYMENT.md). Backups and recovery: [BACKUP_AND_RECOVERY.md](BACKUP_AND_RECOVERY.md). The pipeline was written and statically checked but **has not run on GitHub or on a server**.

Decisions that shaped it:

- **VPS with Docker Compose** rather than shared hosting or a platform product: full control of the process, TLS and headers, identical environments, easy rollback.
- **One environment per host.** Staging and production run the same Compose file with different env files.
- **Images are environment-specific** because `NEXT_PUBLIC_*` values are inlined at build time.
- **Deploy by digest, verify by version.** The script accepts a release only when `/api/health` reports exactly the version it deployed.

## Environment variables

See `.env.example` for development and `deploy/env.example` for servers.

| Variable | When read | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | build | Canonical URLs, sitemap, social cards |
| `NEXT_PUBLIC_CONTACT_EMAIL` | build | Public contact address; the page says one will be published while it is empty |
| `APP_VERSION` | build and run | Release identifier reported by `/api/health` |
| `MISSION_CONTROL_ENABLED`, `MISSION_CONTROL_ALLOWLIST` | run | Read by the deny-by-default policy; no route exists yet |

Variables prefixed `NEXT_PUBLIC_` reach the browser and must never hold secrets.
