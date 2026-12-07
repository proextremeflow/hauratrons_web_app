# Backup and recovery

The site is built to be **rebuilt, not restored**: it has no database and no user data, so the important state is small. Nothing in this document has been exercised on a real server. No restore has ever been performed. Treat every target below as a proposal.

## What matters, and where it lives

| State | Source of truth | Backed up by | Loss means |
|---|---|---|---|
| Source code and documents | Git on GitHub | Every clone; GitHub | Nothing, if any clone survives |
| Built images | GitHub Container Registry, rebuildable from git | Rebuild with the `deploy` workflow | A rebuild |
| Env files (`deploy/.env.*`) | The server only | **The owner keeps a private copy** (password manager or private notes). They hold no secrets, but they are needed to rebuild quickly | Retyping a few lines |
| Caddy data volume (certificates, ACME account) | The server | Off-site copy (below) and provider backup | Certificates are re-issued automatically; repeated re-issuance can hit the CA's rate limits |
| Release state (`.deploy-state/`) | The server | Provider backup | The ability to run `--previous`; redeploy a known tag instead |
| Server configuration (SSH, firewall, users) | [DEPLOYMENT.md](DEPLOYMENT.md) | The setup commands are the backup | Re-run the setup |
| DNS records | Registrar | The owner keeps a list | Re-create the records |
| Secrets (deploy key, GitHub tokens) | GitHub environment secrets | Not backed up on purpose; regenerate | Generate a new key pair and update the secret |

## Proposed targets

| Target | Value | Basis |
|---|---|---|
| Recovery point for content | 0 (git) | Content is only in git |
| Recovery point for certificates | up to the last off-site copy, or none (re-issue) | |
| Recovery time to a working site on a **new** server | about 2 hours | Estimate from the steps in [DEPLOYMENT.md](DEPLOYMENT.md); **not measured** |
| Recovery time for a bad release | minutes | `deploy.sh` rollback, tested with fakes only |

## Provider backups

The VPS includes a daily automatic backup kept for 24 hours. A Premium option keeps 7 rolling days, with three copies in the same data centre. Snapshots are manual and are deleted when restored. All of this stays inside one provider, so it does not protect against loss of the account. Restore from the provider's control panel.

## Off-site copy of the Caddy volume

Weekly, from the server, to a location the owner controls. The volume is named after the Compose project (`hauratrons` by default):

```bash
docker run --rm \
  -v hauratrons_caddy_data:/data:ro \
  -v "$PWD":/backup \
  alpine tar czf /backup/caddy_data-$(date +%F).tgz -C /data .
```

Copy the archive off the server over SSH or to storage the owner picks. The archive contains the ACME account key and certificate private keys, so it is a **secret**: encrypt it before it leaves the server, keep it out of git, and never attach it to an issue. The destination and the encryption tool are an owner decision; none is chosen yet.

## Recovery procedures

### A. A release is bad

Automatic: `deploy.sh` restores the previous release when health fails. Manual: run the `rollback` workflow, or on the server `sh deploy/deploy.sh deploy/.env.production --previous`. Verify with `curl -fsS https://<host>/api/health`.

### B. The server is gone or untrustworthy

1. Order a new VPS (see [DEPLOYMENT.md](DEPLOYMENT.md)) and follow its setup steps. If compromise is suspected, **do not restore from backup**: rebuild from scratch and rotate secrets (see [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md)).
2. Recreate `deploy/.env.production` from the owner's private copy.
3. Update the `DEPLOY_HOST` variable and `DEPLOY_KNOWN_HOSTS` secret, point DNS at the new address.
4. Optionally restore the Caddy volume from the off-site archive (decrypted) before the first start, to keep the certificates:

   ```bash
   docker volume create hauratrons_caddy_data
   docker run --rm -v hauratrons_caddy_data:/data -v "$PWD":/backup alpine \
     tar xzf /backup/caddy_data-YYYY-MM-DD.tgz -C /data
   ```
5. Run the `deploy` workflow. Verify the site and its headers.

### C. Certificate problems

Check DNS and ports 80 and 443, then `docker compose logs caddy`. Do not delete the Caddy volume repeatedly: that triggers repeated issuance and can hit rate limits.

### D. Domain problems

Contact the registrar. Keep the registrar account protected with MFA and the domain locked.

## Testing recovery

A backup that has not been restored is a hope. Before launch, and then at least every quarter:

1. On a spare VPS, run procedure B end to end and note how long it took.
2. Restore the Caddy archive on that spare and confirm Caddy starts with the old certificates.
3. Run a manual rollback on staging.
4. Record the date, the result and the time taken in [PROJECT_STATUS.md](PROJECT_STATUS.md).

**Status of these drills: never performed.**
