import { PageHeader, PrimaryButton, StatStrip, DataTable, Badge, Panel, SampleNote } from '@/components/module-ui';

const txns = [
  ['2026-08-10', 'Milk sale — Dairy Co-op', 'Income', '+ KES 21,400', <Badge key="s" tone="green">Paid</Badge>],
  ['2026-08-09', 'Feed purchase — Unga Ltd', 'Expense', '− KES 8,900', <Badge key="s" tone="green">Paid</Badge>],
  ['2026-08-08', 'Egg sale — Market', 'Income', '+ KES 6,200', <Badge key="s" tone="green">Paid</Badge>],
  ['2026-08-07', 'Vet services', 'Expense', '− KES 3,100', <Badge key="s" tone="amber">Due</Badge>],
  ['2026-08-06', 'Goat sale (2 head)', 'Income', '+ KES 18,000', <Badge key="s" tone="green">Paid</Badge>],
];

export default function AccountingPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Commerce"
        title="Sales & finance"
        subtitle="Cash flow, P&L, invoicing and per-animal profitability."
        action={<PrimaryButton formKey="accounting">New transaction</PrimaryButton>}
      />
      <StatStrip
        items={[
          { label: 'Revenue (month)', value: 'KES 48,250' },
          { label: 'Expenses (month)', value: 'KES 31,900' },
          { label: 'Net profit', value: 'KES 16,350', hint: '+8.4% MoM' },
          { label: 'Receivables', value: 'KES 3,100', hint: '1 overdue' },
        ]}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DataTable columns={['Date', 'Description', 'Type', 'Amount', 'Status']} rows={txns} />
        </div>
        <Panel title="P&L snapshot">
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between"><span className="text-ink-700">Milk</span><span className="tabular font-semibold text-success">KES 29,800</span></li>
            <li className="flex justify-between"><span className="text-ink-700">Eggs</span><span className="tabular font-semibold text-success">KES 9,450</span></li>
            <li className="flex justify-between"><span className="text-ink-700">Livestock sales</span><span className="tabular font-semibold text-success">KES 9,000</span></li>
            <li className="flex justify-between border-t border-line pt-2"><span className="text-ink-700">Feed</span><span className="tabular font-semibold text-danger">− KES 18,400</span></li>
            <li className="flex justify-between"><span className="text-ink-700">Labour</span><span className="tabular font-semibold text-danger">− KES 8,500</span></li>
            <li className="flex justify-between"><span className="text-ink-700">Health & other</span><span className="tabular font-semibold text-danger">− KES 5,000</span></li>
            <li className="flex justify-between border-t border-line pt-2"><span className="font-bold text-ink-900">Net</span><span className="tabular font-bold text-brand-primary">KES 16,350</span></li>
          </ul>
        </Panel>
      </div>
      <SampleNote>Sample data. Phase 6 builds the chart of accounts, invoicing, budgets, loans and ROI/IRR/NPV.</SampleNote>
    </div>
  );
}
