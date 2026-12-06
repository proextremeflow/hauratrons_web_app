# Architecture

## Goals

1. A public portal that presents the studio and its products truthfully.
2. Room to grow a private **Mission Control** without rebuilding the app.
3. No infrastructure before it is needed.

## Current shape (v0.1)

```
Browser ──► Next.js (App Router, static prerender)
              ├── src/app          routes
              ├── src/components   presentation
              └── src/data         typed public content (single source of truth)
```

- Every public page is static. There is no database, no API and no user data.
- `cacheComponents` is enabled. Product pages are prerendered from `generateStaticParams`; an unknown slug resolves to `notFound()`.
- Content and presentation are separate: pages read typed objects from `src/data` and render them with shared components. A product appears in the catalog, the home page, channel pages (web apps, AI laboratory, plugins), the footer and the sitemap from one entry in `src/data/products.ts`.

### Design system

Tokens live in `src/app/globals.css` under `@theme`.

| Token | Value | Role |
|---|---|---|
| Obsidian | `#0c1016` | background |
| Graphite | `#202832` | surfaces, decorative geometry |
| Bronze | `#b9a17c` | the single accent: actions, emphasis, focus ring |
| Ivory | `#e7e2d9` | text |
| Signal | `#61877f` | reserved for "exists today" status markers |

Typography uses one family, Archivo, along its width axis. Display text is set expanded (`.type-display`, 125%), headings slightly expanded (`.type-heading`), metadata condensed (`.type-meta`), and body text at normal width.

The mark (`src/components/brand/hauratrons-mark.tsx`) is a hexagon holding two pillars joined through one node. It draws itself once in the home page hero. That is the only motion not started by the user, and it is disabled when the visitor prefers reduced motion.

### Accessibility baseline

Skip link, visible focus ring, semantic landmarks and headings, `aria-current` in navigation, real table markup for the product register, status conveyed in text (not only by colour), and support for reduced motion.

## Mission Control (planned)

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

## Deployment (planned)

Target: a VPS running Docker Compose behind a TLS-terminating reverse proxy.

- CI (GitHub Actions): lint, typecheck, test, build, then an image pushed to a private registry.
- Deploy: manual approval, pull the image, restart, health check, roll back to the previous tag on failure.
- Secrets live in the server environment and in GitHub environments, never in the repository.

## Environment variables

See `.env.example`. Variables prefixed `NEXT_PUBLIC_` reach the browser and must never hold secrets.
