import { PageHeader, PrimaryButton, StatStrip, DataTable, Badge, SampleNote } from '@/components/module-ui';

const growth = [
  ['Batch B-22', 'Broilers', '1.9 kg', '42 g/day', '1.58', <Badge key="s" tone="green">On target</Badge>],
  ['Batch B-23', 'Broilers', '1.6 kg', '39 g/day', '1.64', <Badge key="s" tone="amber">Slightly behind</Badge>],
  ['Pen 1', 'Goats (Boer)', '54 kg', '110 g/day', '4.9', <Badge key="s" tone="green">On target</Badge>],
  ['Batch B-21', 'Broilers', '2.3 kg', '44 g/day', '1.55', <Badge key="s" tone="blue">Ready to sell</Badge>],
];

export default function MeatPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Production"
        title="Meat & growth"
        subtitle="Weight gain, feed-conversion ratio and slaughter planning."
        action={<PrimaryButton formKey="production/meat">Record weights</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Avg daily gain', value: '42 g', hint: 'broilers' },
          { label: 'Flock FCR', value: '1.62' },
          { label: 'Ready to sell', value: '1 batch' },
          { label: 'Projected yield', value: '2.1 t', hint: 'next 30 days' },
        ]}
      />
      <DataTable columns={['Batch / Group', 'Type', 'Avg weight', 'ADG', 'FCR', 'Status']} rows={growth} />
      <SampleNote>Sample data. Phase 3 adds growth curves, FCR trends, carcass yield and slaughter plans.</SampleNote>
    </div>
  );
}
