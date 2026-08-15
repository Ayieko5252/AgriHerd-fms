import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, Panel, SampleNote } from '@/components/module-ui';

const events = [
  ['KE-DC-0301', 'Insemination (AI)', 'Sire: HF-Elite-21', '2026-05-02', <Badge key="s" tone="blue">Confirmed pregnant</Badge>],
  ['KE-DC-0288', 'Heat detected', 'Sensor + visual', '2026-08-09', <Badge key="s" tone="amber">Inseminate today</Badge>],
  ['KE-GT-0198', 'Natural mating', 'Buck: Boer-04', '2026-06-18', <Badge key="s" tone="blue">Pregnant</Badge>],
  ['KE-DC-0277', 'Pregnancy check', 'Vet ultrasound', '2026-07-30', <Badge key="s" tone="green">Positive</Badge>],
];

const calvings = [
  ['KE-DC-0301', '2026-08-14', '5 days', 'Herd B'],
  ['KE-DC-0255', '2026-08-16', '7 days', 'Herd A'],
  ['KE-GT-0198', '2026-08-19', '10 days', 'Pen 1'],
];

export default function BreedingPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Livestock"
        title="Breeding & reproduction"
        subtitle="Heat, insemination, pregnancy and AI-predicted calving dates."
        action={<PrimaryButton formKey="breeding">Log event</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Active pregnancies', value: '47' },
          { label: 'In heat now', value: '3', hint: 'act today' },
          { label: 'Conception rate', value: '68%', hint: 'last 90 days' },
          { label: 'Expected this week', value: '5', hint: 'calvings' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Toolbar placeholder="Search breeding events…" />
          <DataTable columns={['Animal', 'Event', 'Detail', 'Date', 'Status']} rows={events} />
        </div>
        <Panel title="Predicted calvings">
          <ul className="space-y-3">
            {calvings.map((c) => (
              <li key={c[0]} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold text-ink-900">{c[0]}</p>
                  <p className="text-xs text-ink-500">{c[3]} · {c[1]}</p>
                </div>
                <Badge tone="amber">in {c[2]}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <SampleNote>Sample data. Phase 2 builds estrus/insemination/pregnancy models + gestation-based calving prediction.</SampleNote>
    </div>
  );
}
