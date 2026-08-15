/**
 * Data-driven registry for modules rendered by the /app/[...module] catch-all route.
 * Rich, custom modules (dashboard, animals, ai-assistant, feed, analytics, map, and the
 * production/health pages) have their own explicit routes and are NOT here.
 *
 * This gives the remaining blueprint modules a real, populated, consistent page so the
 * whole 40-module architecture is present and navigable. Cells that are objects render
 * as status badges. `note` states which phase makes the module live.
 */

export type Tone = 'green' | 'amber' | 'red' | 'blue' | 'slate';
export type Cell = string | { b: string; t: Tone };

export interface StatDef {
  label: string;
  value: string;
  hint?: string;
}
export interface CardDef {
  h: string;
  items: string[];
}
export interface ModuleDef {
  eyebrow: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
  toolbar?: string;
  stats?: StatDef[];
  columns?: string[];
  rows?: Cell[][];
  cards?: CardDef[];
  note: string;
}

export const MODULES: Record<string, ModuleDef> = {
  // ── Core operations ──────────────────────────────────────────────────────
  species: {
    eyebrow: 'Core operations',
    title: 'Species',
    subtitle: 'One data-driven core supports every livestock category — add more as metadata.',
    actionLabel: 'Add species profile',
    stats: [
      { label: 'Categories', value: '10' },
      { label: 'Species supported', value: '60+' },
      { label: 'Active on your farm', value: '4' },
      { label: 'Custom attributes', value: 'Unlimited' },
    ],
    cards: [
      { h: 'Large animals', items: ['Dairy cattle', 'Beef cattle', 'Buffalo', 'Yak', 'Camel', 'Horse', 'Donkey', 'Mule', 'Bison'] },
      { h: 'Small ruminants', items: ['Goat', 'Sheep'] },
      { h: 'Swine', items: ['Pig', 'Wild boar'] },
      { h: 'Poultry', items: ['Chicken', 'Duck', 'Goose', 'Turkey', 'Quail', 'Guinea fowl', 'Ostrich', 'Emu', 'Pigeon', 'Peacock', 'Pheasant'] },
      { h: 'Aquaculture', items: ['Tilapia', 'Catfish', 'Trout', 'Salmon', 'Carp', 'Koi', 'Shrimp', 'Prawns', 'Crabs', 'Lobsters', 'Mussels', 'Oysters'] },
      { h: 'Rabbits', items: ['Rabbits'] },
      { h: 'Bees', items: ['Honey bees', 'Stingless bees'] },
      { h: 'Snails', items: ['Giant African Snail', 'Escargot'] },
      { h: 'Insects', items: ['Black Soldier Fly', 'Silkworm', 'Mealworm', 'Crickets', 'Grasshoppers'] },
      { h: 'Exotic farming', items: ['Crocodile', 'Alligator', 'Frog', 'Turtle', 'Deer', 'Antelope', 'Alpaca', 'Llama'] },
    ],
    note: 'Species are added as SpeciesProfile metadata (Phase 1) — never by editing core code.',
  },
  pasture: {
    eyebrow: 'Core operations',
    title: 'Pasture management',
    subtitle: 'Grazing zones, rotation, grass cover, soil and carrying capacity.',
    actionLabel: 'Log rotation',
    stats: [
      { label: 'Paddocks', value: '8' },
      { label: 'Grazable now', value: '5' },
      { label: 'Avg grass height', value: '14 cm' },
      { label: 'Carrying capacity', value: '1.8 LU/ha' },
    ],
    columns: ['Paddock', 'Grass height', 'Rest days', 'Status'],
    rows: [
      ['Paddock E1', '18 cm', '0', { b: 'Grazing now', t: 'green' }],
      ['Paddock E2', '9 cm', '12', { b: 'Resting', t: 'amber' }],
      ['Paddock W1', '22 cm', '0', { b: 'Ready', t: 'green' }],
      ['Paddock W2', '5 cm', '21', { b: 'Overgrazed', t: 'red' }],
    ],
    note: 'Phase 7 adds rotation planning, NDVI grass cover and irrigation scheduling.',
  },
  farms: {
    eyebrow: 'Core operations',
    title: 'Multi-farm',
    subtitle: 'Unlimited farms and branches with centralized, regional reporting.',
    actionLabel: 'Add farm',
    stats: [
      { label: 'Farms', value: '3' },
      { label: 'Total animals', value: '1,284' },
      { label: 'Regions', value: '2' },
      { label: 'Managers', value: '3' },
    ],
    columns: ['Farm', 'Location', 'Animals', 'Manager', 'Health'],
    rows: [
      ['Main Farm', 'Nakuru', '842', 'Grace Wanjiru', { b: 'Healthy', t: 'green' }],
      ['North Branch', 'Eldoret', '312', 'Peter Kamau', { b: 'Healthy', t: 'green' }],
      ['Lakeside Aqua', 'Kisumu', '130', 'Mary Achieng', { b: 'Watch', t: 'amber' }],
    ],
    note: 'Multi-tenancy is built (Phase 0). Phase 6+ adds cross-farm consolidated reporting.',
  },

  // ── Production / reproduction ────────────────────────────────────────────
  pregnancy: {
    eyebrow: 'Production',
    title: 'Pregnancy',
    subtitle: 'Gestation age, due dates, risk scoring and scan history.',
    actionLabel: 'Record scan',
    stats: [
      { label: 'Active pregnancies', value: '47' },
      { label: 'Due this month', value: '12' },
      { label: 'High-risk', value: '2' },
      { label: 'Losses (90d)', value: '1.1%' },
    ],
    columns: ['Animal', 'Gestation age', 'Due date', 'Last scan', 'Risk'],
    rows: [
      ['KE-DC-0301', '248 days', '2026-08-14', 'OK', { b: 'Low', t: 'green' }],
      ['KE-DC-0255', '240 days', '2026-08-16', 'OK', { b: 'Low', t: 'green' }],
      ['KE-GT-0198', '138 days', '2026-08-19', 'Twins', { b: 'Watch', t: 'amber' }],
      ['KE-DC-0233', '210 days', '2026-09-05', 'Low BCS', { b: 'High', t: 'red' }],
    ],
    note: 'Phase 2 builds gestation tracking, ultrasound records and calving-risk prediction.',
  },
  births: {
    eyebrow: 'Production',
    title: 'Births & hatching',
    subtitle: 'Calving, kidding, farrowing, lambing and hatching records.',
    actionLabel: 'Record birth',
    stats: [
      { label: 'Births (30d)', value: '18' },
      { label: 'Survival rate', value: '96%' },
      { label: 'Twins/triplets', value: '4' },
      { label: 'Avg birth weight', value: '34 kg' },
    ],
    columns: ['Date', 'Dam', 'Sire', 'Offspring', 'Weight', 'Outcome'],
    rows: [
      ['2026-08-08', 'KE-DC-0212', 'HF-Elite-21', '1 heifer', '38 kg', { b: 'Healthy', t: 'green' }],
      ['2026-08-05', 'KE-GT-0140', 'Boer-04', '2 kids', '3.2 kg', { b: 'Healthy', t: 'green' }],
      ['2026-08-02', 'KE-DC-0198', 'AY-Sire-08', '1 bull', '41 kg', { b: 'Assisted', t: 'amber' }],
    ],
    note: 'Phase 2 captures complications, colostrum, defects and offspring linkage to the registry.',
  },
  weight: {
    eyebrow: 'Production',
    title: 'Weight tracking',
    subtitle: 'Daily/weekly gain, growth curves and target weights.',
    actionLabel: 'Record weights',
    stats: [
      { label: 'Weighings (7d)', value: '312' },
      { label: 'Avg daily gain', value: '0.8 kg' },
      { label: 'Behind target', value: '23' },
      { label: 'Ready to sell', value: '41' },
    ],
    columns: ['Animal / Batch', 'Current', 'ADG', 'Target', 'Status'],
    rows: [
      ['Batch B-21', '2.3 kg', '44 g/d', '2.2 kg', { b: 'Above target', t: 'green' }],
      ['KE-GT-0198', '54 kg', '110 g/d', '55 kg', { b: 'On track', t: 'green' }],
      ['Batch B-23', '1.6 kg', '39 g/d', '1.8 kg', { b: 'Behind', t: 'amber' }],
    ],
    note: 'Phase 3 adds growth curves, smart-scale ingestion and per-breed target bands.',
  },
  genetics: {
    eyebrow: 'Production',
    title: 'Genetics',
    subtitle: 'Pedigree, inbreeding coefficients, EBVs and genomic records.',
    actionLabel: 'Add DNA record',
    stats: [
      { label: 'Pedigreed animals', value: '640' },
      { label: 'Avg inbreeding', value: '3.2%' },
      { label: 'Genomic-tested', value: '58' },
      { label: 'Elite sires', value: '6' },
    ],
    columns: ['Animal', 'Sire', 'Dam', 'Inbreeding', 'Milk EBV'],
    rows: [
      ['KE-DC-0312', 'HF-Elite-21', 'KE-DC-0104', '2.1%', { b: '+412 kg', t: 'green' }],
      ['KE-DC-0301', 'AY-Sire-08', 'KE-DC-0088', '4.8%', { b: '+180 kg', t: 'amber' }],
      ['KE-GT-0198', 'Boer-04', 'KE-GT-0051', '1.0%', { b: 'n/a', t: 'slate' }],
    ],
    note: 'Phase 2/9 add pedigree graphs, inbreeding checks and genomic breeding values.',
  },

  // ── Health & welfare ─────────────────────────────────────────────────────
  medicine: {
    eyebrow: 'Health & welfare',
    title: 'Medicine inventory',
    subtitle: 'Drug stock, batches, expiry, suppliers and cost.',
    actionLabel: 'Add medicine',
    toolbar: 'Search medicines…',
    stats: [
      { label: 'SKUs', value: '34' },
      { label: 'Expiring < 30d', value: '2' },
      { label: 'Out of stock', value: '1' },
      { label: 'Stock value', value: 'KES 84,000' },
    ],
    columns: ['Drug', 'Batch', 'Expiry', 'Stock', 'Status'],
    rows: [
      ['Oxytetracycline 100ml', 'OT-2291', '2027-03', '18 vials', { b: 'OK', t: 'green' }],
      ['Newcastle vaccine', 'NC-0912', '2026-09', '2 vials', { b: 'Expiring', t: 'amber' }],
      ['Ivermectin', 'IV-1120', '2027-01', '0', { b: 'Out of stock', t: 'red' }],
    ],
    note: 'Phase 4 links medicine batches to treatments with withdrawal-period tracking.',
  },
  telemedicine: {
    eyebrow: 'Health & welfare',
    title: 'Veterinary telemedicine',
    subtitle: 'Video/chat vet consults with image upload and AI triage.',
    actionLabel: 'Start consult',
    stats: [
      { label: 'Consults (30d)', value: '9' },
      { label: 'Avg response', value: '18 min' },
      { label: 'Open cases', value: '2' },
      { label: 'Vets on call', value: '3' },
    ],
    columns: ['Case', 'Animal', 'Vet', 'Mode', 'Status'],
    rows: [
      ['#204 Lameness', 'KE-DC-0277', 'Dr. Otieno', 'Video', { b: 'Resolved', t: 'green' }],
      ['#205 Skin lesion', 'KE-GT-0210', 'Dr. Otieno', 'Chat + photo', { b: 'In progress', t: 'amber' }],
      ['#206 Low intake', 'Herd A', 'AI triage', 'Async', { b: 'Awaiting vet', t: 'blue' }],
    ],
    note: 'Phase 10 delivers video consults, image upload and AI-assisted diagnosis.',
  },
  mortality: {
    eyebrow: 'Health & welfare',
    title: 'Mortality',
    subtitle: 'Cause, age, necropsy, disposal — with AI trend detection.',
    actionLabel: 'Record mortality',
    stats: [
      { label: 'Deaths (30d)', value: '18' },
      { label: 'Mortality rate', value: '1.4%' },
      { label: 'Preventable', value: '5' },
      { label: 'Necropsies', value: '3' },
    ],
    columns: ['Date', 'Animal', 'Species', 'Cause', 'Action'],
    rows: [
      ['2026-08-07', 'KE-LP-0912', 'Poultry', 'Heat stress', { b: 'Ventilation fix', t: 'amber' }],
      ['2026-08-03', 'KE-GT-0177', 'Goat', 'Pneumonia', { b: 'Necropsy done', t: 'blue' }],
      ['2026-07-29', 'KE-TL-0330', 'Tilapia', 'Low DO', { b: 'Aeration added', t: 'amber' }],
    ],
    note: 'Phase 4 adds necropsy records, disposal logging and AI cluster/trend alerts.',
  },

  // ── Resources ────────────────────────────────────────────────────────────
  machinery: {
    eyebrow: 'Resources',
    title: 'Machinery',
    subtitle: 'Tractors, milking machines, mixers, pumps, generators + maintenance.',
    actionLabel: 'Add asset',
    stats: [
      { label: 'Assets', value: '14' },
      { label: 'Service due', value: '3' },
      { label: 'Down', value: '1' },
      { label: 'Uptime', value: '93%' },
    ],
    columns: ['Asset', 'Type', 'Hours', 'Next service', 'Status'],
    rows: [
      ['Tractor MF-240', 'Tractor', '1,820 h', 'in 40 h', { b: 'Running', t: 'green' }],
      ['Milking machine', 'Dairy', '—', 'in 5 days', { b: 'Running', t: 'green' }],
      ['Feed mixer', 'Feed', '620 h', 'Overdue', { b: 'Down', t: 'red' }],
      ['Borehole pump', 'Water', '—', 'in 12 days', { b: 'Running', t: 'green' }],
    ],
    note: 'Phase 5 adds preventive maintenance schedules, work orders and IoT run-hour capture.',
  },

  // ── Finance & business ───────────────────────────────────────────────────
  marketing: {
    eyebrow: 'Finance & business',
    title: 'Marketing & CRM',
    subtitle: 'Customers, orders, contracts, pricing and delivery schedules.',
    actionLabel: 'Add customer',
    toolbar: 'Search customers…',
    stats: [
      { label: 'Customers', value: '38' },
      { label: 'Open orders', value: '7' },
      { label: 'Contracts', value: '4' },
      { label: 'Repeat rate', value: '72%' },
    ],
    columns: ['Customer', 'Type', 'Orders (YTD)', 'Value', 'Status'],
    rows: [
      ['Nakuru Dairy Co-op', 'Milk buyer', '96', 'KES 214,000', { b: 'Active', t: 'green' }],
      ['Fresh Eggs Ltd', 'Egg buyer', '40', 'KES 61,000', { b: 'Active', t: 'green' }],
      ['Highland Butchery', 'Meat buyer', '6', 'KES 88,000', { b: 'Contract', t: 'blue' }],
    ],
    note: 'Phase 6 adds the CRM, contracts, price lists and delivery scheduling.',
  },
  marketplace: {
    eyebrow: 'Finance & business',
    title: 'Marketplace',
    subtitle: 'Buy/sell livestock, feed, equipment and veterinary products.',
    actionLabel: 'Create listing',
    toolbar: 'Search listings…',
    stats: [
      { label: 'Live listings', value: '126' },
      { label: 'Your listings', value: '3' },
      { label: 'Messages', value: '5' },
      { label: 'Sold (30d)', value: '2' },
    ],
    columns: ['Listing', 'Category', 'Price', 'Seller', 'Status'],
    rows: [
      ['In-calf Friesian heifers (5)', 'Livestock', 'KES 95,000', 'Your farm', { b: 'Active', t: 'green' }],
      ['Layer mash — 1t', 'Feed', 'KES 42,000', 'Unga Ltd', { b: 'Available', t: 'blue' }],
      ['Used milking machine', 'Equipment', 'KES 60,000', 'Highland Farm', { b: 'Available', t: 'blue' }],
    ],
    note: 'Phase 10 builds the marketplace with listings, messaging, escrow and logistics.',
  },

  // ── Smart farming ────────────────────────────────────────────────────────
  weather: {
    eyebrow: 'Smart farming',
    title: 'Weather intelligence',
    subtitle: 'Forecast, heat-stress index and action recommendations.',
    stats: [
      { label: 'Now', value: '24°C', hint: 'humidity 61%' },
      { label: 'Rain (48h)', value: '70%' },
      { label: 'Heat-stress index', value: 'Moderate' },
      { label: 'Wind', value: '12 km/h' },
    ],
    columns: ['Day', 'High / Low', 'Rain', 'Advisory'],
    rows: [
      ['Today', '26° / 14°', '20%', { b: 'Normal', t: 'green' }],
      ['Tomorrow', '29° / 16°', '10%', { b: 'Heat watch — extra water', t: 'amber' }],
      ['Wed', '22° / 13°', '80%', { b: 'Shelter poultry', t: 'blue' }],
    ],
    note: 'Phase 7 integrates a forecast + irradiance provider and computes livestock heat-stress.',
  },

  // ── Sustainability & compliance ──────────────────────────────────────────
  sustainability: {
    eyebrow: 'Sustainability & compliance',
    title: 'Sustainability',
    subtitle: 'Carbon, water, energy, solar, biogas and manure.',
    stats: [
      { label: 'Carbon (month)', value: '4.2 t CO₂e' },
      { label: 'Water use', value: '38 m³/day' },
      { label: 'Solar generated', value: '210 kWh' },
      { label: 'Biogas', value: '18 m³/day' },
    ],
    columns: ['Stream', 'This month', 'Trend', 'Status'],
    rows: [
      ['Carbon footprint', '4.2 t CO₂e', '−6%', { b: 'Improving', t: 'green' }],
      ['Water intensity', '2.1 L/L milk', '−3%', { b: 'Improving', t: 'green' }],
      ['Renewable share', '34%', '+5%', { b: 'On track', t: 'blue' }],
    ],
    note: 'Phase 7 tracks emissions, energy generation, water and manure with reduction targets.',
  },
  waste: {
    eyebrow: 'Sustainability & compliance',
    title: 'Waste management',
    subtitle: 'Manure, compost, slurry, biogas feedstock and carcass disposal.',
    actionLabel: 'Log waste',
    stats: [
      { label: 'Manure (month)', value: '22 t' },
      { label: 'Compost produced', value: '9 t' },
      { label: 'Biogas feedstock', value: '6 t' },
      { label: 'Diverted from landfill', value: '88%' },
    ],
    columns: ['Stream', 'Volume', 'Destination', 'Status'],
    rows: [
      ['Manure', '22 t', 'Compost + biogas', { b: 'Processed', t: 'green' }],
      ['Slurry', '14 m³', 'Biogas digester', { b: 'In use', t: 'blue' }],
      ['Dead stock', '3', 'Approved disposal', { b: 'Compliant', t: 'green' }],
    ],
    note: 'Phase 7 links waste streams to sustainability metrics and disposal compliance.',
  },
  compliance: {
    eyebrow: 'Sustainability & compliance',
    title: 'Compliance',
    subtitle: 'Animal welfare, food safety, organic certification and audits.',
    actionLabel: 'Log record',
    stats: [
      { label: 'Standards tracked', value: '6' },
      { label: 'Compliant', value: '5' },
      { label: 'Action needed', value: '1' },
      { label: 'Next audit', value: '24 days' },
    ],
    columns: ['Standard', 'Scope', 'Last audit', 'Status'],
    rows: [
      ['Animal welfare', 'All species', '2026-05', { b: 'Compliant', t: 'green' }],
      ['Food safety (HACCP)', 'Dairy', '2026-06', { b: 'Compliant', t: 'green' }],
      ['Organic certification', 'Pasture', '—', { b: 'In progress', t: 'amber' }],
    ],
    note: 'Phase 7 stores certificates, audit trails and welfare/regulatory checklists.',
  },

  // ── Insights ─────────────────────────────────────────────────────────────
  reports: {
    eyebrow: 'Insights',
    title: 'Reports',
    subtitle: 'Scheduled daily/weekly/monthly/annual — PDF, Excel, CSV.',
    actionLabel: 'New report',
    stats: [
      { label: 'Templates', value: '18' },
      { label: 'Scheduled', value: '7' },
      { label: 'Formats', value: 'PDF · Excel · CSV' },
      { label: 'Last run', value: 'Today 06:00' },
    ],
    columns: ['Report', 'Frequency', 'Format', 'Last run'],
    rows: [
      ['Production summary', 'Daily', 'PDF', '2026-08-10'],
      ['Financial P&L', 'Monthly', 'Excel', '2026-08-01'],
      ['Vaccination status', 'Weekly', 'PDF', '2026-08-09'],
      ['Mortality & health', 'Monthly', 'CSV', '2026-08-01'],
    ],
    note: 'Phase 7 delivers the server-side report engine with scheduling and delivery.',
  },
  documents: {
    eyebrow: 'Insights',
    title: 'Documents',
    subtitle: 'Permits, certificates, insurance, invoices and sales records.',
    actionLabel: 'Upload document',
    toolbar: 'Search documents…',
    stats: [
      { label: 'Documents', value: '212' },
      { label: 'Expiring < 30d', value: '3' },
      { label: 'Categories', value: '8' },
      { label: 'Storage', value: 'S3' },
    ],
    columns: ['Document', 'Type', 'Linked to', 'Expiry'],
    rows: [
      ['FMD vaccination cert', 'Certificate', 'Herd A', '2027-02'],
      ['Farm operating permit', 'Permit', 'Main Farm', { b: 'Expires 2026-09', t: 'amber' } as Cell],
      ['Livestock insurance', 'Insurance', 'Dairy herd', '2027-01'],
    ],
    note: 'Phase 7 adds S3-backed document storage with expiry reminders and linkage.',
  },
  knowledge: {
    eyebrow: 'Insights',
    title: 'Knowledge center',
    subtitle: 'SOPs, disease library, feed guides, breeding manuals and videos.',
    stats: [
      { label: 'Articles', value: '340' },
      { label: 'Disease library', value: '120' },
      { label: 'Videos', value: '58' },
      { label: 'Languages', value: 'EN · SW · FR' },
    ],
    cards: [
      { h: 'SOPs', items: ['Milking hygiene', 'Vaccination protocol', 'Biosecurity entry', 'Newborn care'] },
      { h: 'Disease library', items: ['Mastitis', 'Foot & mouth', 'Newcastle', 'Coccidiosis', 'PPR'] },
      { h: 'Feed guides', items: ['Dairy rations', 'Broiler feeding', 'Least-cost mixing', 'Silage making'] },
      { h: 'Breeding manuals', items: ['Heat detection', 'AI technique', 'Selection & EBVs', 'Record keeping'] },
    ],
    note: 'Phase 10 builds the knowledge center with search, video and localized content.',
  },

  // ── Platform ─────────────────────────────────────────────────────────────
  alerts: {
    eyebrow: 'Platform',
    title: 'Alerts',
    subtitle: 'Vaccinations, feed shortage, births, heat, low milk, equipment, outbreaks.',
    actionLabel: 'New rule',
    stats: [
      { label: 'Active rules', value: '24' },
      { label: 'Triggered (24h)', value: '6' },
      { label: 'Channels', value: 'SMS · Email · Push · WhatsApp' },
      { label: 'Unread', value: '3' },
    ],
    columns: ['Alert', 'Module', 'Severity', 'When'],
    rows: [
      ['3 cows high disease-risk', 'Health', { b: 'Critical', t: 'red' }, 'Just now'],
      ['28 birds due Newcastle', 'Vaccinations', { b: 'Attention', t: 'amber' }, 'Tomorrow'],
      ['Feed cover 11 days', 'Feed', { b: 'Attention', t: 'amber' }, '1h ago'],
      ['Feed mixer down', 'Machinery', { b: 'Critical', t: 'red' }, '3h ago'],
    ],
    note: 'Phase 9 builds the rule engine with SMS/email/push/WhatsApp delivery.',
  },
  settings: {
    eyebrow: 'Platform',
    title: 'Settings & security',
    subtitle: 'Roles, permissions, MFA, audit logs and backups.',
    stats: [
      { label: 'Users', value: '12' },
      { label: 'Roles', value: '6' },
      { label: 'MFA enabled', value: 'Optional' },
      { label: 'Last backup', value: 'Today' },
    ],
    cards: [
      { h: 'Access control', items: ['6 system roles (OWNER→VIEWER)', 'Per-resource permissions', 'Row-level tenant isolation', 'Invite users (Phase 0c)'] },
      { h: 'Security', items: ['JWT access + refresh', 'argon2id password hashing', 'MFA / TOTP (roadmap)', 'Session revocation'] },
      { h: 'Data', items: ['Daily automated backups', 'Restore test', 'GDPR export / delete', 'S3 object storage'] },
      { h: 'Audit', items: ['Append-only audit log', 'Who/what/when on every change', 'Login history', 'Export to SIEM'] },
    ],
    note: 'Auth, RBAC and audit are live (Phase 0). MFA, invites and RLS policies are the 0c/0d follow-ups.',
  },
  mobile: {
    eyebrow: 'Platform',
    title: 'Mobile app',
    subtitle: 'Offline-first field app: capture anywhere, sync when online.',
    stats: [
      { label: 'Platform', value: 'iOS · Android' },
      { label: 'Mode', value: 'Offline-first' },
      { label: 'Sync', value: 'Auto on reconnect' },
      { label: 'Shared design', value: 'Same tokens' },
    ],
    cards: [
      { h: 'Capture in the field', items: ['Camera uploads', 'QR / barcode scanning', 'RFID scanning', 'Voice notes'] },
      { h: 'Works offline', items: ['Local SQLite store', 'Queue changes offline', 'Conflict-safe sync', 'Low-bandwidth friendly'] },
      { h: 'Same platform', items: ['Shared auth & RBAC', 'Shared design tokens', 'Role-based screens', 'Multi-farm switch'] },
    ],
    note: 'Phase 0d ships the React Native (Expo) shell; offline sync engine follows in Phase 1.',
  },
};

export const MODULE_SLUGS = Object.keys(MODULES);
