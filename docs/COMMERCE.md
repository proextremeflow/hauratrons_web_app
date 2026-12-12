# Commerce readiness

**Commerce is not implemented and not enabled.** There is no cart, checkout, price, payment code or customer data in this repository. This document says what is ready, what must exist before any of it is built, and how it should be shaped so enabling it later is a change, not a rewrite.

## What the site already does

- Every product has one entry in `src/data/products.ts` with a stable slug, a status that must not overstate what exists, and the channels it is offered on (web app, AI laboratory, plugin). The catalogue pages and product pages are generated from it.
- Statuses are honest. A product that does not exist yet is not offered for sale.
- Pages are static, with no accounts and no cookies. That remains true until commerce is deliberately added.

## What must exist before building any of it

These are owner and legal tasks, not code. None has been done.

1. **A legal seller:** a registered entity or sole-trader registration, with name and address that the site can publish. Without it the privacy notice cannot name a controller either.
2. **Tax set-up:** VAT treatment for the products sold, including digital services to consumers in other EU countries. Take advice from an accountant.
3. **Payment provider** chosen and an account opened, with the provider's own onboarding checks passed.
4. **Consumer-law texts** reviewed by a professional: terms of sale, withdrawal and refund rules for digital goods, complaints procedure, price display rules.
5. **Privacy notice and data inventory** extended to customer, order and payment data, with retention periods.
6. **A support channel** and a person to answer it.
7. **A decision per product** on what is sold: licence, subscription, plugin, service.

## How it should be built

- **Hosted checkout.** Card data never touches this site or this server. Use the provider's hosted payment page or an embedded element that keeps card entry on the provider's side; the site only creates a session and redirects.
- **A separate trust zone.** Orders, customers and webhooks live in their own service and database, not in the static public site. The public site stays static, cookie-free and fast.
- **Server-side truth.** Prices and entitlements come from the server; the browser never decides them. Webhooks from the provider are verified by signature and are idempotent.
- **No secrets in the public repository or in `NEXT_PUBLIC_*`.** Provider keys live in the environment of the commerce service only.
- **CSP with nonces and a tight allow-list** for the provider's origin on checkout routes only (see [SECURITY.md](SECURITY.md)).
- **Feature switch off by default**, checked on the server, so a deploy cannot expose half-built checkout.
- **Tests first:** price calculation, VAT, refunds and webhook handling are money logic and need their own unit tests before any UI, using integer minor units and no floating point.
- **Cryptocurrency or trading execution systems stay out** of this repository and off this host entirely.

## Open decisions

Seller identity, tax set-up, payment provider, what is sold first, and where the commerce service runs. Record each as a decision in this document or an ADR when it is made.
