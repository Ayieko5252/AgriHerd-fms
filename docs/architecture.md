# AgriHerd — Architecture

## 1. Goals & constraints

- **Multi-tenant by default.** Every domain row carries `tenantId`; most carry `farmId`.
  Isolation is enforced in two layers: (a) application-level tenant scoping in every query via a
  request-scoped tenant context, and (b) Postgres **row-level security (RLS)** policies keyed on a
  `app.current_tenant` session GUC (added in checkpoint 0c alongside the auth module).
- **Data-driven species.** New species/product types are added as `SpeciesProfile` metadata, never
  by editing core code. Animals carry a JSON `attributes` bag validated against the profile's
  `attributeSchema`. Poultry, dairy, fish, bees, crickets all run on one core.
- **Strong typing, tests, RBAC, audit everywhere.** TypeScript end to end; DTO validation; RBAC
  guard + tenant scope on every endpoint; append-only `AuditLog`.

## 2. Stack

| Layer | Technology |
|---|---|
| Web | Next.js (App Router) + React + TypeScript + Tailwind + TanStack Query + React Hook Form + Zod + Recharts |
| Mobile | React Native (Expo), offline-first (WatermelonDB/SQLite + sync) |
| API | NestJS (TypeScript), REST + GraphQL, class-validator DTOs, Prisma ORM |
| AI | Python + FastAPI, served behind the NestJS gateway |
| Data | PostgreSQL + PostGIS + TimescaleDB; Redis (cache/queues/rate-limit) |
| Auth | OAuth2/OIDC + JWT (access/refresh), MFA (TOTP), RBAC, session revocation |
| Storage | S3-compatible (MinIO in dev) |
| Infra | Docker, Kubernetes, CI/CD (GitHub Actions); AWS/Azure/GCP |
| Observability | Prometheus + Grafana, OpenTelemetry, Sentry |

## 3. Request path (target)

```
Client (web/mobile)
   → NestJS gateway  ── AuthGuard (JWT) → TenantContext (sets tenantId) → RbacGuard (perm check)
        → Domain service (Prisma, tenant-scoped)  → Postgres (RLS enforced)
        → (optional) AI service (FastAPI) for predictions
   ← structured response; every mutation writes an AuditLog row.
```

## 4. Multi-tenancy model

- `Tenant` 1—* `Farm` 1—* `Site` (recursive tree: barn/pen/pond/hive/pasture/coop).
- A `User` is global; `Membership` links a user to a tenant; `MembershipRole` assigns roles;
  `Role` → `RolePermission` → `Permission` grants capabilities.
- Permissions are `"<resource>:<action>"` strings (`animal:read`, `*:manage`) so new modules add
  capabilities without schema churn. OWNER/ADMIN hold the `*:manage` wildcard.

## 5. Time-series & GIS

- **Telemetry & high-volume production streams** (IoT readings, milk/egg records) become
  TimescaleDB **hypertables** starting Phase 3/9 — the `0000_extensions` migration enables the
  extension up front.
- **GIS** (parcels, water sources, irrigation) uses PostGIS geometry columns added in Phase 7 via
  raw-SQL migrations; the core stays portable to a vanilla Postgres.

## 6. Environments & config

- Config via env vars (`.env.example` documents them). Secrets come from a secret manager in
  staging/prod, never committed.
- `apps/api/.env` holds `DATABASE_URL` for Prisma tooling.

## 7. Checkpoint plan for Phase 0

| Checkpoint | Contents | State |
|---|---|---|
| 0a | Monorepo, tokens, types, Prisma schema + first migration, docker-compose, docs | **done** |
| 0b | Web shell + marketing landing + app shell + dashboard skeleton, `ui` package | next |
| 0c | NestJS API: register/login, JWT, tenant scoping + RLS, RBAC, audit (MFA tracked) | pending |
| 0d | CI/CD, seed hardening (argon2id), mobile stub, unit/integration/e2e tests | pending |
