import { PageHeader, Badge, Panel, SampleNote } from '@/components/module-ui';

const parcels = [
  { name: 'Barn 1 (Dairy)', type: 'Structure', tone: 'green' as const },
  { name: 'Coop C (Layers)', type: 'Structure', tone: 'green' as const },
  { name: 'Pasture E', type: 'Grazing', tone: 'blue' as const },
  { name: 'Pond block', type: 'Aquaculture', tone: 'blue' as const },
  { name: 'Pen 3', type: 'Quarantine', tone: 'red' as const },
];

export default function MapPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader eyebrow="Insights" title="Farm map (GIS)" subtitle="Boundaries, barns, pens, pastures, water and irrigation." />
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Stylized schematic map */}
        <div className="rounded-card border border-line bg-surface p-4 shadow-card lg:col-span-2">
          <svg viewBox="0 0 400 260" className="h-auto w-full rounded-xl" role="img" aria-label="Schematic farm map">
            <rect x="0" y="0" width="400" height="260" fill="#F1F8F1" />
            <rect x="20" y="20" width="360" height="220" fill="none" stroke="#16803C" strokeWidth="2" strokeDasharray="6 4" />
            <rect x="40" y="40" width="90" height="60" rx="6" fill="#16803C" opacity="0.85" />
            <text x="85" y="75" fontSize="10" fill="#fff" textAnchor="middle">Barn 1</text>
            <rect x="150" y="40" width="90" height="60" rx="6" fill="#22C55E" opacity="0.85" />
            <text x="195" y="75" fontSize="10" fill="#fff" textAnchor="middle">Coop C</text>
            <rect x="260" y="40" width="100" height="90" rx="6" fill="#2563EB" opacity="0.25" stroke="#2563EB" />
            <text x="310" y="90" fontSize="10" fill="#2563EB" textAnchor="middle">Ponds</text>
            <rect x="40" y="130" width="200" height="90" rx="6" fill="#E9B949" opacity="0.25" stroke="#C2703D" />
            <text x="140" y="180" fontSize="11" fill="#7C4A21" textAnchor="middle">Pasture E</text>
            <rect x="260" y="150" width="100" height="70" rx="6" fill="#DC2626" opacity="0.18" stroke="#DC2626" />
            <text x="310" y="190" fontSize="10" fill="#DC2626" textAnchor="middle">Pen 3 · quarantine</text>
          </svg>
        </div>
        <Panel title="Map features">
          <ul className="space-y-3">
            {parcels.map((p) => (
              <li key={p.name} className="flex items-center justify-between text-sm">
                <span className="text-ink-700">{p.name}</span>
                <Badge tone={p.tone}>{p.type}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <SampleNote>Schematic placeholder. Phase 7 uses PostGIS GeoJSON boundaries with real satellite/drone layers.</SampleNote>
    </div>
  );
}
