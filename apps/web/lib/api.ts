'use client';

/**
 * Minimal browser API client for the AgriHerd NestJS gateway.
 * Phase 0: tokens live in localStorage to prove the flow end to end. In a later
 * checkpoint we move the refresh token to an httpOnly cookie and add silent refresh.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

const ACCESS_KEY = 'agriherd.access';
const REFRESH_KEY = 'agriherd.refresh';

export interface AuthResult {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: { id: string; email: string; fullName: string; emailVerified: boolean };
  tenant?: { id: string; name: string; slug: string } | null;
}

export interface MeResult {
  user: { id: string; email: string; fullName: string; emailVerified: boolean };
  tenant: { id: string; name: string; slug: string; plan: string } | null;
  roles: string[];
  permissions: string[];
}

export const tokens = {
  get access() {
    return typeof window === 'undefined' ? null : localStorage.getItem(ACCESS_KEY);
  },
  set(result: Pick<AuthResult, 'accessToken' | 'refreshToken'>) {
    localStorage.setItem(ACCESS_KEY, result.accessToken);
    localStorage.setItem(REFRESH_KEY, result.refreshToken);
  },
  clear() {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init.headers ?? {}) },
  });
  const body = (await res.json().catch(() => ({}))) as unknown;
  if (!res.ok) {
    const message =
      (body as { message?: string | string[] }).message ?? `Request failed (${res.status})`;
    throw new Error(Array.isArray(message) ? message.join(', ') : message);
  }
  return body as T;
}

export interface RegisterInput {
  organizationName: string;
  fullName: string;
  email: string;
  password: string;
  farmName: string;
}

const DEMO_EMAIL = 'owner@demo.farm';
const DEMO_PASSWORD = 'ChangeMe123!';

/**
 * No sign-in step: if there's no session yet, transparently establish one against the
 * demo account so the app opens straight into real (tenant-scoped) data. Auth stays
 * real end to end — we just skip showing a login screen.
 */
export async function ensureSession(): Promise<void> {
  if (tokens.access) return;
  const result = await api.login(DEMO_EMAIL, DEMO_PASSWORD);
  tokens.set(result);
}

/**
 * Load the current session, self-healing a stale/expired token: if /me fails
 * (e.g. the 15-min access token lapsed), clear and re-establish a fresh session once.
 */
export async function loadSessionMe(): Promise<MeResult> {
  await ensureSession();
  try {
    return await api.me();
  } catch {
    tokens.clear();
    await ensureSession();
    return api.me();
  }
}

export const api = {
  register: (input: RegisterInput) =>
    request<AuthResult>('/auth/register', { method: 'POST', body: JSON.stringify(input) }),

  login: (email: string, password: string) =>
    request<AuthResult>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: () =>
    request<MeResult>('/auth/me', {
      headers: { Authorization: `Bearer ${tokens.access ?? ''}` },
    }),
};
