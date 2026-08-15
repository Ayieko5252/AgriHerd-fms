'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Leaf, LayoutDashboard, Bot, Bell, ClipboardList, PawPrint, Layers, Boxes,
  Sprout, MapPinned, Building2, Stethoscope, Video, Pill, ShieldCheck, Skull,
  Heart, Activity, Baby, Milk, Egg, Beef, Scale, Dna, Wheat, Package, Tractor,
  CircleDollarSign, Megaphone, Store, Users, Cpu, CloudSun, Recycle, Trash2,
  BadgeCheck, LineChart, BookOpen, FileText, Settings, Smartphone,
  Search, LogOut, Sparkles, ChevronDown,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  soon?: boolean;
}
interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
      { label: 'AI Copilot', href: '/app/ai-assistant', icon: Bot },
      { label: 'Alerts', href: '/app/alerts', icon: Bell },
      { label: 'Reports', href: '/app/reports', icon: ClipboardList },
    ],
  },
  {
    label: 'Core operations',
    items: [
      { label: 'Animals', href: '/app/animals', icon: PawPrint },
      { label: 'Species', href: '/app/species', icon: Layers },
      { label: 'Groups & Batches', href: '/app/groups', icon: Boxes },
      { label: 'Pasture', href: '/app/pasture', icon: Sprout },
      { label: 'Farm Map (GIS)', href: '/app/map', icon: MapPinned },
      { label: 'Multi-Farm', href: '/app/farms', icon: Building2 },
    ],
  },
  {
    label: 'Health & welfare',
    items: [
      { label: 'Veterinary', href: '/app/vet', icon: Stethoscope },
      { label: 'Telemedicine', href: '/app/telemedicine', icon: Video },
      { label: 'Medicine', href: '/app/medicine', icon: Pill },
      { label: 'Biosecurity', href: '/app/biosecurity', icon: ShieldCheck },
      { label: 'Mortality', href: '/app/mortality', icon: Skull },
    ],
  },
  {
    label: 'Production',
    items: [
      { label: 'Breeding', href: '/app/breeding', icon: Heart },
      { label: 'Pregnancy', href: '/app/pregnancy', icon: Activity },
      { label: 'Births', href: '/app/births', icon: Baby },
      { label: 'Milk', href: '/app/production/milk', icon: Milk },
      { label: 'Eggs', href: '/app/production/eggs', icon: Egg },
      { label: 'Meat & Growth', href: '/app/production/meat', icon: Beef },
      { label: 'Weight', href: '/app/weight', icon: Scale },
      { label: 'Genetics', href: '/app/genetics', icon: Dna },
    ],
  },
  {
    label: 'Resources',
    items: [
      { label: 'Feed', href: '/app/feed', icon: Wheat },
      { label: 'Inventory', href: '/app/inventory', icon: Package },
      { label: 'Machinery', href: '/app/machinery', icon: Tractor },
    ],
  },
  {
    label: 'Finance & business',
    items: [
      { label: 'Sales & Finance', href: '/app/accounting', icon: CircleDollarSign },
      { label: 'Marketing / CRM', href: '/app/marketing', icon: Megaphone },
      { label: 'Marketplace', href: '/app/marketplace', icon: Store },
    ],
  },
  {
    label: 'People',
    items: [{ label: 'Team', href: '/app/employees', icon: Users }],
  },
  {
    label: 'Smart farming',
    items: [
      { label: 'IoT Devices', href: '/app/iot', icon: Cpu },
      { label: 'Weather', href: '/app/weather', icon: CloudSun },
    ],
  },
  {
    label: 'Sustainability',
    items: [
      { label: 'Sustainability', href: '/app/sustainability', icon: Recycle },
      { label: 'Waste', href: '/app/waste', icon: Trash2 },
      { label: 'Compliance', href: '/app/compliance', icon: BadgeCheck },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Analytics & BI', href: '/app/analytics', icon: LineChart },
      { label: 'Knowledge', href: '/app/knowledge', icon: BookOpen },
      { label: 'Documents', href: '/app/documents', icon: FileText },
    ],
  },
  {
    label: 'Platform',
    items: [
      { label: 'Settings & Security', href: '/app/settings', icon: Settings },
      { label: 'Mobile App', href: '/app/mobile', icon: Smartphone },
    ],
  },
];

