/**
 * Phase 0 seed — proves the acceptance path:
 * an org, a farm, system roles + permissions, an OWNER user, and two species profiles.
 * Idempotent: safe to re-run (upserts on natural keys).
 *
 * SAFETY:
 *  - Refuses to run when NODE_ENV=production (or Railway's production environment).
 *  - Refuses to run against a non-local DATABASE_URL (e.g. a staging database you
 *    are seeding from your laptop) unless ALLOW_SEED=true.
 *  - The owner password comes from SEED_OWNER_PASSWORD (at least 12 characters).
 *    There is no default: this repo is public, so a password written here is public.
 *    Re-running the seed sets the owner's password to the current value.
 */
import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROLE_LABELS, SYSTEM_ROLES, allPermissionKeys } from '../src/common/rbac.constants';

const LOCAL_DB_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]', 'postgres', 'host.docker.internal']);

/**
 * The database URL the seed will really use. `tsx prisma/seed.ts` does not load .env
 * itself (Prisma Client does, later), so look in the same .env files Prisma reads.
 */
function effectiveDatabaseUrl(): string | undefined {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const candidates = [join(process.cwd(), '.env'), join(__dirname, '.env'), join(__dirname, '..', '.env')];
  for (const file of candidates) {
    if (!existsSync(file)) continue;
    const match = readFileSync(file, 'utf8').match(/^\s*DATABASE_URL\s*=\s*["']?([^"'\r\n#]+)/m);
    if (match?.[1]) return match[1].trim();
  }
  return undefined;
}

function assertSeedAllowed(): void {
  if (process.env.NODE_ENV === 'production' || process.env.RAILWAY_ENVIRONMENT_NAME === 'production') {
    throw new Error(
      'Refusing to seed: this is a production environment. The seed creates a demo organization ' +
        'and an OWNER login; never run it on production.',
    );
  }
  let host = 'localhost';
  try {
    const url = effectiveDatabaseUrl();
    if (url) host = new URL(url).hostname;
  } catch {
    host = '(unparseable DATABASE_URL)';
  }
  if (!LOCAL_DB_HOSTS.has(host) && process.env.ALLOW_SEED !== 'true') {
    throw new Error(
      `Refusing to seed: DATABASE_URL points at a non-local database (${host}). ` +
        'If this is a staging database and you really mean it, re-run with ALLOW_SEED=true.',
    );
  }
}

function ownerPassword(): string {
  const pw = process.env.SEED_OWNER_PASSWORD;
  if (!pw || pw.length < 12) {
    throw new Error(
      'Set SEED_OWNER_PASSWORD (at least 12 characters) to choose the demo owner password. ' +
        'There is deliberately no default.',
    );
  }
  return pw;
}

// Check everything before touching the database.
assertSeedAllowed();
const OWNER_PASSWORD = ownerPassword();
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
  const ownerEmail = (process.env.SEED_OWNER_EMAIL || 'owner@demo.farm').toLowerCase();
  const demoHash = await hashPassword(OWNER_PASSWORD);
  const user = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: { passwordHash: demoHash },
    create: {
      email: ownerEmail,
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
