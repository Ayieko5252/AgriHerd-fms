import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { createHash, randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import {
  ROLE_LABELS,
  SYSTEM_ROLES,
  WILDCARD_PERMISSION,
  allPermissionKeys,
} from '../common/rbac.constants';
import { RegisterDto } from './dto/register.dto';

export interface AuthContext {
  userId: string;
  tenantId: string;
  email: string;
}

interface RequestMeta {
  ip?: string;
  userAgent?: string;
}

const slugify = (s: string): string =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'org';

const sha256 = (v: string): string => createHash('sha256').update(v).digest('hex');

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  // ── Registration ─────────────────────────────────────────────────────────
  async register(dto: RegisterDto, meta: RequestMeta) {
    const email = dto.email.toLowerCase();
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('An account with this email already exists');

    const passwordHash = await argon2.hash(dto.password, { type: argon2.argon2id });

    const { tenant, user } = await this.prisma.$transaction(async (tx) => {
      // Global permission catalog (idempotent).
      for (const key of allPermissionKeys()) {
        await tx.permission.upsert({ where: { key }, update: {}, create: { key, label: key } });
      }
      const wildcard = await tx.permission.findUniqueOrThrow({
        where: { key: WILDCARD_PERMISSION },
      });

      // Unique tenant slug.
      let slug = slugify(dto.organizationName);
      for (let i = 1; await tx.tenant.findUnique({ where: { slug } }); i += 1) {
        slug = `${slugify(dto.organizationName)}-${i}`;
      }

      const tenant = await tx.tenant.create({
        data: { name: dto.organizationName, slug },
      });

      await tx.farm.create({
        data: { tenantId: tenant.id, name: dto.farmName, code: 'MAIN' },
      });

      // Seed system roles; OWNER/ADMIN get the wildcard.
      const roleIdByKey = new Map<string, string>();
      for (const key of SYSTEM_ROLES) {
        const role = await tx.role.create({
          data: {
            tenantId: tenant.id,
            key,
            name: ROLE_LABELS[key],
            isSystem: true,
            ...(key === 'OWNER' || key === 'ADMIN'
              ? { permissions: { create: { permissionId: wildcard.id } } }
              : {}),
          },
        });
        roleIdByKey.set(key, role.id);
      }

      const user = await tx.user.create({
        data: { email, passwordHash, fullName: dto.fullName, emailVerified: false },
      });

      const membership = await tx.membership.create({
        data: { tenantId: tenant.id, userId: user.id },
      });

      await tx.membershipRole.create({
        data: { membershipId: membership.id, roleId: roleIdByKey.get('OWNER')! },
      });

      await tx.auditLog.create({
        data: {
          tenantId: tenant.id,
          actorId: user.id,
          action: 'tenant.registered',
          resource: 'tenant',
          resourceId: tenant.id,
          ip: meta.ip,
          userAgent: meta.userAgent,
        },
      });

      return { tenant, user };
    });

    const tokens = await this.issueTokens({ userId: user.id, tenantId: tenant.id, email }, meta);
    return { ...tokens, user: this.publicUser(user), tenant };
  }

  // ── Login ────────────────────────────────────────────────────────────────
  async login(email: string, password: string, meta: RequestMeta) {
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { memberships: { where: { deletedAt: null }, take: 1 } },
    });
    // Constant-ish: still run a verify to reduce user-enumeration timing signal.
    const hash = user?.passwordHash ?? '$argon2id$v=19$m=65536,t=3,p=4$c2FsdHNhbHQ$aGFzaA';
    const ok = await argon2.verify(hash, password).catch(() => false);
    if (!user || !ok || !user.isActive) throw new UnauthorizedException('Invalid credentials');

    const membership = user.memberships[0];
    if (!membership) throw new UnauthorizedException('No organization membership');

    await this.prisma.auditLog.create({
      data: {
        tenantId: membership.tenantId,
        actorId: user.id,
        action: 'auth.login',
        resource: 'user',
        resourceId: user.id,
        ip: meta.ip,
        userAgent: meta.userAgent,
      },
    });

    const tokens = await this.issueTokens(
      { userId: user.id, tenantId: membership.tenantId, email: user.email },
      meta,
    );
    return { ...tokens, user: this.publicUser(user) };
  }

  // ── Refresh (rotation) ─────────────────────────────────────────────────────
  async refresh(refreshToken: string, meta: RequestMeta) {
    const tokenHash = sha256(refreshToken);
    const record = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: { include: { memberships: { take: 1 } } } },
    });
    if (!record || record.revokedAt || record.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
    // Rotate: revoke the used token, issue a fresh pair.
    await this.prisma.refreshToken.update({
      where: { id: record.id },
      data: { revokedAt: new Date() },
    });
    const membership = record.user.memberships[0];
    if (!membership) throw new UnauthorizedException('No organization membership');

    return this.issueTokens(
      { userId: record.userId, tenantId: membership.tenantId, email: record.user.email },
      meta,
    );
  }

  async logout(refreshToken: string): Promise<{ success: true }> {
    await this.prisma.refreshToken.updateMany({
      where: { tokenHash: sha256(refreshToken), revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { success: true };
  }

  // ── /me ────────────────────────────────────────────────────────────────────
  async me(ctx: AuthContext) {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: ctx.userId },
      include: {
        memberships: {
          where: { tenantId: ctx.tenantId },
          include: {
            tenant: true,
            roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
          },
        },
      },
    });
    const membership = user.memberships[0];
    const roles = membership?.roles.map((r) => r.role.key) ?? [];
    const permissions = [
      ...new Set(
        membership?.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.key)) ?? [],
      ),
    ];
    return {
      user: this.publicUser(user),
      tenant: membership?.tenant ?? null,
      roles,
      permissions,
    };
  }

  // ── Helpers ────────────────────────────────────────────────────────────────
  private async issueTokens(ctx: AuthContext, meta: RequestMeta) {
    const accessTtl = Number(this.config.get('JWT_ACCESS_TTL') ?? 900);
    const refreshTtl = Number(this.config.get('JWT_REFRESH_TTL') ?? 1_209_600);

    const accessToken = await this.jwt.signAsync(
      { sub: ctx.userId, tenantId: ctx.tenantId, email: ctx.email },
      {
        secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
        expiresIn: accessTtl,
      },
    );

    const refreshToken = randomBytes(48).toString('base64url');
    await this.prisma.refreshToken.create({
      data: {
        userId: ctx.userId,
        tokenHash: sha256(refreshToken),
        expiresAt: new Date(Date.now() + refreshTtl * 1000),
        ip: meta.ip,
        userAgent: meta.userAgent,
      },
    });

    return { accessToken, refreshToken, tokenType: 'Bearer', expiresIn: accessTtl };
  }

  private publicUser(user: { id: string; email: string; fullName: string; emailVerified: boolean }) {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      emailVerified: user.emailVerified,
    };
  }
}
