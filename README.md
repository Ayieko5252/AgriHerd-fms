# AgriHerd

AI-powered, multi-tenant, IoT-ready **Farm Management System** for every kind of livestock and
aquaculture operation — from a single smallholder to multinational agribusiness, cooperatives,
research institutes, NGOs, and governments.

> Status: **Phase 0 — Foundation**, checkpoint **0a (foundation skeleton)** complete.
> See [docs/roadmap.md](docs/roadmap.md) for the phase plan and what's next.

## Monorepo layout

```
agriherd/
├─ apps/
│  ├─ web/          Next.js (App Router) — marketing site + authenticated app shell   [0b]
│  ├─ api/          NestJS REST + GraphQL gateway; Prisma schema + migrations         [0a ✓ schema]
│  ├─ mobile/       React Native (Expo), offline-first                                [0d]
│  └─ ai-service/   Python + FastAPI ML / forecasting service                         [Phase 9]
├─ packages/
│  ├─ design-tokens/  Colors, type, radius, shadow — CSS vars + Tailwind preset       [0a ✓]
│  ├─ types/          Shared TS: RBAC, tenancy, data-driven species                   [0a ✓]
│  ├─ ui/             shadcn-style component library themed with the tokens           [0b]
│  └─ config/         Shared eslint/prettier/tsconfig                                  [0b]
├─ infra/           docker-compose (Postgres+PostGIS+Timescale, Redis, MinIO)         [0a ✓]
└─ docs/            architecture, ERD, roadmap
```

## Prerequisites

- **Node ≥ 20** and **pnpm ≥ 9** (`npm i -g pnpm`).
- **Docker Desktop** — for the local Postgres/Redis/MinIO stack. Optional if you point
  `DATABASE_URL` at an existing Postgres.

## Quick start

```bash
# 1. install
pnpm install

# 2. bring up backing services (needs Docker Desktop running)
pnpm docker:up

# 3. configure env
cp .env.example .env
# apps/api also reads apps/api/.env (DATABASE_URL)

# 4. apply migrations + seed the demo tenant (choose your own demo password, 12+ chars)
pnpm --filter @agriherd/api prisma:deploy
SEED_OWNER_PASSWORD='<choose-a-password>' pnpm db:seed
```

The seed creates: tenant `demo-farm`, farm `MAIN`, the six system roles, an OWNER user
(`owner@demo.farm`, or `SEED_OWNER_EMAIL`) with the password from `SEED_OWNER_PASSWORD`,
and two contrasting species profiles (dairy cattle, layer poultry) to exercise the
data-driven species system. The seed refuses to run when `NODE_ENV=production`, and
refuses a non-local `DATABASE_URL` unless `ALLOW_SEED=true` (staging only). Never seed
production. To have the web app sign in to the demo account automatically, set
`NEXT_PUBLIC_DEMO_EMAIL` and `NEXT_PUBLIC_DEMO_PASSWORD` (local/staging only: they end
up in the browser bundle). See `docs/RELEASE.md`.

## Design system

All color/type/spacing tokens live in [`packages/design-tokens`](packages/design-tokens) and are
the **single source of truth** — never hard-code hex elsewhere. Consume via:

- `@agriherd/design-tokens` — typed token objects (charts, reports, mobile).
- `@agriherd/design-tokens/css` — CSS custom properties (light + dark).
- `@agriherd/design-tokens/tailwind` — Tailwind preset.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Run all app dev servers (turbo) |
| `pnpm typecheck` | Type-check every package |
| `pnpm test` | Run all tests |
| `pnpm db:migrate` | Prisma migrate (dev) |
| `pnpm db:seed` | Seed demo data |
| `pnpm docker:up` / `docker:down` | Local infra stack |
