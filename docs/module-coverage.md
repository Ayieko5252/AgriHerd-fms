# AgriHerd — 40-Module Coverage Map

Every module from the platform blueprint is **present and navigable** in the app, grouped into the
10 architecture domains. This table maps each to its route and current state.

**Legend** — 🟢 functional (real backend/logic) · 🟡 UI built, sample data (backend lands in the noted phase) · ⚙️ platform capability (already real under the hood)

| # | Module | Route | Domain | State |
|---|--------|-------|--------|-------|
| 1 | Dashboard | `/app/dashboard` | Overview | 🟡 KPIs, charts, attention queue |
| 2 | Animal Registry | `/app/animals` | Core ops | 🟡 → Phase 1 |
| 3 | Species | `/app/species` | Core ops | 🟢 data-driven core (Phase 0) + 🟡 UI |
| 4 | Breeding | `/app/breeding` | Production | 🟡 → Phase 2 |
| 5 | Pregnancy | `/app/pregnancy` | Production | 🟡 → Phase 2 |
| 6 | Birth | `/app/births` | Production | 🟡 → Phase 2 |
| 7 | Milk | `/app/production/milk` | Production | 🟡 → Phase 3 |
| 8 | Egg | `/app/production/eggs` | Production | 🟡 → Phase 3 |
| 9 | Meat | `/app/production/meat` | Production | 🟡 → Phase 3 |
| 10 | Feed | `/app/feed` | Resources | 🟡 + AI optimizer → Phase 5 |
| 11 | Pasture | `/app/pasture` | Core ops | 🟡 → Phase 7 |
| 12 | Veterinary | `/app/vet` | Health | 🟡 → Phase 4 |
| 13 | Medicine Inventory | `/app/medicine` | Health | 🟡 → Phase 4 |
| 14 | Biosecurity | `/app/biosecurity` | Health | 🟡 → Phase 4 |
| 15 | Weight Tracking | `/app/weight` | Production | 🟡 → Phase 3 |
| 16 | Mortality | `/app/mortality` | Health | 🟡 → Phase 4 |
| 17 | Financial | `/app/accounting` | Finance | 🟡 → Phase 6 |
| 18 | Inventory | `/app/inventory` | Resources | 🟡 → Phase 5 |
| 19 | Employee | `/app/employees` | People | 🟡 → Phase 8 |
| 20 | Machinery | `/app/machinery` | Resources | 🟡 → Phase 5 |
| 21 | Farm Mapping (GIS) | `/app/map` | Core ops | 🟡 → Phase 7 |
| 22 | Weather | `/app/weather` | Smart farming | 🟡 → Phase 7 |
| 23 | IoT | `/app/iot` | Smart farming | 🟡 → Phase 9 |
| 24 | AI Assistant / Copilot | `/app/ai-assistant` | Overview | 🟡 interactive Q&A → Phase 9 |
| 25 | Marketplace | `/app/marketplace` | Finance | 🟡 → Phase 10 |
| 26 | Vet Telemedicine | `/app/telemedicine` | Health | 🟡 → Phase 10 |
| 27 | Document Management | `/app/documents` | Insights | 🟡 → Phase 7 |
| 28 | Reports | `/app/reports` | Overview | 🟡 → Phase 7 |
| 29 | Alerts | `/app/alerts` | Overview | 🟡 → Phase 9 |
| 30 | Mobile App | `/app/mobile` | Platform | 🟡 → Phase 0d shell |
| 31 | Sustainability | `/app/sustainability` | Sustainability | 🟡 → Phase 7 |
| 32 | Waste Management | `/app/waste` | Sustainability | 🟡 → Phase 7 |
| 33 | Compliance | `/app/compliance` | Sustainability | 🟡 → Phase 7 |
| 34 | Genetics | `/app/genetics` | Production | 🟡 → Phase 2/9 |
| 35 | Marketing / CRM | `/app/marketing` | Finance | 🟡 → Phase 6 |
| 36 | Security | `/app/settings` | Platform | 🟢 auth/RBAC/audit live (Phase 0) |
| 37 | Multi-Farm | `/app/farms` | Core ops | ⚙️ multi-tenant live (Phase 0) + 🟡 UI |
| 38 | Business Intelligence | `/app/analytics` | Insights | 🟡 → Phase 7 |
| 39 | Knowledge Center | `/app/knowledge` | Insights | 🟡 → Phase 10 |
| 40 | AI Farm Copilot | `/app/ai-assistant` | Overview | 🟡 → Phase 9 |

## What "🟢 real" means today (Phase 0)

- **Auth & security** (#36): register org → login → JWT access/refresh, argon2id hashing, `/me`,
  audit log — all live against a real Postgres.
- **Multi-farm / multi-tenancy** (#37): every row is tenant-scoped in the schema.
- **Species core** (#3): `SpeciesProfile` + dynamic `attributeSchema` — new species are added as
  metadata, not code.

## How the coverage is implemented

- Rich modules (dashboard, animals, feed, analytics, map, AI assistant, production/health pages)
  have bespoke routes under `apps/web/app/app/**`.
- The remaining modules are driven by [`apps/web/lib/module-registry.ts`](../apps/web/lib/module-registry.ts)
  and rendered by the catch-all route `apps/web/app/app/[...module]/page.tsx` — one place to add a
  module's stats/table/cards. This is the seam through which each becomes live: swap sample data for
  a real query in its phase.
