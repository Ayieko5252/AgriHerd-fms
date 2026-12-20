# Releasing AgriHerd safely: staging and production

Plain-English guide. "Production" is the live app real farms use. "Staging" is a
private copy where you try changes first, with its own database.

## What production is today
- **Host:** Railway, with three services: `api` (NestJS, `apps/api`), `web` (Next.js,
  `apps/web`) and `postgres`. `railway.json` at the repo root describes them, but
  Railway may only use the settings in its dashboard; check each service's Settings.
- **Branch:** `master`. If the GitHub repo is connected in Railway, every push to
  `master` deploys.
- **URL:** not written in this repo. It is shown on each service in Railway
  (Settings > Networking > Public domain).
- **Database:** the Railway `postgres` service. Migrations live in
  `apps/api/prisma/migrations` and are **not** run on deploy today; they are applied by
  hand with `pnpm --filter @agriherd/api prisma:deploy`.

## What staging will be
- A `develop` branch, deployed by a Railway **`staging` environment** that has its own
  copy of `api`, `web` and its **own Postgres**, so testing never touches real farm data.

## Before merging this change (read this first)
1. **Animals API now needs sign-in.** It moved from `/api/api/animals` to
   `/api/animals` and only returns the signed-in organization's animals. Nothing in the
   web app calls the API route today (the animals page calls `/api/animals` on the web
   address itself, without a token), so nothing that works today stops working.
2. **Demo auto sign-in.** The web app used a demo password written in this public repo.
   It now reads `NEXT_PUBLIC_DEMO_EMAIL` and `NEXT_PUBLIC_DEMO_PASSWORD` at build time.
   Leave both **unset on production**: the workspace then shows "Demo sign-in is not
   configured" instead of signing every visitor in as the demo owner. Set them only on
   staging or locally, and only for a throwaway demo account (they are visible in the
   browser).
3. **Check the production database for `owner@demo.farm`.** If it exists, its password
   was public. Delete the account or change its password now.
4. **Seed is blocked on production.** It refuses when `NODE_ENV=production` and needs
   `SEED_OWNER_PASSWORD` (12+ characters) everywhere. Set `NODE_ENV=production` on the
   production `api` service (Variables tab) so the block applies there too.
5. **CORS:** add `CORS_ORIGINS` on the `api` service with the web service's public URL
   (e.g. `https://<web-domain>`), or the browser app cannot call the API. Unset keeps
   today's behaviour (localhost only).
6. Make sure `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` on production are long random
   values (`openssl rand -hex 32`), not the placeholders from `.env.example`.

## One-time setup (owner, in dashboards)
1. **GitHub:** create branch `develop` from `master`. Settings > Branches > Add rule for
   `master` (and `develop`): "Require a pull request before merging" and "Require status
   checks to pass" (pick the `checks` jobs). Dependabot needs `develop` to exist.
2. **Railway staging environment:** open the project > environment menu (top left) >
   "New Environment" > name it `staging` and choose to duplicate `production`. This
   copies the services. Make sure staging's Postgres is a **new, empty database**, not a
   reference to production's.
3. **Branches:** in `staging`, open `api` and `web` > Settings > Source > Branch:
   `develop`. In `production` they stay on `master`.
4. **Variables per environment** (each service > Variables):

   | Service | Variable | production | staging |
   |---|---|---|---|
   | api | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (its own) | `${{Postgres.DATABASE_URL}}` (its own) |
   | api | `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | random, 32+ chars | different random values |
   | api | `NODE_ENV` | `production` | `production` |
   | api | `CORS_ORIGINS` | production web URL | staging web URL |
   | web | `NEXT_PUBLIC_API_URL` | production API URL (no trailing `/api`) | staging API URL |
   | web | `NEXT_PUBLIC_DEMO_EMAIL` / `_PASSWORD` | (not set) | optional, demo account only |

   The reference `${{Postgres.DATABASE_URL}}` uses the Postgres service's name in that
   environment; confirm it in Railway's "Add reference" picker. The web client adds
   `/api` itself, so `NEXT_PUBLIC_API_URL` should end at the domain (the root
   `railway.json` appends `/api`, which would give `/api/api/...`).
5. **Run migrations on deploy** (recommended): `api` > Settings > Deploy > "Pre-deploy
   command": `pnpm --filter @agriherd/api prisma:deploy`. A failed migration then stops
   that deploy. Do staging first. Or use per-service config as code (check the field
   names in Railway's config-as-code docs before using):

   ```json
   {
     "$schema": "https://railway.com/railway.schema.json",
     "build": { "builder": "NIXPACKS",
                "buildCommand": "cd ../.. && pnpm install --frozen-lockfile && pnpm db:generate && pnpm build" },
     "deploy": { "startCommand": "node dist/src/main.js",
                 "preDeployCommand": ["pnpm --filter @agriherd/api prisma:deploy"],
                 "healthcheckPath": "/api/health",
                 "restartPolicyType": "ON_FAILURE" }
   }
   ```
   saved as `apps/api/railway.json` and set as the service's config file path.
6. **PR environments:** if you turn them on (project Settings > Environments), check that
   they get their own database and never production's variables.
7. **Backups:** production Postgres > Backups: turn on scheduled backups if your plan has
   them.
8. **Seed staging only:** from your laptop, with staging's public database URL:
   `DATABASE_URL=<staging url> ALLOW_SEED=true SEED_OWNER_PASSWORD=<new password> pnpm db:seed`.

## Everyday flow
1. Branch from `develop` (e.g. `feature/milk-records`) and build there.
2. Open a pull request into `develop`. The `checks` workflow runs typecheck, build,
   audit and a secret scan.
3. Merge into `develop`; Railway deploys staging. Test on the staging web URL: sign in,
   register an animal, check another organization cannot see it.
4. When staging is good, open a pull request `develop` > `master`, review, merge.
   Railway deploys production.

## Back up before every release that changes the database
- Railway: production Postgres > Backups > create a backup (if your plan offers it).
- Your own copy (needs Postgres tools): `pg_dump "<production DATABASE_PUBLIC_URL>" -Fc
  -f agriherd-YYYY-MM-DD.dump`. Keep it private; it holds users and farm data.

## Rolling back
- **Code:** Railway > service > Deployments > pick the last good deployment > menu >
  "Redeploy" (or "Rollback"). Then revert the bad merge on GitHub so `master` matches.
- **Data:** restore the backup from Railway's Backups tab, or
  `pg_restore --clean -d "<url>" agriherd-YYYY-MM-DD.dump`. This loses anything written
  after the backup.
- **Migrations:** Prisma has no automatic "down". Undo with a new migration, or restore
  the backup taken before the release.
