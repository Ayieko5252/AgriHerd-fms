import { PageHeader, PrimaryButton, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const devices = [
  ['Smart collar · KE-DC-0312', 'Rumination + activity', '78 rum/min', <Badge key="s" tone="green">Online</Badge>],
  ['Water sensor · Pond 2', 'DO / pH / temp', 'DO 5.1 mg/L', <Badge key="s" tone="amber">Low DO</Badge>],
  ['Smart scale · Batch B-22', 'Weight', '1.9 kg avg', <Badge key="s" tone="green">Online</Badge>],
  ['Climate · Coop C', 'Temp / humidity', '26°C · 61%', <Badge key="s" tone="green">Online</Badge>],
  ['RFID reader · Gate 1', 'Animal movement', '—', <Badge key="s" tone="red">Offline</Badge>],
];

export default function IotPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Platform"
        title="IoT devices"
        subtitle="Collars, sensors, scales, cameras and readers — live telemetry and alerts."
        action={<PrimaryButton>Pair device</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Devices', value: '42' },
          { label: 'Online', value: '40', hint: '95%' },
          { label: 'Active alerts', value: '2' },
          { label: 'Readings / day', value: '61k' },
        ]}
      />
      <DataTable columns={['Device', 'Type', 'Latest reading', 'Status']} rows={devices} />
      <SampleNote>Sample data. Phase 9 builds MQTT/HTTP ingestion → TimescaleDB → the alert rules engine.</SampleNote>
    </div>
  );
}
