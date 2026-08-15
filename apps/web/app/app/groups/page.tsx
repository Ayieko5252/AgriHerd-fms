import { PageHeader, PrimaryButton, Badge, SampleNote } from '@/components/module-ui';
import { PawPrint } from 'lucide-react';

const groups = [
  { name: 'Herd A', kind: 'Dairy herd', count: 168, location: 'Barn 1', health: 'green' as const },
  { name: 'Herd B', kind: 'Dairy herd', count: 144, location: 'Barn 2', health: 'green' as const },
  { name: 'Flock F-04', kind: 'Layer flock', count: 640, location: 'Coop C', health: 'amber' as const },
  { name: 'Pen 1', kind: 'Goat pen', count: 120, location: 'Field E', health: 'green' as const },
  { name: 'Pen 3', kind: 'Goat pen', count: 90, location: 'Field E', health: 'red' as const },
  { name: 'Pond 2', kind: 'Tilapia pond', count: 122, location: 'Water block', health: 'amber' as const },
];

export default function GroupsPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Livestock"
        title="Groups & batches"
        subtitle="Herds, flocks, pens and ponds — grouping adapts to each species."
        action={<PrimaryButton formKey="groups">New group</PrimaryButton>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.name} className="rounded-card border border-line bg-surface p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-accent-soft text-brand-primary">
                <PawPrint className="h-5 w-5" />
              </span>
              <Badge tone={g.health}>{g.health === 'green' ? 'Healthy' : g.health === 'amber' ? 'Watch' : 'Alert'}</Badge>
            </div>
            <h3 className="mt-3 text-base font-bold text-ink-900">{g.name}</h3>
            <p className="text-xs text-ink-500">{g.kind} · {g.location}</p>
            <p className="tabular mt-3 text-2xl font-extrabold text-ink-900">{g.count}</p>
            <p className="text-xs text-ink-500">animals</p>
          </div>
        ))}
      </div>
      <SampleNote>Sample groups. Phase 1 makes these dynamic per species (herd/flock/pen/pond/hive/colony).</SampleNote>
    </div>
  );
}
