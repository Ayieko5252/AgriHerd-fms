# AgriHerd — ERD (Phase 0 core)

Covers tenancy, auth/identity, RBAC, and the data-driven species system. Later phases extend this
(animals, breeding, production, health, feed, commerce, IoT, GIS …) — see
[roadmap.md](roadmap.md).

```mermaid
erDiagram
  Tenant ||--o{ Farm : has
  Tenant ||--o{ Membership : has
  Tenant ||--o{ Role : defines
  Tenant ||--o{ SpeciesProfile : defines
  Tenant ||--o{ AuditLog : records
  Farm   ||--o{ Site : contains
  Site   ||--o{ Site : "parent/child"

  User        ||--o{ Membership : joins
  User        ||--o{ RefreshToken : owns
  User        ||--o| MfaSecret : has
  Membership  ||--o{ MembershipRole : assigns
  Role        ||--o{ MembershipRole : assigned
  Role        ||--o{ RolePermission : grants
  Permission  ||--o{ RolePermission : granted

  SpeciesProfile ||--o{ Breed : has

  Tenant {
    string id PK
    string slug UK
    enum   plan
    enum   status
  }
  Farm {
    string id PK
    string tenantId FK
    string code "unique per tenant"
    string currency
    string country
  }
  Site {
    string id PK
    string tenantId FK
    string farmId FK
    string parentId FK "self"
    enum   kind "SITE|BARN|PEN|POND|HIVE|PASTURE|COOP"
  }
  User {
    string id PK
    string email UK
    string passwordHash
    bool   emailVerified
  }
  Membership {
    string id PK
    string tenantId FK
    string userId FK
  }
  Role {
    string id PK
    string tenantId FK
    string key "OWNER|ADMIN|MANAGER|STAFF|VET|VIEWER|custom"
    bool   isSystem
  }
  Permission {
    string id PK
    string key UK "resource:action | *:manage"
  }
  RolePermission {
    string roleId FK
    string permissionId FK
  }
  MembershipRole {
    string membershipId FK
    string roleId FK
  }
  SpeciesProfile {
    string id PK
    string tenantId FK
    string key "unique per tenant"
    string groupKind
    json   attributeSchema "dynamic attributes"
    int    gestationDays
  }
  Breed {
    string id PK
    string speciesProfileId FK
    string name
  }
  RefreshToken {
    string id PK
    string userId FK
    string tokenHash UK
    datetime expiresAt
  }
  MfaSecret {
    string id PK
    string userId FK "unique"
    bool   enabled
  }
  AuditLog {
    string id PK
    string tenantId FK
    string action
    string resource
    json   metadata
  }
```

## Key design decisions

- **`Permission` is global, not per-tenant.** The catalog of `resource:action` strings is shared;
  tenants scope access by which permissions their roles reference. Keeps the catalog in one place
  and lets new modules register capabilities centrally.
- **`Site` is a recursive tree** rather than separate Barn/Pen/Pond/Hive tables — the `kind` enum
  plus self-referential `parentId` models every physical containment on one table, matching the
  data-driven ethos.
- **`SpeciesProfile.attributeSchema` is JSON**, validated in the application layer (Zod built from
  the schema) against `Animal.attributes` — this is what lets admins add species without code.
- **Soft deletes** (`deletedAt`) on business entities; `AuditLog` and `RefreshToken` are
  append-only / lifecycle-managed instead.
