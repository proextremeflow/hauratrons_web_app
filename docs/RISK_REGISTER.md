# Risk register

Method inspired by ISO/IEC 27005 (identify, evaluate, treat, accept or monitor). It is a working list for a one-person studio, not an assessment made under that standard.

**Public by design.** This register lives in a public repository. It describes this project's own design and open work, and contains no credentials, server addresses or details of other systems. Whether known weaknesses should be published or kept in a private register is an owner decision (see [AGENT_HANDOFF.md](AGENT_HANDOFF.md)).

Scale: likelihood and impact are **Low**, **Medium** or **High**, judged by the author on 2026-12-07 and open to the owner's correction. "Treatment" says what exists; "Status" says whether it has been verified. All risks are owned by the owner unless noted.

| ID | Risk | Likelihood | Impact | Treatment | Status |
|---|---|---|---|---|---|
| R-01 | Production deployed without the owner's approval, because the `production` environment has no required reviewer configured. | Medium | High | `deploy` workflow: manual trigger only, `guard` job allows only the repository owner, from `main`, with a typed confirmation and a green `ci` run. Environment reviewers must be added by the owner. | Open: owner setting not done |
| R-02 | CSP allows `'unsafe-inline'` for scripts and styles, so it does not stop an injected inline script. | Low (no user content) | Medium | Everything else in the policy is locked to `'self'`; the site has no inputs. Nonce-based CSP required for any dynamic or authenticated route. | Accepted for the static site |
| R-03 | Loss or compromise of the only server; provider backup is 24 hours (or 7 days with the option) and lives in the same provider. | Medium | Medium | Site is rebuilt from git and the registry; Premium backup; off-site copy of the Caddy volume; documented rebuild. | Open: never restored, no off-site copy yet |
| R-04 | Deploy SSH key leaks from GitHub secrets or a workflow run. | Low | High | Dedicated key per environment, non-sudo `deploy` user, environment-scoped secrets, key deleted after each job, pinned host key. Rotate on any doubt. | Not verified |
| R-05 | Supply chain: malicious or vulnerable npm package, GitHub Action or base image. | Medium | High | Lockfile with `npm ci`, `npm audit` in CI, dependency review, Dependabot for npm, Actions and Docker. Actions are pinned to major versions, images to a tag, not to hashes. | Partly mitigated; pin to hashes later |
| R-06 | The `deploy` user is in the `docker` group, which is equivalent to root on the host. | Low | High | Key-only login, no password, no sudo, dedicated key. Rootless Docker or a deploy agent is a later option. | Accepted |
| R-07 | TLS certificate fails to issue or renew (DNS wrong, port 80 blocked, Caddy volume lost, CA rate limit). | Medium | Medium | Caddy automatic renewal; certificate state in a named volume; ACME contact address required; backup of the volume. | Not verified |
| R-08 | Domain expires or is hijacked. | Low | High | Auto-renew, registrar lock, DNSSEC, expiry warnings to a read mailbox, strong account protection with MFA. | Open: owner actions |
| R-09 | Privacy notice is incomplete or wrong (controller identity, hosting provider and location, retention, legal basis). Legal risk if the site goes public in that state. | High until fixed | Medium | The notice says openly which items are pending. Drafted by an agent, **not legal advice**; owner to complete and have it reviewed. | Open |
| R-10 | Server logs contain visitors' IP addresses and have no defined retention period. | High | Low | Docker log rotation by size (10 MB × 5). A time-based retention period must be chosen and stated in the notice. | Open: owner decision |
| R-11 | Node.js 22 LTS reaches end of life in spring 2027. | High (certain) | Medium | Move the Dockerfile and CI to the then-current LTS before that date and re-run the suite. Check the Node.js release schedule. | Open |
| R-12 | Parts of the delivery pipeline have never run: container build, Caddyfile validation, GitHub workflows, TLS, restore, rollback on a host. | High | Medium | Each is listed in [DEPLOYMENT.md](DEPLOYMENT.md) with its verification status. Production is not to be announced until the staging rehearsal passes. | Open |
| R-13 | Public repository exposes something that should be private (paths, internal ports, private repository names, credentials, personal finance data). | Low | High | Rules in [AGENTS.md](../AGENTS.md); `.gitignore` and `.dockerignore`; tests on public content; secret scan in CI. | Partly verified |
| R-14 | Health endpoint discloses the release identifier. | High | Low | It is a short commit hash or tag and aids operations and monitoring. Accepted. | Accepted |
| R-15 | Someone adds a Mission Control route or login before real authentication exists. | Low | High | Deny-by-default access policy with tests; rule in `AGENTS.md`; `robots.txt`; e2e test that `/mission-control` is 404. | Verified locally |
| R-16 | Provider prices, specifications or terms change between this document and purchase. | High | Low | Prices carry a retrieval date; the order form is the authority. | Accepted |
| R-17 | Single maintainer: absence or loss of access stops operations and incident response. | Medium | Medium | Runbooks in `docs/`; infrastructure is reproducible from the repository; recovery codes and account access are the owner's to arrange. | Open |
| R-18 | Commerce is switched on before legal, tax and payment work is done. | Low | High | Not implemented. [COMMERCE.md](COMMERCE.md) lists what must exist first. | Mitigated by absence |
| R-19 | Automated accessibility checks pass but real users still meet barriers. | Medium | Medium | axe on all pages, overflow checks at 320 px. Manual review with a screen reader and keyboard is still needed. | Open |
| R-20 | No external monitoring: an outage is noticed late. | Medium | Low | Health endpoint and container health check exist. An external uptime check is an owner choice. | Open |
| R-21 | A translation says more than the English text, or a legal text reads wrongly: the Polish, German and Spanish texts were not reviewed by native speakers or a lawyer. | Medium | Medium | Facts (status, stage, dates) are shared, not translated; tests compare structure in all languages; native review before relying on the legal pages. | Open: owner review |

## Review

Re-read this register before the first production deployment, after any incident, and when Mission Control or commerce work starts. New risks get the next free ID; closed risks stay in the table with their final status.
