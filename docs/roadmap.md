# AgriHerd — Roadmap

Each phase ships a running, typed, tested increment. We stop for review at the end of each phase.
Phase 0 is further split into checkpoints so every step compiles.

## Phase 0 — Foundation (in progress)

- [x] **0a** Monorepo (pnpm + turbo), design-tokens, shared types, Prisma schema + first migration
  (tenant/auth/RBAC/species), docker-compose, docs.
- [~] **0b** Web: marketing landing ✅ (hero, feature grid, dual-audience split). Remaining: full
  app shell (sidebar, tenant/farm switcher, search, notifications, AI button), KPI dashboard,
  `ui` package.
- [~] **0c** API: NestJS gateway ✅; register org + farm + roles → login ✅; JWT access/refresh ✅;
  argon2id hashing ✅; RBAC (roles/permissions) ✅; audit log ✅; login/signup/dashboard UI wired ✅.
  Remaining: invite-user flow, Postgres RLS policies, MFA (TOTP), refresh via httpOnly cookie.
  Dev DB runs via `embedded-postgres` (no Docker) — `pnpm --filter @agriherd/api db:dev`.
- [ ] **0d** CI/CD (GitHub Actions), argon2id hashing, mobile Expo stub, unit/integration/e2e tests.

**Acceptance:** sign up an org, create a farm, invite a user with a role, log in on web + mobile.

## Later phases (spec Section 9)

| Phase | Theme | Highlights |
|---|---|---|
| 1 | Livestock core | SpeciesProfile UI, Animal registry + 360 profile, groups/batches, CSV import, QR/RFID, dashboard v1 |
| 2 | Reproduction | heat/estrus, insemination/mating, pregnancy, births/hatching, calving prediction |
| 3 | Production | milk, eggs, meat/growth/FCR, fiber, honey, aquaculture (data-driven by species) |
| 4 | Health & biosecurity | vet, medicine inventory, vaccinations engine, quarantine, outbreak |
| 5 | Resources | feed (inventory/formulation/nutrition/waste), inventory, equipment + PM, procurement |
| 6 | Commerce & finance | sales, invoicing, accounting (P&L, balance sheet, cash flow, budgets, loans, ROI/IRR/NPV) |
| 7 | Insights | BI, report engine (PDF/Excel/CSV) + scheduling, GIS map, weather, sustainability |
| 8 | Workforce | employees, attendance, payroll, tasks, training |
| 9 | Intelligence & IoT | AI assistant, predictive services, IoT ingestion + alerts, notifications engine |
| 10 | Ecosystem | marketplace, knowledge center, partner portals, public API + docs |

## Per-phase deliverable checklist (spec Section 9)

1. requirements analysis · 2. functional reqs · 3. non-functional reqs · 4. schema/migrations ·
5. API spec (REST + GraphQL) · 6. backend · 7. frontend · 8. UI mockups · 9. tests ·
10. security review · 11. deployment notes · 12. future enhancements.
