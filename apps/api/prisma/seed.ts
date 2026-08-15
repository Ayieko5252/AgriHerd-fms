/**
 * Phase 0 seed — proves the acceptance path:
 * an org, a farm, system roles + permissions, an OWNER user, and two species profiles.
 * Idempotent: safe to re-run (upserts on natural keys).
 *
 * NOTE: password hashing here uses a placeholder; the real auth module (checkpoint 0c)
 * hashes with argon2id. Do not ship this hash to production.
 */
import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';
import { ROLE_LABELS, SYSTEM_ROLES, allPermissionKeys } from '../src/common/rbac.constants';

const prisma = new PrismaClient();

// Real argon2id hash so the demo account can actually log in.
const hashPassword = (pw: string) => argon2.hash(pw, { type: argon2.argon2id });

async function main() {
  // 1. Global permission catalog: "<resource>:<action>" + wildcard.
  for (const key of allPermissionKeys()) {
    await prisma.permission.upsert({
      where: { key },
      update: {},
      create: { key, label: key },
    });
  }

  // 2. Tenant + farm.
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'demo-farm' },
    update: {},
    create: { name: 'Demo Farm Co-op', slug: 'demo-farm', plan: 'GROWTH' },
  });

  const farm = await prisma.farm.upsert({
    where: { tenantId_code: { tenantId: tenant.id, code: 'MAIN' } },
    update: {},
    create: {
      tenantId: tenant.id,
      name: 'Main Farm',
      code: 'MAIN',
      currency: 'KES',
      country: 'KE',
      timezone: 'Africa/Nairobi',
    },
  });

  // 3. System roles (all seeded per-tenant); OWNER/ADMIN get the wildcard.
  const wildcard = await prisma.permission.findUniqueOrThrow({ where: { key: '*:manage' } });
  for (const key of SYSTEM_ROLES) {
    const role = await prisma.role.upsert({
      where: { tenantId_key: { tenantId: tenant.id, key } },
      update: {},
      create: { tenantId: tenant.id, key, name: ROLE_LABELS[key] ?? key, isSystem: true },
    });
    if (key === 'OWNER' || key === 'ADMIN') {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: wildcard.id } },
        update: {},
        create: { roleId: role.id, permissionId: wildcard.id },
      });
    }
  }

  // 4. Owner user + membership + role assignment.
  const demoHash = await hashPassword('ChangeMe123!');
  const user = await prisma.user.upsert({
    where: { email: 'owner@demo.farm' },
    update: { passwordHash: demoHash },
    create: {
      email: 'owner@demo.farm',
      passwordHash: demoHash,
      fullName: 'Demo Owner',
      emailVerified: true,
    },
  });

  const membership = await prisma.membership.upsert({
    where: { tenantId_userId: { tenantId: tenant.id, userId: user.id } },
    update: {},
    create: { tenantId: tenant.id, userId: user.id },
  });

  const ownerRole = await prisma.role.findUniqueOrThrow({
    where: { tenantId_key: { tenantId: tenant.id, key: 'OWNER' } },
  });
  await prisma.membershipRole.upsert({
    where: { membershipId_roleId: { membershipId: membership.id, roleId: ownerRole.id } },
    update: {},
    create: { membershipId: membership.id, roleId: ownerRole.id },
  });

  // 5. Two contrasting species profiles to prove the data-driven system.
  await prisma.speciesProfile.upsert({
    where: { tenantId_key: { tenantId: tenant.id, key: 'dairy-cattle' } },
    update: {},
    create: {
      tenantId: tenant.id,
      key: 'dairy-cattle',
      displayName: 'Dairy Cattle',
      scientificName: 'Bos taurus',
      groupKind: 'herd',
      productTypes: ['milk', 'breeding-stock'],
      gestationDays: 283,
      icon: 'milk',
      attributeSchema: [
        { key: 'lactationNumber', label: 'Lactation #', type: 'number', min: 0 },
        { key: 'hornStatus', label: 'Horn status', type: 'enum', options: ['horned', 'polled', 'dehorned'] },
      ],
    },
  });

  await prisma.speciesProfile.upsert({
    where: { tenantId_key: { tenantId: tenant.id, key: 'layer-poultry' } },
    update: {},
    create: {
      tenantId: tenant.id,
      key: 'layer-poultry',
      displayName: 'Layer Poultry',
      scientificName: 'Gallus gallus domesticus',
      groupKind: 'flock',
      productTypes: ['eggs', 'meat'],
      icon: 'egg',
      attributeSchema: [
        { key: 'combType', label: 'Comb type', type: 'enum', options: ['single', 'rose', 'pea'] },
        { key: 'placementDate', label: 'Placement date', type: 'date' },
      ],
    },
  });

  console.log(`Seeded tenant=${tenant.slug} farm=${farm.code} owner=${user.email}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
