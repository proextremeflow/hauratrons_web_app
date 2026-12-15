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

## 0.2: Production readiness (in progress)

Done in the repository, verified locally:

- [x] Self-hosted font; build needs no network beyond the package registry
- [x] English, Polish, German and Spanish, privacy notice, contact page, hreflang, sitemap alternates
- [x] Security headers, health endpoint, real 404 for unknown addresses
- [x] Playwright end-to-end tests, axe accessibility checks, overflow checks at 412 px and 320 px
- [x] Deploy script with a health gate and automatic rollback, tested with fakes
- [x] Documents: deployment, security, risk register, compliance matrix, data inventory, backup, incident response, commerce readiness

Written but **not verified** (needs GitHub or a server):

- [ ] `ci.yml`, `security.yml` run green on GitHub (tick when they have)
- [ ] Container image builds and passes the hardened smoke test (CI `docker` job)
- [ ] `caddy validate` on the Caddyfile (CI `docker` job)
- [ ] Staging server: TLS, headers, deploy, rollback, backup restore
- [ ] External uptime monitoring

Owner actions before launch (see [DEPLOYMENT.md](DEPLOYMENT.md) and [AGENT_HANDOFF.md](AGENT_HANDOFF.md)):

- [ ] Choose and buy the domain and the VPS; set DNS
- [ ] Configure GitHub environments, reviewers, secrets, branch protection
- [ ] Provide contact address, legal identity, hosting details; review the privacy notice
- [ ] Choose a log retention period
- [ ] Approve the first production deployment

Still open:

- [ ] Open Graph image generated from the mark
- [ ] Manual accessibility review (keyboard, screen reader, zoom)
- [ ] Move to the next Node.js LTS before Node.js 22 reaches end of life in 2027

## 0.3: Content (next)

- [ ] Product screenshots and short videos, once each product approves them for publication
- [ ] Devlog entries as MDX files instead of a TypeScript array
- [x] Contact page and privacy notice (the address and legal identity are pending)
- [ ] Dedicated security reporting channel (enable GitHub private vulnerability reporting)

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

## To do: three shared visual styles

Owner's decision of 2026-12-15, **not started**. The same three styles apply to every studio app on the server: this portal, Midnight Protocol, LunaGuard and AI Lab.

| Style | Meaning | Look |
|---|---|---|
| Heaven | porcelain and gold | white and gold, clouds, porcelain |
| Hell | cinema | red and black, cinematic, industrial |
| Limbo (third, added later) | concrete | grey concrete, industrial |

To settle before starting: how a visitor switches styles, which one is the default, and whether the mood slider becomes that switch. In every style, text contrast must pass the existing accessibility tests, and LunaGuard's alarm colours must stay distinct from the accent colour.
