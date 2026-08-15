import { PageHeader, PrimaryButton, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const visitors = [
  ['2026-08-10 08:12', 'Dr. Otieno (Vet)', 'Vehicle KDA 221X', <Badge key="s" tone="green">Disinfected</Badge>],
  ['2026-08-09 14:40', 'Feed delivery', 'Truck KBZ 909P', <Badge key="s" tone="green">Disinfected</Badge>],
  ['2026-08-09 09:05', 'Buyer inspection', 'On foot', <Badge key="s" tone="amber">PPE issued</Badge>],
  ['2026-08-08 16:20', 'Extension officer', 'Motorcycle', <Badge key="s" tone="green">Disinfected</Badge>],
];

export default function BiosecurityPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Health"
        title="Biosecurity"
        subtitle="Visitor and vehicle logs, disinfection, outbreak readiness."
        action={<PrimaryButton formKey="biosecurity">Log visitor</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Visitors today', value: '3' },
          { label: 'Disinfection rate', value: '96%' },
          { label: 'Active outbreaks', value: '0', hint: 'all clear' },
          { label: 'Zones locked', value: '1', hint: 'Pen 3 (treatment)' },
        ]}
      />
      <DataTable columns={['Time', 'Visitor', 'Access', 'Biosecurity']} rows={visitors} />
      <SampleNote>Sample data. Phase 4 adds vehicle disinfection tracking and outbreak management workflows.</SampleNote>
    </div>
  );
}
