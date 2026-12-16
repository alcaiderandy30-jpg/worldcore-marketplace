# Worldcore Trusted Marketplace — MVP starter

Futuristic dark navy + cyan marketplace starter built with Next.js, Neon Managed Better Auth, and Neon Postgres.

## Connected Neon environment

- Project: `bitter-fog-94110053`
- Development branch: `br-muddy-band-avvnhi6w` (`worldcore-development`)
- Managed Better Auth is already enabled on this branch.
- Marketplace schema and starter categories have been created on this development branch only.
- Production branch has not been modified by this build.

## 1. Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
```

Fill `.env.local`:
- `DATABASE_URL`: copy the **pooled** connection string for the `worldcore-development` branch from Neon Console > Connect.
- `NEON_AUTH_BASE_URL`: already filled with the development branch Auth URL in `.env.example`.
- `NEON_AUTH_COOKIE_SECRET`: generate with `openssl rand -base64 32`.

Then:

```bash
npm run dev
```

Open http://localhost:3000.

## 2. Included in this first implementation

- Futuristic responsive marketplace homepage.
- Managed Better Auth sign-in/sign-up UI.
- Server-side authenticated product listing creation.
- Product search and category browsing.
- Product detail pages and order requests (no payment captured).
- Email-allowlisted moderation console at `/admin/moderation`.
- Seller dashboard with listing review status.
- Neon Postgres tables for seller profiles, categories, products, images metadata, favorites, orders, order items, payment records, shipments, reviews, user reports, risk flags, and audit events.
- Starter product categories.

## 3. Important MVP limitations

- New product listings are created as `pending` moderation and are not shown publicly until approved. A simple allowlisted moderation console is included.
- Product image storage/upload is not yet wired.
- Order requests are implemented, but checkout, payment provider integration, refunds, shipping APIs and escrow are not implemented.
- AI fraud detection is not implemented yet; only database structures for risk flags are present.
- No platform can guarantee zero scams. Risk flags must be reviewed by people, and users need appeal/dispute paths.
- Worldcore must not hold customer funds or claim to provide escrow without legal review and the required regulatory authorization. Use appropriately licensed payment providers.
- Before production, implement rate limits, CSRF/origin checks as appropriate, abuse prevention, email verification, audit review, privacy notices, data retention, security tests, backups and a formal admin/moderation workflow.

## 4. Database safety

All marketplace tables were created on the dedicated development branch. Do not point this app at the production branch until you have reviewed and tested migrations, access controls, backup and release procedures.

## 5. Deployment

Deploy to Vercel or another Next.js host. Add the three environment variables in the deployment dashboard. Add the production app origin to Neon Auth trusted origins before production sign-in. Do not commit `.env.local` or share database credentials.

## 6. Next implementation stages

1. Moderator console and listing approval.
2. Product photo upload using private object storage and signed URLs.
3. Favorites, product detail pages and seller storefronts.
4. Checkout and payment provider sandbox.
5. Order lifecycle, shipping integrations and disputes.
6. Risk rules, human review queue and later model-assisted scoring.
