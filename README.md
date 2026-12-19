# Rawasy Perfumes · رواسي للعطور

A full-stack fragrance storefront built with Next.js App Router, TypeScript, Tailwind CSS and PostgreSQL. Prices are shown in Libyan dinars (LYD); checkout supports payment on delivery.

## Requirements

- Node.js 20+
- PostgreSQL 14+ (Supabase PostgreSQL works)
- Set `DATABASE_URL` to your PostgreSQL connection string. For Supabase, use the pooler or direct connection string and ensure SSL is enabled by your provider.

## Local development

```bash
cp .env.example .env.local
# Set DATABASE_URL and optionally ADMIN_EMAIL / ADMIN_PASSWORD
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Then open http://localhost:3000. `npm run build` verifies the production build.

## Default admin account

The seed creates `admin@rawasy.ly` with password `ChangeMe123!` unless `ADMIN_EMAIL` / `ADMIN_PASSWORD` are supplied. **Change these credentials before deploying** and provide strong values through deployment environment variables. The seed safely promotes an existing matching account to admin; it does not overwrite that account's password.

## Database

- `migrations/001_init.sql` defines users, products, orders, order_items and sessions, with constraints and indexes.
- `npm run db:migrate` applies the schema.
- `npm run db:seed` creates the admin and initial featured fragrances; repeat runs are safe.

Configure `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` and a strong `SESSION_SECRET` in production. Never commit `.env` files. Sessions use random opaque tokens, SHA-256 hashes in PostgreSQL, secure HTTP-only cookies and a 14-day expiry. Passwords use bcrypt. Admin pages verify the session and role server-side, and admin APIs check roles on every request; middleware provides an early cookie-presence gate.

## Deploy to Netlify

`netlify.toml` enables `@netlify/plugin-nextjs`. Set the environment variables above in Netlify, run the migration against the production database, and seed once. The PostgreSQL driver is kept server-side.
