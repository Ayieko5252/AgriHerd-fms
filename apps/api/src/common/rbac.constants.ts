/**
 * RBAC catalog for the API runtime. Kept as plain values here (not imported from
 * @agriherd/types at runtime) so the compiled Nest bundle has no cross-package
 * source dependency. Keep in sync with packages/types/src/rbac.ts.
 */
export const SYSTEM_ROLES = ['OWNER', 'ADMIN', 'MANAGER', 'STAFF', 'VET', 'VIEWER'] as const;
export type SystemRole = (typeof SYSTEM_ROLES)[number];

export const ROLE_LABELS: Record<SystemRole, string> = {
  OWNER: 'Owner',
  ADMIN: 'Administrator',
  MANAGER: 'Farm Manager',
  STAFF: 'Staff',
  VET: 'Veterinarian',
  VIEWER: 'Viewer',
};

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

export const ACTIONS = ['create', 'read', 'update', 'delete', 'manage'] as const;

export const WILDCARD_PERMISSION = '*:manage';

/** Full permission catalog: "<resource>:<action>" plus the wildcard. */
export function allPermissionKeys(): string[] {
  const keys = new Set<string>([WILDCARD_PERMISSION]);
  for (const r of RESOURCES) for (const a of ACTIONS) keys.add(`${r}:${a}`);
  return [...keys];
}
