# Deployment

How the site gets from this repository to a server, what to buy, and what has and has not been verified.

> **Nothing has been purchased, provisioned or deployed.** Everything below is a plan plus the files that implement it. Production deployment needs the owner's explicit approval (see [Approval](#approval)).

Prices below were read on **2026-12-07** from OVHcloud's public pages and are **list prices excluding VAT** unless stated. They change; confirm every figure in the order form before paying.

## Decision

| Question | Recommendation | Why |
|---|---|---|
| Hosting type | **VPS** with Docker Compose | The site is a Next.js server (standalone output). Shared web hosting cannot run Docker or Caddy and gives no control over the Node.js process, TLS or headers. OVHcloud's own Node.js page points to its Web PaaS product as the best plan for Node.js, which is a different, platform-specific model. |
| Size at launch | **VPS-1** (2 vCores, 4 GB RAM, 40 GB NVMe) per environment | Every public page is static and images are built in CI, so the server only runs one small container and Caddy. VPS-1 has headroom. OVHcloud advertises one-click upgrade to a larger VPS without migration, subject to availability, so growth does not force a rebuild. |
| Environments | **Two VPS**: staging and production | Same Compose file on both, so staging rehearses exactly what production runs. Staging can be cancelled when not needed. |
| Operating system | **Ubuntu LTS** (the newest LTS the order form offers) | Long support window, Docker's official packages target it. Which Ubuntu versions OVHcloud offers was not verified. |
| Region | An **EU data centre** | Matches the privacy notice. Public Cloud lists Gravelines, Strasbourg, Roubaix, Frankfurt, London and Warsaw; which of them a VPS order offers must be checked in the order form. |
| Backups | Provider **Premium automatic backup** plus **off-site copy** of the Caddy volume | The included backup keeps 24 hours inside the same provider. See [BACKUP_AND_RECOVERY.md](BACKUP_AND_RECOVERY.md). |
| Database | **None now** | The public site stores no data. PostgreSQL arrives with Mission Control (see [ARCHITECTURE.md](ARCHITECTURE.md)). |
| Email | Use the mailbox included with the domain, **not** a mail server on the VPS | Running your own mail server adds abuse and deliverability risk for no benefit here. |

### What OVHcloud lists (VPS "2027" range)

| Plan | vCores | RAM | Disk | Public bandwidth | From, per month ex. VAT |
|---|---|---|---|---|---|
| VPS-1 | 2 | 4 GB | 40 GB NVMe | 500 Mbps | €3.81 |
| VPS-2 | 4 | 8 GB | 75 GB NVMe | 1 Gbps | €7.21 |
| VPS-3 | 6 | 12 GB | 100 GB NVMe | 2 Gbps | €10.40 |
| VPS-4 | 8 | 24 GB | 200 GB NVMe | 3 Gbps | €19.96 |

The Polish page lists VPS-1 from 16.32 PLN net (20.07 PLN gross) per month. Traffic is unlimited, a dedicated IPv4 and IPv6, anti-DDoS, a KVM console and a 99.9 % SLA are listed as included.

Cautions:

- **"From" prices.** Third-party reviews of the US catalogue say OVHcloud's advertised price is the 12-month-commitment figure and the no-commitment monthly price is higher (about 18 % there). Check the configurator for the exact term and price before ordering.
- **Two ranges.** OVHcloud also sold a "VPS 2026" range (VPS-1 at €6.49 ex. VAT from April 2026, with different specifications). Several review sites still show it or mix the two. Order from the range the OVHcloud page shows you, and compare specifications, not names.
- **Options.** Standard automatic backup (daily, kept 24 hours) is included. Premium automatic backup (rolling 7 days) starts at €1.10 ex. VAT per month; snapshots start at €0.30.

### Domain

| | First year | Renewal | Notes |
|---|---|---|---|
| `.pl` | €5.99 ex. VAT (offer until 2027-02-28) | about €12.9 ex. VAT (the figure was cut off in the retrieved page; confirm) | DNSSEC supported, starter mailbox included |
| `.com` | €7.99 ex. VAT (offer until 2026-12-31) | €13.49 ex. VAT | DNSSEC supported, starter mailbox included |

Renewal is about double the first year, so budget for the renewal price. OVHcloud pages list automatic renewal as **not** included for `.pl`; check the setting after buying and keep the expiry warning e-mails (60, 30, 15, 7 and 3 days before) going to a mailbox that is read.

### Rough cost, year one (ex. VAT)

| Item | Amount |
|---|---|
| 2 × VPS-1, 12-month price | about €91 |
| Domain, first year | €6 to €8 |
| Premium backup on production only (optional) | about €13 |
| Premium backup on both (optional) | about €26 |
| **Total** | **about €97 to €125** |

Polish VAT (23 %) may apply on top, depending on how the purchase is registered. Estimate from list prices on the date above, not a quote.

