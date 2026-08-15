import {
  PawPrint, Milk, Egg, CircleDollarSign, Wheat, Activity, TrendingUp,
  AlertTriangle, Baby, HeartPulse, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import { kpis, speciesBreakdown, productionTrend, attentionQueue } from '@/lib/demo-data';

const money = (n: number) => `KES ${n.toLocaleString()}`;

const sevStyle: Record<string, { dot: string; icon: React.ComponentType<{ className?: string }> }> = {
  critical: { dot: 'bg-danger', icon: AlertTriangle },
  attention: { dot: 'bg-warning', icon: HeartPulse },
  info: { dot: 'bg-info', icon: Baby },
};

export default function DashboardPage() {
  const totalSpecies = speciesBreakdown.reduce((s, x) => s + x.count, 0);
  const maxMilk = Math.max(...productionTrend.map((p) => p.milk));

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-primary">Overview</span>
          <h1 className="mt-1 text-2xl font-extrabold text-ink-900 md:text-3xl">Farm dashboard</h1>
          <p className="text-sm text-ink-500">Everything needing your attention today, across every species.</p>
        </div>
        <span className="rounded-pill border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-500">
          Sample data · live modules land in Phase 1+
        </span>
      </div>

      {/* KPI row */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={<PawPrint className="h-5 w-5" />} label="Total animals" value={kpis.totalAnimals.toLocaleString()} sub="4 species" />
        <Kpi icon={<Activity className="h-5 w-5" />} label="Farm health index" value={`${kpis.healthIndex}%`} trend={+2.1} good />
        <Kpi icon={<CircleDollarSign className="h-5 w-5" />} label="Profit (month)" value={money(kpis.profitMonth)} trend={+8.4} good />
        <Kpi icon={<Wheat className="h-5 w-5" />} label="Feed days of cover" value={`${kpis.feedDaysCover} days`} sub="below reorder point" warn />
      </div>

      {/* Second KPI row */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={<Milk className="h-5 w-5" />} label="Milk today" value={`${kpis.milkTodayL.toLocaleString()} L`} sub="↑ vs 7-day avg" />
        <Kpi icon={<Egg className="h-5 w-5" />} label="Eggs today" value={`${kpis.eggsTodayTrays} trays`} sub="lay rate 87%" />
        <Kpi icon={<TrendingUp className="h-5 w-5" />} label="FCR" value={kpis.fcr.toFixed(2)} sub="feed conversion" />
        <Kpi icon={<Baby className="h-5 w-5" />} label="Active pregnancies" value={String(kpis.activePregnancies)} sub={`mortality ${kpis.mortalityRatePct}%`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Production trend */}
        <div className="rounded-card border border-line bg-surface p-5 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-ink-900">Production trend</h2>
              <p className="text-xs text-ink-500">Milk (L) · last 9 weeks</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-pill bg-brand-accent-soft px-2.5 py-0.5 text-xs font-semibold text-brand-primary">
              <ArrowUpRight className="h-3.5 w-3.5" /> +8% MoM
            </span>
          </div>
          {/* Bar chart */}
          <div className="mt-6 flex h-44 items-end gap-2">
            {productionTrend.map((p) => (
              <div key={p.d} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-md bg-brand-primary/85 transition hover:bg-brand-primary"
                  style={{ height: `${(p.milk / maxMilk) * 100}%` }}
                  title={`${p.d}: ${p.milk} L`}
                />
                <span className="text-[10px] text-ink-500">{p.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Species breakdown */}
        <div className="rounded-card border border-line bg-surface p-5 shadow-card">
          <h2 className="text-base font-bold text-ink-900">Herd composition</h2>
          <p className="text-xs text-ink-500">{totalSpecies.toLocaleString()} animals</p>
          {/* Stacked bar */}
          <div className="mt-4 flex h-3 overflow-hidden rounded-pill">
            {speciesBreakdown.map((s) => (
              <div key={s.name} style={{ width: `${(s.count / totalSpecies) * 100}%`, background: s.color }} />
            ))}
          </div>
          <ul className="mt-4 space-y-2.5">
            {speciesBreakdown.map((s) => (
              <li key={s.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                <span className="flex-1 text-ink-700">{s.name}</span>
                <span className="tabular font-semibold text-ink-900">{s.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Attention needed + finance */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-card border border-line bg-surface p-5 shadow-card lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink-900">Attention needed</h2>
            <span className="rounded-pill bg-danger/10 px-2.5 py-0.5 text-xs font-semibold text-danger">
              {attentionQueue.length} items
            </span>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {attentionQueue.map((a) => {
              const s = sevStyle[a.severity]!;
              const Icon = s.icon;
              return (
                <li key={a.id} className="flex items-start gap-3 py-3">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${s.dot}`} />
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink-900">{a.title}</p>
                    <p className="text-xs text-ink-500">{a.detail}</p>
                  </div>
                  <span className="rounded-pill bg-brand-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-primary">
                    {a.module}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Finance snapshot */}
        <div className="rounded-card border border-line bg-surface p-5 shadow-card">
          <h2 className="text-base font-bold text-ink-900">This month</h2>
          <div className="mt-4 space-y-4">
            <FinanceRow label="Revenue" value={money(kpis.revenueMonth)} up />
            <FinanceRow label="Expenses" value={money(kpis.expensesMonth)} />
            <div className="border-t border-line pt-4">
              <p className="text-xs uppercase tracking-widest text-ink-500">Net profit</p>
              <p className="tabular mt-1 text-2xl font-extrabold text-brand-primary">{money(kpis.profitMonth)}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-success">
                <ArrowUpRight className="h-3.5 w-3.5" /> 8.4% vs last month
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-ink-500">
        This dashboard shows what AgriHerd surfaces. From Phase 1 these tiles bind to live Animal, Production, Health, Feed and Finance data.
      </p>
    </div>
  );
}

function Kpi({
  icon, label, value, sub, trend, good, warn,
}: {
  icon: React.ReactNode; label: string; value: string; sub?: string;
  trend?: number; good?: boolean; warn?: boolean;
}) {
  return (
    <div className="rounded-card border border-line bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${warn ? 'bg-warning/10 text-warning' : 'bg-brand-accent-soft text-brand-primary'}`}>
          {icon}
        </span>
        {typeof trend === 'number' && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${good ? 'text-success' : 'text-ink-500'}`}>
            {trend >= 0 ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="tabular mt-4 text-2xl font-extrabold text-ink-900">{value}</p>
      <p className="text-xs font-medium uppercase tracking-wide text-ink-500">{label}</p>
      {sub && <p className="mt-0.5 text-xs text-ink-500">{sub}</p>}
    </div>
  );
}

function FinanceRow({ label, value, up }: { label: string; value: string; up?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-ink-700">{label}</span>
      <span className={`tabular text-sm font-semibold ${up ? 'text-success' : 'text-ink-900'}`}>{value}</span>
    </div>
  );
}
