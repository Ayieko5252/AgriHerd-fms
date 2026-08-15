'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { loadSessionMe, type MeResult } from '@/lib/api';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState<MeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // No sign-in step: establish a session transparently (self-healing), then load identity.
    loadSessionMe()
      .then(setMe)
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not reach the API'));
  }, []);

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-wash-gradient px-4 text-center">
        <div className="max-w-md">
          <p className="font-semibold text-danger">Couldn&apos;t open your workspace</p>
          <p className="mt-1 text-sm text-ink-500">{error}</p>
          <p className="mt-3 text-xs text-ink-500">
            Make sure the API is running on <code>localhost:4000</code>.
          </p>
        </div>
      </div>
    );
  }

  if (!me) {
    return (
      <div className="grid min-h-screen place-items-center bg-wash-gradient">
        <div className="flex items-center gap-2 text-brand-primary">
          <Loader2 className="h-5 w-5 animate-spin" /> Opening your workspace…
        </div>
      </div>
    );
  }

  return (
    <AppShell tenantName={me.tenant?.name} userName={me.user.fullName}>
      {children}
    </AppShell>
  );
}
