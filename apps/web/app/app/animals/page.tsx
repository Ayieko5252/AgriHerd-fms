import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const animals = [
  ['KE-DC-0312', 'Dairy Cattle', 'Holstein-Friesian', 'Herd A', '512 kg', '4y 2m', <Badge key="s" tone="green">Healthy</Badge>],
  ['KE-DC-0288', 'Dairy Cattle', 'Ayrshire', 'Herd A', '486 kg', '5y 1m', <Badge key="s" tone="amber">Due vaccine</Badge>],
  ['KE-LP-1140', 'Layer Poultry', 'ISA Brown', 'Flock F-04', '1.9 kg', '11m', <Badge key="s" tone="green">Healthy</Badge>],
  ['KE-GT-0210', 'Goat', 'Galla', 'Pen 3', '38 kg', '2y 6m', <Badge key="s" tone="red">Under treatment</Badge>],
  ['KE-DC-0301', 'Dairy Cattle', 'Jersey', 'Herd B', '398 kg', '3y 4m', <Badge key="s" tone="blue">Pregnant</Badge>],
  ['KE-TL-0450', 'Tilapia', 'GIFT strain', 'Pond 2', '0.42 kg', '5m', <Badge key="s" tone="green">Healthy</Badge>],
  ['KE-GT-0198', 'Goat', 'Boer', 'Pen 1', '54 kg', '3y 0m', <Badge key="s" tone="green">Healthy</Badge>],
];

export default function AnimalsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Livestock"
        title="Animal registry"
        subtitle="Every animal, identity to timeline — across all species."
        action={<PrimaryButton formKey="animals">Register animal</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Total animals', value: '1,284', hint: '4 species' },
          { label: 'Healthy', value: '1,231', hint: '95.9%' },
          { label: 'Under treatment', value: '11' },
          { label: 'Pregnant', value: '47' },
        ]}
      />
      <Toolbar placeholder="Search by tag, breed, group…" />
      <DataTable
        columns={['Tag / RFID', 'Species', 'Breed', 'Group', 'Weight', 'Age', 'Status']}
        rows={animals}
      />
      <SampleNote>
        Sample records. Phase 1 wires this to the Animal model (RFID/QR identity, pedigree, weight
        history, photos, GPS) with CSV bulk import.
      </SampleNote>
    </div>
  );
}