## What the owner must buy or decide

Nothing here is done by an agent. In order:

1. **Domain.** Choose `.pl` or `.com` (or both with one redirecting) and the canonical host (`example.com` or `www.example.com`). Buy it with the account you will keep long-term, enable auto-renew, turn on DNSSEC.
2. **VPS.** One per environment, plan VPS-1, Ubuntu LTS, an EU location, SSH-key login (upload a public key in the order form; do not use a password).
3. **Backup option.** Premium automatic backup for production.
4. **Contact address** shown on the contact page (`NEXT_PUBLIC_CONTACT_EMAIL`) and the legal text that goes with it. See [DATA_INVENTORY.md](DATA_INVENTORY.md) for what the privacy notice must name.
5. **GitHub configuration** in the section below.

## Environments

| Environment | Where | Purpose |
|---|---|---|
| Development | your computer, `npm run dev` | day-to-day work |
| Staging | its own VPS, `deploy/compose.yaml` with `deploy/.env.staging` | rehearse deploy, TLS, headers, rollback, backups |
| Production | its own VPS, same Compose file with `deploy/.env.production` | the public site |

Env files live **only on the server**, are git-ignored, and hold no secrets (see `deploy/env.example`). `NEXT_PUBLIC_*` values are inlined at build time, so each environment gets its own image (tag ends in `-staging` or `-production`).

## First-time server setup

Run once per server, as the administrative user OVHcloud created. Replace `example.com`. These are standard Ubuntu and Docker steps; for Docker, prefer the commands on Docker's own install page if they differ from what is shown here.

```bash
# 1. Update and enable automatic security updates
sudo apt update && sudo apt full-upgrade -y
sudo apt install -y unattended-upgrades ufw
sudo dpkg-reconfigure -plow unattended-upgrades

# 2. Deploy user: no password, no sudo, key login only
sudo adduser --disabled-password --gecos "" deploy
sudo install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
# put the GitHub deploy PUBLIC key (see below) into /home/deploy/.ssh/authorized_keys (mode 600)

# 3. SSH hardening (keep your current session open while testing a second one)
sudo tee /etc/ssh/sshd_config.d/99-hardening.conf >/dev/null <<'CONF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
MaxAuthTries 3
CONF
sudo sshd -t && sudo systemctl reload ssh

# 4. Firewall: SSH, HTTP, HTTPS (HTTP/3 uses UDP 443)
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 443/udp
sudo ufw enable

# 5. Docker Engine and the Compose plugin from Docker's apt repository
#    (follow https://docs.docker.com/engine/install/ubuntu/ for the current steps)
sudo usermod -aG docker deploy      # the docker group is root-equivalent: see risk R-06

# 6. Application directory
sudo install -d -m 750 -o deploy -g deploy /opt/hauratrons
```

Then, as `deploy`, create the env file by hand from `deploy/env.example` in this repository and lock it down. It has to exist before the first deploy, because `deploy.sh` refuses to run without it:

```bash
cd /opt/hauratrons && mkdir -p deploy
$EDITOR deploy/.env.production           # SITE_ADDRESS, NEXT_PUBLIC_SITE_URL, ACME_EMAIL, ...
chmod 600 deploy/.env.production
```

Use `deploy/.env.staging` on the staging server. The deploy workflow never uploads or overwrites `.env.*` files.

**DNS:** create an `A` record (and `AAAA` if the VPS has IPv6) for the host in `SITE_ADDRESS` pointing at the VPS. Caddy requests the certificate on first start, which needs DNS to resolve and ports 80 and 443 to be reachable. Add a CAA record limiting issuance to the CA you use if you want that control.

Docker publishes ports through its own firewall rules, which bypass UFW. That is intended here: the Compose file publishes only 80 and 443 (and nothing for the app container). Do not add other `ports:` entries without reviewing them.

## GitHub configuration

Owner actions in the repository settings. The workflows cannot do these for themselves.

1. **Environments** `staging` and `production` (Settings → Environments).
   - `production`: **Required reviewers** = the owner. Deployment branches = `main` only.
   - Variables on each: `SITE_URL` (e.g. `https://example.com`), `DEPLOY_HOST`, `DEPLOY_USER` (`deploy`), `DEPLOY_PATH` (`/opt/hauratrons`), and optionally `CONTACT_EMAIL`.
   - Secrets on each: `DEPLOY_SSH_KEY` (private key) and `DEPLOY_KNOWN_HOSTS`.
