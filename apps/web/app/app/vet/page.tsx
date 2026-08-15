import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, Panel, SampleNote } from '@/components/module-ui';

const treatments = [
  ['KE-GT-0210', 'Pneumonia', 'Oxytetracycline', '2026-08-08', <Badge key="s" tone="amber">Day 2 of 5</Badge>],
  ['KE-DC-0277', 'Mastitis (mild)', 'Intramammary', '2026-08-06', <Badge key="s" tone="green">Recovered</Badge>],
  ['Flock F-04', 'Newcastle vaccine', 'LaSota', '2026-08-11', <Badge key="s" tone="blue">Scheduled</Badge>],
  ['Herd A', 'FMD vaccine', 'Trivalent', '2026-08-15', <Badge key="s" tone="blue">Scheduled</Badge>],
];

const upcoming = [
  ['Newcastle — Flock F-04', 'Tomorrow', '28 birds'],
  ['FMD — Herd A', 'in 5 days', '168 cattle'],
  ['Deworming — Pen 1', 'in 8 days', '120 goats'],
];

export default function VetPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Health"
        title="Veterinary"
        subtitle="Diseases, treatments, vaccinations, labs and quarantine."
        action={<PrimaryButton formKey="vet">New treatment</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Under treatment', value: '11' },
          { label: 'Vaccinations due', value: '3', hint: 'this week' },
          { label: 'In quarantine', value: '4' },
          { label: 'Mortality (30d)', value: '1.4%' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Toolbar placeholder="Search treatments, diseases…" />
          <DataTable columns={['Animal / Group', 'Condition', 'Treatment', 'Date', 'Status']} rows={treatments} />
        </div>
        <Panel title="Vaccination schedule">
          <ul className="space-y-3">
            {upcoming.map((u) => (
              <li key={u[0]} className="text-sm">
                <p className="font-semibold text-ink-900">{u[0]}</p>
                <p className="text-xs text-ink-500">{u[1]} · {u[2]}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <SampleNote>Sample data. Phase 4 adds the vaccination engine, medicine inventory (batch/expiry) and lab results.</SampleNote>
    </div>
  );
}
