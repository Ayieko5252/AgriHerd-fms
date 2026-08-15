export * from './rbac';
export * from './species';

/** Multi-tenant scoping fields carried by every domain row. */
export interface TenantScoped {
  tenantId: string;
}
export interface FarmScoped extends TenantScoped {
  farmId: string;
}

/** Standard audit columns present on all persisted entities. */
export interface Audited {
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  createdById?: string | null;
  updatedById?: string | null;
}
