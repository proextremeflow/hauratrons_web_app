# Roadmap: Hauratrons Web App

Status legend: **done**, **next**, **later**.

## 0.1: Public portal (done)

- [x] Next.js app with TypeScript and Tailwind
- [x] Design system: palette, type scale, mark
- [x] Home page: hero, philosophy, product map, fields of work, other products, principles
- [x] Product catalog and a page for every product, generated from one data file
- [x] Section pages: Web apps, AI laboratory, Plugins, Media, Documentation, Devlog, Roadmap, About, Security
- [x] Metadata, sitemap, robots, icon
- [x] Mission Control domain model and deny-by-default access policy
- [x] Unit tests for content integrity, public-data safety and access policy

## 0.2: Production (next)

- [ ] GitHub Actions: lint, typecheck, test, build on every pull request (workflow written, tick this once it has run green on GitHub)
- [ ] Dockerfile (Next.js standalone output) and Compose file
- [ ] Deploy to the VPS behind TLS; set `NEXT_PUBLIC_SITE_URL`
- [ ] Open Graph image generated from the mark
- [ ] Lighthouse and axe checks in CI

## 0.3: Content (next)

- [ ] Product screenshots and short videos, once each product approves them for publication
- [ ] Devlog entries as MDX files instead of a TypeScript array
- [ ] Contact and security reporting channel

## 0.4: Mission Control foundations (later)

- [ ] GitHub OAuth for the owner, allowlist, signed sessions
- [ ] Private route group guarded by the access policy
- [ ] GitHub App integration (read-only): repositories, checks, releases
- [ ] First dashboard: repository health and open pull requests

## 0.5 and beyond (later)

- [ ] PostgreSQL for tasks, sprints and agent reports
- [ ] Agent report ingestion from pull requests
- [ ] Local project status reported from studio machines over a private channel
- [ ] Release and dependency overview across products
