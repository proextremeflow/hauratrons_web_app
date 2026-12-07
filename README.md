# Hauratrons Web App

The public portal of **Hauratrons Interactive A.I. Studio**, and the future home of the studio's private Mission Control.

*Engineering the next reality.*

## Status

Version 0.1, first working version.

| Area | State |
|---|---|
| Public portal: home, product catalog, product pages, section pages | Working |
| SEO: metadata, Open Graph, sitemap, robots | Working |
| Mission Control | Domain model and deny-by-default access policy only. No route, no login. |
| Database, API, authentication | Not started (see [docs/ROADMAP.md](docs/ROADMAP.md)) |

## Run locally

Requirements: Node.js 20.9 or newer, npm.

```bash
npm install
cp .env.example .env.local   # optional; defaults work for local development
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then TypeScript check |
| `npm test` | Unit tests (Vitest) |
| `npm run check` | All of the above, in order |

## Continuous integration

`.github/workflows/ci.yml` runs install, lint, typecheck, test and build on every pull request and on pushes to `main`, using Node.js 22. The build downloads the Archivo font from Google Fonts, so it needs network access.

## Stack

Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Lucide icons, Vitest. Font: Archivo (variable, with a width axis), served through `next/font`.

## Where things are

```
src/
  app/                  routes (one folder per page)
  components/           presentation: brand, layout, home, products
  data/                 public content: products, studio, navigation
  features/
    mission-control/    private dashboard: types and access policy, not routed
  lib/                  small shared helpers
docs/
  ARCHITECTURE.md       how the app is built and how it will grow
  ROADMAP.md            what comes next
```

To change what the site says about a product, edit `src/data/products.ts`. Nothing else needs to change.

## Rules for contributors (human or AI)

Read [AGENTS.md](AGENTS.md) first. In short:

- This repository contains **only** the web app. Every studio product lives in its own repository.
- Everything in `src/data` is public. Never add private repository names, local paths, ports, credentials or internal reports.
- Statuses must be honest: `current` lists what exists today, `planned` lists the rest. The tests enforce part of this.
- Never commit `.env.local` or any secret.
