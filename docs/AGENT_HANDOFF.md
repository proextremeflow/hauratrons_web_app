# Agent and contributor handoff

For the next person or agent picking this up. Read [AGENTS.md](../AGENTS.md) first for the rules; this file says where things stand and what to watch for. [PROJECT_STATUS.md](PROJECT_STATUS.md) has the verification results.

## State

- Work lives on branch `feature/production-readiness`. It has **not been merged**; the owner opens and merges pull requests.
- The branch already contains the commit from the earlier `ci/github-actions` branch, so merging this branch makes that one redundant.
- Nothing has been bought, deployed or published. No workflow has run on GitHub.
- The code state that was verified is commit `188ee46`. Later commits on the branch change documentation only.

## Run it

```sh
npm ci
npm run lint && npm run typecheck && npm test
npm run build
npm run e2e            # needs the build above; starts its own server
bash deploy/test-deploy.sh
```

- Node.js 22 (see `Dockerfile`, `NODE_VERSION`). Playwright uses the system Google Chrome (`channel: "chrome"`), so no browser download is needed; install Chrome first.
- End-to-end tests start `.next/standalone/server.js` on their own port and refuse to reuse a running server.

## Things that went wrong once, so you can skip them

- **A stale server on the test port gives meaningless results.** An old `next-server` process kept the port and the new one failed to start with `EADDRINUSE`. Find it with `ps -eo pid,args | grep "[n]ext-server"` and kill it by PID. `pkill -f` and `pgrep -f` match their own shell or the renamed process and miss it.
- **Streaming pages always answer 200.** A page that starts streaming cannot turn into a 404. Unknown product slugs are handled in `src/proxy.ts` before rendering; keep that in mind for any new dynamic route.
- **Re-running `npm install` can strip `libc` fields from `package-lock.json`.** Check the lockfile diff: it should be additions only. Use `npm ci` when you only need to install.
- **Google Fonts is not used.** The build cannot rely on fetching fonts; Archivo is self-hosted.
- **Some environments cannot reach container registries** and cannot pull base images. The image build is therefore checked by the CI `docker` job. Do not fake a result.
- **A permission denial is an answer.** If the environment declines to run a downloaded binary or to fetch a page, do not look for another route to the same thing. Record it as unverified and let CI or the owner cover it.

## What is not verified

The full list, with what would verify each item, is in [PROJECT_STATUS.md](PROJECT_STATUS.md#not-verified). In short: GitHub workflows, the container image, the Caddyfile, TLS, a staging deploy, rollback and restore on a real host, other browsers, and a manual accessibility review.

## Owner decisions

Needed before the site can go public. Nothing here has been decided for the owner.

1. **Contact address** shown on the contact and privacy pages (`NEXT_PUBLIC_CONTACT_EMAIL`). No address has been invented.
2. **Legal identity and postal address** for the privacy notice and imprint, and who is the data controller.
3. **Hosting provider, plan and location.** See [DEPLOYMENT.md](DEPLOYMENT.md#what-the-owner-must-buy-or-decide). The agent did not buy anything.
4. **Domain**, and the canonical host (apex or `www`).
5. **Log retention period** for the reverse-proxy logs, then update [DATA_INVENTORY.md](DATA_INVENTORY.md).
6. **HSTS scope.** The Caddyfile sends `max-age` only. Adding `includeSubDomains` or preload is a one-way decision; do it only when every subdomain is HTTPS.
7. **GitHub settings** (only the owner can set these): environments `staging` and `production` with required reviewers, their secrets and variables, branch protection on `main`, package visibility for the container registry.
8. **Enable GitHub private vulnerability reporting and secret scanning**, so `SECURITY.md` has a real reporting channel.
9. **Merge order**: this branch contains the earlier CI commit; merge this one and close the other.
10. **Are the risk register and compliance matrix public?** They are in this repository. They describe weaknesses honestly, which some owners prefer to keep in a private place.
11. **Backup destination and encryption** for off-host copies, and who holds the key. See [BACKUP_AND_RECOVERY.md](BACKUP_AND_RECOVERY.md).
12. **External uptime monitoring** provider.
13. **Node.js 22 end of life in 2027**: schedule the move to the next LTS.
14. **Caddyfile validation**: accept validation in CI only, or run `caddy validate` yourself on a machine you trust.
15. **Browser coverage**: end-to-end tests run on Chrome only. Decide whether Firefox and WebKit are needed.
16. **First production deployment**: explicit approval, per [DEPLOYMENT.md](DEPLOYMENT.md#approval).

## Rules that bite

- No merge to `main`, no force-push, no purchase, no production deploy without the owner.
- No Mission Control route or login until real authentication exists (`/mission-control` must stay a 404; a test checks it).
- Public repository: no secrets, no local paths, no internal ports or hostnames, no private repository names, no internal audit results.
- Cryptocurrency execution systems stay off this site and off its network.
- Do not claim ISO certification or legal compliance. The documents say "informed by".
- Record real results only: command, output, date. If you could not run it, say so.
