# Data inventory

What personal data the project handles, where it is, why, for how long and who else sees it. Written from how the site is built; it is **not legal advice**. The legal bases and retention periods below are proposals for the owner to confirm, ideally with a professional, before launch. Controller identity and processor terms are the owner's to supply.

Summary: the public website **does not collect personal data on purpose**. The only personal data it handles is what a web server and its host necessarily process.

## Handled today

| Data | Where | Purpose | Proposed legal basis | Retention | Who else has it |
|---|---|---|---|---|---|
| Visitor IP address, time, requested address, status, browser and OS string | Caddy access log on the server (container log, rotated by size, 10 MB × 5 files) | Operate and protect the site: faults, abuse | Legitimate interest, GDPR Art. 6(1)(f) (as stated in the privacy notice) | **Not yet defined.** Size-based rotation only. Owner to choose a period, for example 30 days, and state it in the notice | Hosting provider (as processor); nobody else |
| Same request data in the application container's output | Container log, same rotation | Fault finding | As above | As above | As above |
| Administrator IP addresses and sign-in events | Server SSH and system logs | Security of the server | Legitimate interest | Operating-system log rotation | Hosting provider |
| Contact e-mail address of the studio | Public page (when the owner sets `NEXT_PUBLIC_CONTACT_EMAIL`) | Let people write to the studio | Not personal data of visitors | Until changed | Everyone (public) |
| Messages people send to that address | The studio's mailbox | Reply to the sender | Legitimate interest or consent, depending on content | **Not yet defined** | Mailbox provider |
| Domain registration details (owner's name, address, e-mail, phone) | Registrar | Required to register the domain | Contract / legal obligation of the registrar | While the domain is registered | Registrar, and the public WHOIS unless redacted. Ask the registrar to redact |
| Developer identity: commit author name and e-mail, GitHub account | Public git history on GitHub | Source control | Legitimate interest | Permanent in git history | Everyone (public repository) |

## Deliberately not collected

No accounts, no forms, no cookies, no analytics, no advertising or tracking scripts, no fonts or scripts from other sites, no newsletter, no comments. Tests check the same-origin and no-cookie claims on seven pages (`e2e/site.spec.ts`).

The portal keeps one value in the browser's local storage, `hauratrons.style` (`cinema`, `heaven` or `limbo`, the chosen look), only after the visitor picks a look. The privacy notice says so in all four languages. It never leaves the browser and identifies nobody.

## Recipients and transfers

- **Hosting provider:** processes server data on behalf of the studio. The processing terms and the data centre's country are to be confirmed when the provider and location are chosen, then named in the privacy notice. The provider's own statements about GDPR or extraterritorial law have not been assessed here.
- **GitHub:** hosts the code and the deployment workflows; it does not receive visitor data.
- **Certificate authority:** receives the domain name and the ACME contact e-mail when Caddy requests a certificate.
- **Container registry (GHCR):** holds the built image, which contains only public code.

## Visitors' rights

The privacy notice lists access, correction, erasure, restriction, objection and the right to complain to the President of the Personal Data Protection Office (UODO). Because logs are not indexed by person, a request would be answered by searching the retained logs for the requester's IP address. Procedure and breach handling: [INCIDENT_RESPONSE.md](INCIDENT_RESPONSE.md).

## Open items for the owner

1. Name the controller (legal entity or individual, postal address) in the notice.
2. Choose the hosting provider and location and name them.
3. Choose and publish a log retention period, then make the server enforce it (rotation by age, not only by size).
4. Check the processing terms with the provider.
5. Decide how messages to the contact address are kept and deleted.
6. Have the notice reviewed before launch.

## Future data (not implemented)

- **Mission Control:** GitHub identities of administrators, session data, audit log. To be added to this inventory before any login exists.
- **Commerce:** customer, order, tax and payment data. See [COMMERCE.md](COMMERCE.md). None of it may be stored before the legal and payment work is done.
- **Personal finance data** belongs to other products and **must never** pass through this site or Mission Control.
