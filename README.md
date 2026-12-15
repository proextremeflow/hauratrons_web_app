# Hauratrons Web App

The public portal of **Hauratrons Interactive A.I. Studio**, and the future home of the studio's private Mission Control.

*Engineering the next reality.*

## Status

Version 0.2, production-readiness work in progress. Nothing is deployed. See [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) for what was verified and how.

| Area | State |
|---|---|
| Public portal: home, product catalog, product pages, section pages | Working |
| The whole site in English (default), Polish (`/pl`), German (`/de`) and Spanish (`/es`) | Working, covered by tests; translations have not been reviewed by native speakers; the legal text is a draft that needs the owner's details |
| SEO: metadata, Open Graph, hreflang, sitemap, robots | Working |
| Security headers, health endpoint, real 404s | Working, covered by tests |
| Automated tests: unit, end-to-end, accessibility (axe) | Passing locally |
| Container image, Compose, Caddy, deploy and rollback scripts | Written; image build and Caddy config **not yet verified** |
| GitHub Actions: CI, security scans, deploy, rollback | Written and linted; **never run on GitHub** |
| Mission Control | Domain model and deny-by-default access policy only. No route, no login. |
| Commerce | Not implemented ([docs/COMMERCE.md](docs/COMMERCE.md)) |

## Run locally

Requirements: Node.js 20.9 or newer, npm.

```bash
npm install
cp .env.example .env.local   # optional; defaults work for local development
npm run dev                  # http://localhost:3000
```

The build needs no network access beyond the npm registry: the font is self-hosted.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then TypeScript check |
| `npm test` | Unit tests (Vitest) |
| `npm run e2e` | Playwright end-to-end and accessibility tests against the production standalone server. Run `npm run build` first. Uses the Google Chrome installed on the machine. |
| `npm run check` | Lint, typecheck, unit tests and build, in order |
| `bash deploy/test-deploy.sh` | Tests the deploy and rollback script with fake `docker` and `curl` |

## Continuous integration and deployment

- `.github/workflows/ci.yml`: lint, typecheck, unit tests and build; Playwright end-to-end and axe checks; `npm audit`; shellcheck and rollback tests for the deploy script; container build with a production-restricted smoke test, plus Compose and Caddyfile validation.
- `.github/workflows/security.yml`: secret scan, CodeQL, dependency review, weekly.
- `.github/workflows/deploy.yml` and `rollback.yml`: manual only, owner only, with environment approval. They need the GitHub and server configuration described in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Production deployment always needs the owner's explicit approval.

## Stack

Next.js 16 (App Router, Cache Components, standalone output), React 19, TypeScript, Tailwind CSS 4, Lucide icons, Vitest, Playwright with axe. Font: Archivo (variable, with a width axis), self-hosted. Runtime: Docker Compose behind Caddy.

## Where things are

```
src/
  app/                  routes: (en) at the root, [lang] for other languages, api/health
  components/           presentation: brand, layout, home, products, legal
  data/                 public content: products, studio, navigation
  features/
    mission-control/    private dashboard: types and access policy, not routed
  i18n/                 languages, route table, interface and catalog texts
  views/                page contents, one for all languages
  lib/                  security headers, contact address, site URL
  proxy.ts              real 404 for unknown addresses
e2e/                    Playwright tests
deploy/                 Compose file, Caddyfile, deploy and rollback script, env template
Dockerfile
docs/
  ARCHITECTURE.md       how the app is built and how it will grow
  DEPLOYMENT.md         hosting recommendation, server setup, deploy, rollback
  SECURITY.md           controls, limits, how to report a problem
  COMPLIANCE_MATRIX.md  requirement, implementation, evidence, owner, status
  RISK_REGISTER.md      risks and treatments
  DATA_INVENTORY.md     personal data and retention
  BACKUP_AND_RECOVERY.md
  INCIDENT_RESPONSE.md
  COMMERCE.md           what must exist before any selling
  PROJECT_STATUS.md     what was verified, with commands and results
  AGENT_HANDOFF.md      for the next person or agent
  ROADMAP.md            what comes next
```

To change what the site says about a product, edit `src/data/products.ts`. Nothing else needs to change.

## Rules for contributors (human or AI)

Read [AGENTS.md](AGENTS.md) first. In short:

- This repository contains **only** the web app. Every studio product lives in its own repository.
- Everything in `src/data` is public. Never add private repository names, local paths, ports, credentials or internal reports.
- Statuses must be honest: `current` lists what exists today, `planned` lists the rest. The tests enforce part of this.
- Never commit `.env.local`, `deploy/.env.*` or any secret.
- Do not claim certification or legal compliance. The documents say "informed by" and list what was verified.
- Do not deploy to production, spend money or change repository settings without the owner.
