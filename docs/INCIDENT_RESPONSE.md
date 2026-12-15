# Incident response

A short plan for a one-person studio. It has **never been exercised**. Contact details are deliberately not stored here: they belong to the owner, not to a public repository.

## Principles

1. **Contain first, investigate second.** Stop the harm, then work out the cause.
2. **Preserve evidence.** Copy logs before restarting or wiping anything.
3. **Rotate before you rebuild.** Assume any secret the affected system could read is exposed.
4. **Record what you do**, with times, in a private note. Put the lessons learned (not secrets) into this repository afterwards.
5. **Do not make claims you cannot support**, in public or to anyone affected.

## Severity

| Level | Examples | Response |
|---|---|---|
| High | Host or account compromised, defacement, leaked deploy key, personal data exposed | Start now. Contain within the hour |
| Medium | Site down, certificate failed, bad release that rollback did not fix, vulnerability in a dependency with an exploit | Same day |
| Low | Warning from a scanner, failed non-production deploy, dependency advisory without an exploit path | Next working session |

## Steps

1. **Detect and confirm.** Alerts, a report, a failed health check, a workflow failure. Confirm it is real and note the time.
2. **Classify** with the table above.
3. **Contain.**
   - Bad release: run the `rollback` workflow, or `sh deploy/deploy.sh deploy/.env.production --previous` on the server.
   - Suspected host compromise: take the site offline (stop the stack, or remove the DNS record), snapshot the VPS for evidence, and plan a rebuild. Do not log in with agent forwarding or reuse keys from the affected machine.
   - Leaked secret: revoke it at its source immediately (see the playbooks).
4. **Eradicate.** Remove the cause: patch, rotate, rebuild from scratch rather than clean in place.
5. **Recover.** Redeploy from a known commit, verify health, headers and the content of the pages, and watch the logs.
6. **Notify** where required (below).
7. **Review.** Within a week write what happened, why, what worked, and the changes made. Update [RISK_REGISTER.md](RISK_REGISTER.md) and this plan.

## Playbooks

### A leaked secret (deploy key, token, anything in git)

1. Revoke or rotate it at the provider first. For the deploy key: remove its public half from the server's `authorized_keys`, generate a new pair, update the GitHub environment secret.
2. Search the history and workflow logs for where it appeared and for use of it. Review the server's `auth.log` for logins with that key.
3. If it was committed, rewriting history is the owner's decision (it needs a force push, which agents never do). Rotation is what protects you; history cleanup is cosmetic once the secret is dead.
4. Check that the secret scanning job is enabled and that the pattern would have caught it.

### Suspected compromise of the server

1. Contain as above and snapshot for evidence.
2. Review `auth.log`, Docker logs and Caddy access logs for the period before the first sign of trouble.
3. Rebuild on a new VPS following [DEPLOYMENT.md](DEPLOYMENT.md). Do **not** restore the old server's backup into the new one without understanding what the intruder changed.
4. Rotate the deploy key and `DEPLOY_KNOWN_HOSTS`. Change the registrar and GitHub passwords and check that MFA is on.
5. Decide whether personal data was exposed (see Notification).

### Defaced or wrong content on the site

The pages come from git. Compare the deployed commit (`/api/health` version) with `main`. If they differ, treat it as a compromise. If they match, the content in git is wrong: fix it through a normal pull request and redeploy.

### Certificate expired or failing

See procedure C in [BACKUP_AND_RECOVERY.md](BACKUP_AND_RECOVERY.md).

### Denial of service

The provider includes anti-DDoS protection. If the site is still unreachable, check the provider's status page and your own firewall rules, and avoid changes made in a hurry.

### Domain hijack or lapse

Contact the registrar at once, with proof of ownership. After recovery, check every DNS record and rotate registrar credentials.

## Notification

The site holds almost no personal data (see [DATA_INVENTORY.md](DATA_INVENTORY.md)), but access logs contain IP addresses.

- If a **personal data breach** is likely to put people at risk, the GDPR requires notifying the supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware. In Poland that is the President of the Personal Data Protection Office (UODO). If the risk to people is high they must be told too. Whether an event is such a breach is a legal judgement for the owner, who may want advice.
- Tell the hosting provider if its infrastructure may be involved.
- Tell users of any future products only through channels that product defines.

## After an incident

Record the date, what happened and what changed in [PROJECT_STATUS.md](PROJECT_STATUS.md), and update the risk register.
