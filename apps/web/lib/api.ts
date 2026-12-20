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

// Demo auto sign-in. Set both at build time to open the app straight into the demo
// organization (e.g. locally or on staging). They are NOT secret: NEXT_PUBLIC_* values
// are baked into the browser bundle, so anyone who opens the site can read them and
// sign in as that user. Never point them at a real account, and leave them unset in
// production. No password lives in this public repo any more.
const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL ?? '';
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD ?? '';

/**
 * No sign-in step: if there's no session yet, transparently establish one against the
 * demo account so the app opens straight into real (tenant-scoped) data. Auth stays
 * real end to end — we just skip showing a login screen.
 */
export async function ensureSession(): Promise<void> {
  if (tokens.access) return;
  if (!DEMO_EMAIL || !DEMO_PASSWORD) {
    throw new Error(
      'Demo sign-in is not configured (NEXT_PUBLIC_DEMO_EMAIL / NEXT_PUBLIC_DEMO_PASSWORD are not set).',
    );
  }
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
