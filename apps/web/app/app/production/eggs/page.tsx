import { PageHeader, PrimaryButton, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const records = [
  ['2026-08-10', 'Flock F-04', '186 trays', '87%', <Badge key="s" tone="green">Grade A</Badge>],
  ['2026-08-09', 'Flock F-04', '181 trays', '85%', <Badge key="s" tone="green">Grade A</Badge>],
  ['2026-08-08', 'Flock F-04', '179 trays', '84%', <Badge key="s" tone="amber">2% cracked</Badge>],
  ['2026-08-07', 'Flock F-04', '174 trays', '82%', <Badge key="s" tone="green">Grade A</Badge>],
];

export default function EggsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Production"
        title="Egg production"
        subtitle="Daily collection, lay rate and grading."
        action={<PrimaryButton formKey="production/eggs">Record collection</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Today', value: '186 trays', hint: '5,580 eggs' },
          { label: 'Lay rate', value: '87%' },
          { label: 'Flock size', value: '640 birds' },
          { label: 'Breakage', value: '0.8%' },
        ]}
      />
      <DataTable columns={['Date', 'Flock', 'Collected', 'Lay rate', 'Grade']} rows={records} />
      <SampleNote>Sample data. Phase 3 tracks lay curves, grading and feed-per-egg economics.</SampleNote>
    </div>
  );
}
