import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const items = [
  ['Oxytetracycline 100ml', 'Medicine', '18 vials', 'exp 2027-03', <Badge key="s" tone="green">OK</Badge>],
  ['Newcastle vaccine', 'Medicine', '2 vials', 'exp 2026-09', <Badge key="s" tone="amber">Expiring</Badge>],
  ['Ear tags', 'Consumable', '340', '—', <Badge key="s" tone="green">OK</Badge>],
  ['Diesel', 'Fuel', '120 L', '—', <Badge key="s" tone="red">Low</Badge>],
  ['Milking liners', 'Spare', '6 sets', '—', <Badge key="s" tone="green">OK</Badge>],
];

export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Resources"
        title="Inventory"
        subtitle="Medicine, equipment, spares, fuel, packaging and consumables."
        action={<PrimaryButton formKey="inventory">Add item</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'SKUs tracked', value: '86' },
          { label: 'Below reorder', value: '7' },
          { label: 'Expiring < 30d', value: '2' },
          { label: 'Stock value', value: 'KES 214,000' },
        ]}
      />
      <Toolbar placeholder="Search inventory…" />
      <DataTable columns={['Item', 'Category', 'On hand', 'Expiry', 'Status']} rows={items} />
      <SampleNote>Sample data. Phase 5 adds stock movements, batch/expiry tracking and reorder automation.</SampleNote>
    </div>
  );
}
