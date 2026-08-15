import { PageHeader, PrimaryButton, StatStrip, DataTable, Panel, SampleNote } from '@/components/module-ui';

const records = [
  ['2026-08-10', 'Morning', '1,120 L', 'Herd A + B', '3.9% fat'],
  ['2026-08-09', 'Evening', '1,020 L', 'Herd A + B', '4.0% fat'],
  ['2026-08-09', 'Morning', '1,095 L', 'Herd A + B', '3.8% fat'],
  ['2026-08-08', 'Evening', '1,005 L', 'Herd A + B', '3.9% fat'],
];

const topCows = [
  ['KE-DC-0312', '31.4 L/day'],
  ['KE-DC-0288', '29.8 L/day'],
  ['KE-DC-0301', '27.1 L/day'],
  ['KE-DC-0255', '26.5 L/day'],
];

export default function MilkPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Production"
        title="Milk production"
        subtitle="Per-session yield, quality and per-cow performance."
        action={<PrimaryButton formKey="production/milk">Record milking</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Today', value: '2,140 L' },
          { label: 'Avg / cow / day', value: '20.4 L' },
          { label: '7-day avg', value: '2,088 L' },
          { label: 'Rejected', value: '0.3%', hint: 'quality fails' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DataTable columns={['Date', 'Session', 'Volume', 'Group', 'Quality']} rows={records} />
        </div>
        <Panel title="Top performers">
          <ul className="space-y-3">
            {topCows.map((c) => (
              <li key={c[0]} className="flex items-center justify-between text-sm">
                <span className="font-semibold text-ink-900">{c[0]}</span>
                <span className="tabular text-brand-primary">{c[1]}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <SampleNote>Sample data. Phase 3 stores milk records as TimescaleDB series with per-animal analytics.</SampleNote>
    </div>
  );
}
