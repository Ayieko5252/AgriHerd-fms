import {
  Activity,
  BadgeCheck,
  Baby,
  Boxes,
  CircleDollarSign,
  Cpu,
  Egg,
  HeartPulse,
  Leaf,
  LineChart,
  MapPinned,
  Milk,
  Sprout,
  Stethoscope,
  Tractor,
  Wheat,
  Users,
  ArrowRight,
  Check,
} from 'lucide-react';

const FEATURES = [
  { icon: Sprout, title: 'Animal registry & 360° profiles', body: 'RFID/QR identity, lineage, weight history, photos and a full life timeline for every animal.' },
  { icon: Baby, title: 'Breeding & reproduction', body: 'Heat detection, insemination, pregnancy tracking and AI-predicted calving dates.' },
  { icon: Milk, title: 'Production tracking', body: 'Milk, eggs, meat, fiber, honey and aquaculture — data-driven per species.' },
  { icon: HeartPulse, title: 'Health & biosecurity', body: 'Vaccination schedules, treatments, quarantine and outbreak management.' },
  { icon: Boxes, title: 'Feed & inventory', body: 'Least-cost ration formulation, stock, waste and days-of-cover at a glance.' },
  { icon: CircleDollarSign, title: 'Sales & accounting', body: 'Invoicing, cash flow, P&L and ROI/IRR/NPV — know your margin per animal.' },
  { icon: Cpu, title: 'IoT & sensors', body: 'Collars, scales, water and climate sensors stream live into alerts.' },
  { icon: LineChart, title: 'AI insights & forecasting', body: 'Disease risk, yield forecasts and a natural-language assistant over your data.' },
];

const STATS = [
  { value: '10×', label: 'faster than spreadsheets' },
  { value: 'Any', label: 'species, one core' },
  { value: '24/7', label: 'AI + IoT monitoring' },
  { value: '100%', label: 'birth-to-sale coverage' },
];

const PAINS = [
  'Records scattered across notebooks, WhatsApp and Excel',
  'Missed vaccinations, heats and due dates',
  'No idea which animals actually make or lose money',
  'Feed waste and stockouts you only notice too late',
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-wash-gradient">
      {/* Nav */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-primary text-white">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold text-ink-900">AgriHerd</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-ink-700 md:flex">
          <a href="#features" className="hover:text-brand-primary">Solutions</a>
          <a href="#audience" className="hover:text-brand-primary">Who it&apos;s for</a>
          <a href="#" className="hover:text-brand-primary">Pricing</a>
          <a href="#" className="hover:text-brand-primary">About</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="/app/dashboard"
            className="inline-flex items-center gap-1.5 rounded-pill bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            Open app <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-10 text-center md:pt-16">
        <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-primary">
          <BadgeCheck className="h-3.5 w-3.5" /> AI · IoT · Multi-species
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-ink-900 md:text-5xl">
          Run your farm <span className="text-brand-accent">10× smarter</span>,<br className="hidden md:block" /> from birth to sale.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-500">
          AgriHerd digitizes livestock and aquaculture — breeding, production, health, feed, finance,
          IoT and AI — on one platform that adapts to <em>any</em> species you raise.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/app/dashboard" className="inline-flex items-center gap-2 rounded-pill bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700">
            Open the app <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#features" className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-6 py-3 text-sm font-semibold text-ink-700 transition hover:border-brand-primary hover:text-brand-primary">
            See the platform
          </a>
        </div>

        {/* Pain-point checklist */}
        <div className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          {PAINS.map((p) => (
            <div key={p} className="flex items-start gap-3 rounded-card border border-line bg-white/80 p-4 text-left shadow-card">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
              <span className="text-sm text-ink-700">{p}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="tabular text-4xl font-extrabold text-brand-primary">{s.value}</div>
              <div className="mt-1 text-sm text-ink-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-primary">
            Platform solutions
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 md:text-4xl">
            Everything a farm needs, in one place
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-ink-500">
            Modular by design — turn on only what you run today, add species and modules as you grow.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-card border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-accent-soft text-brand-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-ink-900">{f.title}</h3>
              <p className="mt-2 text-sm text-ink-500">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dual-audience split */}
      <section id="audience" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-card border border-line bg-white p-8 shadow-card">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-accent-soft text-brand-primary">
              <Tractor className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-ink-900">I run a farm</h3>
            <p className="mt-2 text-sm text-ink-500">
              Operators, managers and staff: manage animals, production, health, feed and finances —
              with AI alerts that tell you what needs attention today.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-700">
              {['Multi-farm & multi-species', 'Offline-first mobile with QR/RFID scanning', 'Role-based access for your whole team'].map((i) => (
                <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-accent" />{i}</li>
              ))}
            </ul>
            <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-700">
              Explore for farmers <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-card border border-line bg-earth-soil p-8 text-white shadow-card">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-white">
              <Users className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-extrabold text-white">I&apos;m a vet, buyer or supplier</h3>
            <p className="mt-2 text-sm text-white/80">
              Connect through the marketplace: offer veterinary care, buy livestock and produce,
              supply feed and equipment, or finance farms — all in one network.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              {['Verified farm & animal records', 'Direct marketplace listings', 'Health & traceability data you can trust'].map((i) => (
                <li key={i} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-accent" />{i}</li>
              ))}
            </ul>
            <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-accent">
              Explore for partners <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Species strip */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-8 text-ink-500">
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-500">One core, every species</span>
          {[
            [Milk, 'Dairy'], [Egg, 'Poultry'], [Wheat, 'Livestock'], [Activity, 'Aquaculture'],
            [Leaf, 'Apiary'], [Stethoscope, 'Research'], [MapPinned, 'Cooperatives'],
          ].map(([Icon, label]) => {
            const I = Icon as typeof Leaf;
            return (
              <span key={label as string} className="inline-flex items-center gap-2 text-sm font-medium">
                <I className="h-4 w-4 text-brand-primary" /> {label as string}
              </span>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-card bg-brand-primary px-8 py-14 text-center shadow-card">
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            Start managing your farm the smart way
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Free to start. No card required. Bring one animal or a hundred thousand.
          </p>
          <a href="/app/dashboard" className="mt-8 inline-flex items-center gap-2 rounded-pill bg-white px-6 py-3 text-sm font-semibold text-brand-primary transition hover:bg-brand-accent-soft">
            Open the app <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-ink-500 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-primary text-white">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-bold text-ink-900">AgriHerd</span>
          </div>
          <p>© 2026 AgriHerd. Farm management for everyone.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-primary">Privacy</a>
            <a href="#" className="hover:text-brand-primary">Terms</a>
            <a href="#" className="hover:text-brand-primary">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
