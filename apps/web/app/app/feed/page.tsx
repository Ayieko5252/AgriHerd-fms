import { PageHeader, PrimaryButton, StatStrip, DataTable, Badge, Panel, SampleNote } from '@/components/module-ui';

const stock = [
  ['Layer mash', '1.2 t', '11 days', <Badge key="s" tone="amber">Reorder</Badge>],
  ['Dairy meal', '3.4 t', '19 days', <Badge key="s" tone="green">OK</Badge>],
  ['Hay bales', '210 bales', '26 days', <Badge key="s" tone="green">OK</Badge>],
  ['Broiler starter', '0.4 t', '6 days', <Badge key="s" tone="red">Low</Badge>],
  ['Fish pellets', '0.9 t', '14 days', <Badge key="s" tone="green">OK</Badge>],
];

export default function FeedPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Resources"
        title="Feed & nutrition"
        subtitle="Inventory, days-of-cover, least-cost ration formulation and waste."
        action={<PrimaryButton formKey="feed">Record usage</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Feed cost (month)', value: 'KES 18,400' },
          { label: 'Days of cover', value: '11', hint: 'lowest item' },
          { label: 'Waste rate', value: '2.1%' },
          { label: 'Cost / L milk', value: 'KES 24' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DataTable columns={['Feed item', 'On hand', 'Days cover', 'Status']} rows={stock} />
        </div>
        <Panel title="AI ration optimizer">
          <p className="text-sm text-ink-500">
            Suggested least-cost dairy ration meeting energy + protein targets:
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex justify-between"><span className="text-ink-700">Dairy meal</span><span className="tabular font-semibold">6.0 kg</span></li>
            <li className="flex justify-between"><span className="text-ink-700">Hay</span><span className="tabular font-semibold">4.5 kg</span></li>
            <li className="flex justify-between"><span className="text-ink-700">Maize bran</span><span className="tabular font-semibold">1.5 kg</span></li>
            <li className="flex justify-between border-t border-line pt-2"><span className="font-semibold text-ink-900">Est. saving</span><span className="tabular font-bold text-brand-primary">KES 9/cow/day</span></li>
          </ul>
        </Panel>
      </div>
      <SampleNote>Sample data. Phase 5 delivers the feed model, nutrition profiles and the least-cost optimizer.</SampleNote>
    </div>
  );
}
