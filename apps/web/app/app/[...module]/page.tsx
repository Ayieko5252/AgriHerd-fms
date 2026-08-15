import { notFound } from 'next/navigation';
import { PageHeader, PrimaryButton, Toolbar, StatStrip, DataTable, Badge, Panel, SampleNote } from '@/components/module-ui';
import { MODULES, type Cell } from '@/lib/module-registry';

function renderCell(c: Cell, i: number): React.ReactNode {
  if (typeof c === 'string') return c;
  return <Badge key={i} tone={c.t}>{c.b}</Badge>;
}

export default function ModulePage({ params }: { params: { module: string[] } }) {
  const slug = params.module.join('/');
  const def = MODULES[slug];
  if (!def) notFound();

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow={def.eyebrow}
        title={def.title}
        subtitle={def.subtitle}
        action={def.actionLabel ? <PrimaryButton formKey={slug}>{def.actionLabel}</PrimaryButton> : undefined}
      />

      {def.stats && <StatStrip items={def.stats} />}
      {def.toolbar && <Toolbar placeholder={def.toolbar} />}

      {def.columns && def.rows && (
        <DataTable
          columns={def.columns}
          rows={def.rows.map((row) => row.map((cell, i) => renderCell(cell, i)))}
        />
      )}

      {def.cards && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {def.cards.map((card) => (
            <Panel key={card.h} title={card.h}>
              <ul className="flex flex-wrap gap-1.5">
                {card.items.map((it) => (
                  <li key={it} className="rounded-pill border border-line px-2.5 py-0.5 text-xs font-medium text-ink-700">
                    {it}
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </div>
      )}

      <SampleNote>{def.note}</SampleNote>
    </div>
  );
}