export function AppShell({
  tenantName,
  userName,
  children,
}: {
  tenantName?: string;
  userName?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [tenantOpen, setTenantOpen] = useState(false);

  function logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('agriherd.access');
      localStorage.removeItem('agriherd.refresh');
    }
    router.push('/');
  }

  return (
    <div className="min-h-screen bg-wash-gradient lg:grid lg:grid-cols-[260px_1fr]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[260px] transform border-r border-line bg-surface transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-line px-5">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-primary text-white">
            <Leaf className="h-4 w-4" />
          </span>
          <span className="font-extrabold text-ink-900">AgriHerd</span>
        </div>

        <nav className="h-[calc(100vh-4rem)] overflow-y-auto px-3 py-4">
          {NAV.map((group) => (
            <div key={group.label} className="mb-4">
              <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-ink-500">
                {group.label}
              </p>
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                const cls = `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-brand-accent-soft text-brand-primary'
                    : 'text-ink-700 hover:bg-brand-accent-soft/50'
                }`;
                if (item.soon) {
                  return (
                    <span key={item.href} className={`${cls} cursor-default opacity-60`} title="Coming in a later phase">
                      <Icon className="h-4 w-4" />
                      <span className="flex-1">{item.label}</span>
                      <span className="rounded-pill bg-line px-1.5 py-0.5 text-[9px] font-bold uppercase text-ink-500">soon</span>
                    </span>
                  );
                }
                return (
                  <Link key={item.href} href={item.href} className={cls} onClick={() => setOpen(false)}>
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main column */}
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-surface/90 px-4 backdrop-blur lg:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <svg className="h-6 w-6 text-ink-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>

          {/* Tenant switcher */}
          <div className="relative">
            <button
              onClick={() => { setTenantOpen((s) => !s); setNotifOpen(false); }}
              className="flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-sm font-semibold text-ink-900 hover:border-brand-primary"
            >
              {tenantName ?? 'Workspace'} <ChevronDown className="h-3.5 w-3.5 text-ink-500" />
            </button>
            {tenantOpen && (
              <div className="absolute left-0 top-11 z-30 w-60 rounded-xl border border-line bg-surface p-2 shadow-card">
                <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-ink-500">Your organizations</p>
                <div className="flex items-center gap-2 rounded-lg bg-brand-accent-soft px-2 py-2">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-primary text-xs font-bold text-white">{(tenantName ?? 'W').slice(0, 1)}</span>
                  <span className="text-sm font-semibold text-ink-900">{tenantName ?? 'Workspace'}</span>
                  <span className="ml-auto text-xs text-brand-primary">current</span>
                </div>
                <button className="mt-1 w-full rounded-lg px-2 py-2 text-left text-sm text-ink-700 hover:bg-brand-accent-soft/50">+ Add organization</button>
              </div>
            )}
          </div>

          {/* Search */}
          <div className="relative hidden flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              placeholder="Search animals, records, tasks…"
              className="w-full max-w-md rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-sm text-ink-900 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/30"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link href="/app/ai-assistant" className="inline-flex items-center gap-1.5 rounded-pill bg-brand-accent-soft px-3 py-1.5 text-sm font-semibold text-brand-primary hover:bg-brand-accent/20">
              <Sparkles className="h-4 w-4" /> <span className="hidden sm:inline">Ask AI</span>
            </Link>
            <div className="relative">
              <button
                onClick={() => { setNotifOpen((s) => !s); setTenantOpen(false); }}
                className="relative grid h-9 w-9 place-items-center rounded-xl border border-line text-ink-700 hover:border-brand-primary"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-11 z-30 w-72 rounded-xl border border-line bg-surface p-2 shadow-card">
                  <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-ink-500">Notifications</p>
                  {[
                    ['3 cows flagged high disease-risk', 'Health · just now'],
                    ['28 birds due Newcastle vaccine', 'Vaccinations · tomorrow'],
                    ['Feed cover at 11 days', 'Feed · reorder soon'],
                  ].map(([t, s]) => (
                    <div key={t} className="rounded-lg px-2 py-2 hover:bg-brand-accent-soft/50">
                      <p className="text-sm font-medium text-ink-900">{t}</p>
                      <p className="text-xs text-ink-500">{s}</p>
                    </div>
                  ))}
                  <Link href="/app/dashboard" onClick={() => setNotifOpen(false)} className="mt-1 block rounded-lg px-2 py-2 text-center text-xs font-semibold text-brand-primary hover:bg-brand-accent-soft/50">
                    View all in dashboard
                  </Link>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-line px-2.5 py-1.5">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-primary text-[11px] font-bold text-white">
                {(userName ?? 'U').slice(0, 1).toUpperCase()}
              </span>
              <span className="hidden text-sm font-medium text-ink-900 sm:inline">{userName ?? 'User'}</span>
              <button onClick={logout} className="text-ink-500 hover:text-danger" aria-label="Log out">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
