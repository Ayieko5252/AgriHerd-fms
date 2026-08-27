'use client';

import { useEffect, useState } from 'react';
import { Search, Plus, SlidersHorizontal, Download, X, Check, FileText, FileSpreadsheet } from 'lucide-react';
import { getForm, type FormField } from '@/lib/forms';

const GENERIC_FIELDS: FormField[] = [
  { name: 'name', label: 'Name / reference', required: true, full: true },
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'quantity', label: 'Quantity', type: 'number' },
  { name: 'notes', label: 'Notes', type: 'textarea', full: true },
];

/** Page title + subtitle + optional right-side action slot. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-primary">{eyebrow}</span>
        <h1 className="mt-1 text-2xl font-extrabold text-ink-900 md:text-3xl">{title}</h1>
        {subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/** Lightweight modal used by the action buttons. */
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-card border border-line bg-surface p-6 shadow-card" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink-900">{title}</h3>
          <button onClick={onClose} className="text-ink-500 hover:text-ink-900" aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/**
 * Primary action button — opens a modal whose fields are specific to what you're adding.
 * Pass `formKey` (module slug) to load the tailored schema from lib/forms; otherwise a
 * generic form is used. Ends in a saved-confirmation (persistence lands in the module's phase).
 */
export function PrimaryButton({ children, formKey, onSuccess }: { children: React.ReactNode; formKey?: string; onSuccess?: () => void }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const fields = getForm(formKey) ?? GENERIC_FIELDS;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const data: Record<string, any> = {};
      formData.forEach((value, key) => {
        data[key] = value;
      });

      let endpoint = '/api/animals';
      if (formKey === 'animals') {
        endpoint = '/api/animals';
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSaved(true);
        onSuccess?.();
      } else {
        alert('Failed to save. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      alert('Error submitting form');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => { setSaved(false); setOpen(true); }}
        className="inline-flex items-center gap-1.5 rounded-pill bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
      >
        <Plus className="h-4 w-4" /> {children}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={children}>
        {saved ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-accent-soft text-brand-primary">
              <Check className="h-6 w-6" />
            </span>
            <p className="mt-3 font-semibold text-ink-900">Saved ✓</p>
            <p className="mt-1 text-sm text-ink-500">Your record has been created and will appear immediately.</p>
            <button onClick={() => setOpen(false)} className="mt-4 rounded-pill bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Done</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-3">
              {fields.map((f) => (
                <FieldInput key={f.name} field={f} />
              ))}
            </div>
            <button type="submit" disabled={loading} className="mt-4 w-full rounded-pill bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
              {loading ? 'Saving…' : 'Save'}
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}

function FieldInput({ field }: { field: FormField }) {
  const cls =
    'w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/30';
  return (
    <label className={field.full ? 'col-span-2 block' : 'block'}>
      <span className="mb-1 block text-xs font-medium text-ink-700">
        {field.label}
        {field.unit ? <span className="text-ink-500"> ({field.unit})</span> : null}
      </span>
      {field.type === 'select' ? (
        <select className={cls} name={field.name} defaultValue="" required={field.required}>
          <option value="" disabled>Select…</option>
          {field.options?.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : field.type === 'textarea' ? (
        <textarea className={cls} name={field.name} rows={2} placeholder={field.placeholder} required={field.required} />
      ) : (
        <input className={cls} name={field.name} type={field.type ?? 'text'} placeholder={field.placeholder} required={field.required} />
      )}
    </label>
  );
}

/** Search + filter + export row. Filter toggles a chip row; Export opens a format modal. */
export function Toolbar({ placeholder }: { placeholder: string }) {
  const [q, setQ] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);

  return (
    <div className="mb-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-sm text-ink-900 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-accent/30"
          />
        </div>
        <button
          onClick={() => setShowFilters((s) => !s)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition ${showFilters ? 'border-brand-primary bg-brand-accent-soft text-brand-primary' : 'border-line bg-surface text-ink-700 hover:border-brand-primary'}`}
        >
          <SlidersHorizontal className="h-4 w-4" /> Filter
        </button>
        <button
          onClick={() => { setExporting(null); setExportOpen(true); }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-medium text-ink-700 hover:border-brand-primary"
        >
          <Download className="h-4 w-4" /> Export
        </button>
      </div>

      {showFilters && (
        <div className="mt-2 flex flex-wrap gap-2 rounded-xl border border-line bg-surface p-3">
          {['Species', 'Group', 'Status', 'Date range'].map((f) => (
            <button key={f} className="rounded-pill border border-line px-3 py-1 text-xs font-medium text-ink-700 hover:border-brand-primary hover:text-brand-primary">
              {f} +
            </button>
          ))}
        </div>
      )}
      {q && <p className="mt-2 text-xs text-ink-500">Filtering by “{q}” — live table filtering lands with the module&apos;s data layer.</p>}

      <Modal open={exportOpen} onClose={() => setExportOpen(false)} title="Export data">
        {exporting ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-accent-soft text-brand-primary"><Check className="h-6 w-6" /></span>
            <p className="mt-3 font-semibold text-ink-900">Preparing {exporting} export…</p>
            <p className="mt-1 text-sm text-ink-500">Server-side PDF/Excel/CSV generation is delivered in Phase 7.</p>
            <button onClick={() => setExportOpen(false)} className="mt-4 rounded-pill bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Done</button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {[['PDF', FileText], ['Excel', FileSpreadsheet], ['CSV', FileText]].map(([label, Icon]) => {
              const I = Icon as React.ComponentType<{ className?: string }>;
              return (
                <button key={label as string} onClick={() => setExporting(label as string)} className="flex flex-col items-center gap-2 rounded-xl border border-line px-3 py-4 text-sm font-semibold text-ink-700 hover:border-brand-primary hover:text-brand-primary">
                  <I className="h-6 w-6" /> {label as string}
                </button>
              );
            })}
          </div>
        )}
      </Modal>
    </div>
  );
}

/** Small KPI strip. */
export function StatStrip({ items }: { items: { label: string; value: string; hint?: string }[] }) {
  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="rounded-card border border-line bg-surface p-4 shadow-card">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-500">{s.label}</p>
          <p className="tabular mt-1 text-xl font-extrabold text-ink-900">{s.value}</p>
          {s.hint && <p className="text-xs text-ink-500">{s.hint}</p>}
        </div>
      ))}
    </div>
  );
}

const TONE: Record<string, string> = {
  green: 'bg-brand-accent-soft text-brand-primary',
  amber: 'bg-warning/10 text-warning',
  red: 'bg-danger/10 text-danger',
  blue: 'bg-info/10 text-info',
  slate: 'bg-line text-ink-700',
};

export function Badge({ children, tone = 'slate' }: { children: React.ReactNode; tone?: keyof typeof TONE }) {
  return <span className={`inline-block rounded-pill px-2.5 py-0.5 text-xs font-semibold ${TONE[tone]}`}>{children}</span>;
}

export function DataTable({ columns, rows }: { columns: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line bg-surface shadow-card">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-500">
            {columns.map((c) => (<th key={c} className="px-4 py-3 font-semibold">{c}</th>))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line/70 last:border-0 hover:bg-brand-accent-soft/30">
              {row.map((cell, j) => (<td key={j} className="px-4 py-3 text-ink-700">{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-card border border-line bg-surface p-5 shadow-card">
      <h2 className="mb-3 text-base font-bold text-ink-900">{title}</h2>
      {children}
    </div>
  );
}

export function SampleNote({ children }: { children: React.ReactNode }) {
  return <p className="mt-8 text-center text-xs text-ink-500">{children}</p>;
}
