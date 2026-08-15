import Link from 'next/link';
import { Leaf } from 'lucide-react';

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-wash-gradient px-4 py-10">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex items-center justify-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-primary text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold text-ink-900">AgriHerd</span>
        </Link>
        <div className="rounded-card border border-line bg-surface p-8 shadow-card">
          <h1 className="text-2xl font-extrabold text-ink-900">{title}</h1>
          <p className="mt-1 text-sm text-ink-500">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-ink-500">{footer}</p>
      </div>
    </main>
  );
}

export function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink-900 outline-none transition placeholder:text-ink-500/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/40"
      />
    </label>
  );
}
