import { PageHeader, StatStrip, Panel, Badge, SampleNote } from '@/components/module-ui';

const benchmarks = [
  { metric: 'Milk / cow / day', you: 20.4, bench: 18.0, unit: 'L', good: true },
  { metric: 'Lay rate', you: 87, bench: 82, unit: '%', good: true },
  { metric: 'Feed conversion (FCR)', you: 1.62, bench: 1.7, unit: '', good: true },
  { metric: 'Mortality', you: 1.4, bench: 2.2, unit: '%', good: true },
  { metric: 'Cost / L milk', you: 24, bench: 22, unit: 'KES', good: false },
];

const revenueByMonth = [
  { m: 'Mar', v: 39 }, { m: 'Apr', v: 41 }, { m: 'May', v: 44 },
  { m: 'Jun', v: 43 }, { m: 'Jul', v: 46 }, { m: 'Aug', v: 48 },
];

export default function AnalyticsPage() {
  const max = Math.max(...revenueByMonth.map((r) => r.v));
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Insights" title="Analytics & benchmarking" subtitle="How your farm performs — and how it compares to peers." />
      <StatStrip
        items={[
          { label: 'Revenue (6m)', value: 'KES 261k' },
          { label: 'Profit margin', value: '34%' },
          { label: 'Productivity index', value: '112', hint: 'vs 100 baseline' },
          { label: 'Best month', value: 'Aug' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Revenue trend (KES '000)">
          <div className="flex h-40 items-end gap-3">
            {revenueByMonth.map((r) => (
              <div key={r.m} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-md bg-brand-primary/85" style={{ height: `${(r.v / max) * 100}%` }} title={`${r.m}: ${r.v}k`} />
                <span className="text-[10px] text-ink-500">{r.m}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Benchmark vs peers">
          <ul className="space-y-3">
            {benchmarks.map((b) => (
              <li key={b.metric}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-700">{b.metric}</span>
                  <span className="tabular font-semibold text-ink-900">
                    {b.you}{b.unit} <Badge tone={b.good ? 'green' : 'amber'}>peer {b.bench}{b.unit}</Badge>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <SampleNote>Sample data. Phase 7 delivers BI dashboards, cohort benchmarking and the scheduled report engine.</SampleNote>
    </div>
  );
}
