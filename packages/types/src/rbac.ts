/**
 * RBAC primitives shared across api / web / mobile.
 * Permissions are `<resource>:<action>` strings so new modules add capabilities
 * without changing the enum machinery. Roles are seeded per-tenant but the
 * system roles below are always present.
 */

export const SYSTEM_ROLES = [
  'OWNER', // full control of the tenant
  'ADMIN', // manage farms, users, settings
  'MANAGER', // operate a farm, no billing/tenant admin
  'STAFF', // day-to-day data entry
  'VET', // health module + read on animals
  'VIEWER', // read-only
] as const;

export type SystemRole = (typeof SYSTEM_ROLES)[number];

/** Resource + action taxonomy. Extend as modules land — keep kebab/lower. */
export const RESOURCES = [
  'tenant',
  'farm',
  'user',
  'role',
  'species-profile',
  'animal',
  'group',
  'breeding',
  'production',
  'health',
  'feed',
  'inventory',
  'procurement',
  'sales',
  'accounting',
  'report',
  'audit-log',
] as const;

export type Resource = (typeof RESOURCES)[number];

export const ACTIONS = ['create', 'read', 'update', 'delete', 'manage'] as const;
export type Action = (typeof ACTIONS)[number];

export type Permission = `${Resource}:${Action}`;

export const permission = (resource: Resource, action: Action): Permission =>
  `${resource}:${action}` as Permission;

/** Wildcard granted to OWNER/ADMIN. */
export const ALL_PERMISSIONS = '*:manage' as const;