2. **Deploy key.** Generate a dedicated key pair, one per environment: `ssh-keygen -t ed25519 -f deploy_key -C github-deploy -N ""`. Put the public half on the server for the `deploy` user, the private half in the `DEPLOY_SSH_KEY` secret, then delete the local copy. Never reuse your personal key.
3. **Known hosts.** Take the server's host key from a trusted path (OVHcloud console or the first login), not blindly from the network: `ssh-keyscan -t ed25519 host` and check the fingerprint it prints against `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` on the server. Store the line in `DEPLOY_KNOWN_HOSTS`. The workflows use `StrictHostKeyChecking=yes`.
4. **Container registry.** The deploy workflow pushes to `ghcr.io/<owner>/<repo>`. New packages start private. Because the image holds only public code, the simplest setup is to make the package public after the first push (Packages → settings). The alternative is a read-only token on the server, which is one more secret to protect.
5. **Branch protection** on `main`: require pull requests and the `ci` checks, no force pushes. The deploy workflow also checks that the exact commit has a green `ci` run.
6. **Code scanning.** The `security` workflow uses CodeQL's advanced setup. If "default setup" is enabled in the repository, disable it or the two will conflict.

## Deploying

Both procedures need the owner. Nothing runs automatically.

**With GitHub Actions.** Actions → `deploy` → Run workflow from `main`, choose the environment and type its name again. The `guard` job checks the actor, the branch, the confirmation and that `ci` was green for that commit. The `release` job then waits for the environment's reviewers (production), builds the image, pushes it, uploads `deploy/`, runs `deploy/deploy.sh` on the server over SSH and checks `/api/health` from outside.

**By hand on the server**, for example when GitHub is unavailable:

```bash
cd /opt/hauratrons
sh deploy/deploy.sh deploy/.env.production ghcr.io/<owner>/<repo>@sha256:<digest> <version>
```

`deploy/deploy.sh` pulls the image, starts the stack, waits until `https://SITE_ADDRESS/api/health` reports exactly that version, and **restores the previous release if it does not**. The last two releases are remembered in `.deploy-state/`.

## Rolling back

- **Automatic:** a release that does not become healthy is replaced by the previous one and the script exits non-zero, so the workflow fails visibly.
- **Manual:** Actions → `rollback` (same approvals), or on the server `sh deploy/deploy.sh deploy/.env.production --previous`.
- **Server-level:** restore the provider backup or a snapshot, then redeploy. See [BACKUP_AND_RECOVERY.md](BACKUP_AND_RECOVERY.md).

## Approval

- No purchase is made by an agent.
- Production deployment needs the owner twice: only the repository owner can start `deploy`, and the `production` environment must have the owner as required reviewer. If that reviewer rule is not configured, the second check does not exist, so configure it before the first production deploy.
- Agents do not merge to `main`, force-push or change repository settings.

## Verification status

| Claim | Status | Evidence |
|---|---|---|
| Unit tests, lint, typecheck, production build | Verified locally | Commands run in the development sandbox; see [PROJECT_STATUS.md](PROJECT_STATUS.md) |
| Standalone server serves pages, 404s, headers, health | Verified locally | `npm run e2e` against `.next/standalone/server.js` |
| Accessibility (axe, WCAG 2.2 A/AA rules) and no horizontal overflow at 412 px and 320 px | Verified locally, automated rules only | Playwright suite; automated rules do not cover everything, a manual review is still needed |
| `deploy.sh` health gate and automatic rollback | Verified locally with fake `docker` and `curl` | `deploy/test-deploy.sh` |
| Workflow syntax | Checked locally with actionlint and shellcheck | The workflows have **not run on GitHub** |
| `docker compose config` | Passes locally | |
| **Container image builds and starts with the production restrictions** | **Not verified** | Registries are unreachable from the sandbox; the `ci` workflow's `docker` job is designed to prove it |
| **Caddyfile is valid** | **Not verified** | No `caddy validate` run yet; the `docker` job does it |
| **TLS issuance and renewal, HSTS, HTTP/3** | **Not verified** | Needs a real host and DNS |
| **Staging deployment, backup restore, rollback on a real host** | **Not verified** | No server exists |

## Sources

Retrieved 2026-12-07.

- OVHcloud VPS range and options: <https://www.ovhcloud.com/en-ie/vps/>, <https://www.ovhcloud.com/en-ie/vps/compare/>, <https://www.ovhcloud.com/en-ie/vps/options/>
- OVHcloud VPS in Poland (PLN): <https://www.ovhcloud.com/pl/web-hosting/nodejs-hosting/>
- OVHcloud price change notice (earlier "VPS 2026" range): <https://blog.ovhcloud.com/en/posts/pricing-evolution-of-public-cloud-bare-metal-and-vps-at-ovhcloud/>
- OVHcloud Node.js hosting (Web PaaS): <https://www.ovhcloud.com/en/web-hosting/nodejs-hosting/>
- OVHcloud domains: <https://www.ovhcloud.com/en-ie/domains/tld/pl/>, <https://www.ovhcloud.com/en-ie/domains/tld/com/>
- OVHcloud regions: <https://www.ovhcloud.com/de/public-cloud/regions-availability/>
- Commitment-term caveat for "from" prices (third-party): <https://bestusavps.com/reviews/ovh/>
