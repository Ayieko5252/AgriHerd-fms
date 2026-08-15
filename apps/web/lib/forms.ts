/**
 * Per-module form schemas. Each module's "Add / Record" action opens a modal whose
 * fields are specific to what you're actually creating — not a generic stub.
 * Keyed by module slug (matches the route). Consumed by PrimaryButton via `formKey`.
 */

export type FieldType = 'text' | 'number' | 'date' | 'select' | 'textarea';

export interface FormField {
  name: string;
  label: string;
  type?: FieldType; // default 'text'
  placeholder?: string;
  options?: string[]; // for type 'select'
  unit?: string; // shown as a suffix hint
  required?: boolean;
  full?: boolean; // span both columns
}

const SPECIES = ['Dairy Cattle', 'Beef Cattle', 'Goat', 'Sheep', 'Pig', 'Poultry', 'Tilapia', 'Catfish', 'Rabbit', 'Bees', 'Other'];
const GROUP_KINDS = ['Herd', 'Flock', 'Pen', 'Pond', 'Hive', 'Colony', 'Batch'];

export const FORMS: Record<string, FormField[]> = {
  animals: [
    { name: 'tag', label: 'Tag / RFID', placeholder: 'e.g. KE-DC-0400', required: true },
    { name: 'species', label: 'Species', type: 'select', options: SPECIES, required: true },
    { name: 'breed', label: 'Breed', placeholder: 'e.g. Holstein-Friesian' },
    { name: 'sex', label: 'Sex', type: 'select', options: ['Female', 'Male'] },
    { name: 'dob', label: 'Date of birth', type: 'date' },
    { name: 'weight', label: 'Weight', type: 'number', unit: 'kg' },
    { name: 'group', label: 'Group / pen', placeholder: 'e.g. Herd A' },
    { name: 'status', label: 'Health status', type: 'select', options: ['Healthy', 'Under treatment', 'Pregnant', 'Quarantine'] },
  ],
  breeding: [
    { name: 'animal', label: 'Animal', placeholder: 'Tag / RFID', required: true },
    { name: 'event', label: 'Event type', type: 'select', options: ['Heat detected', 'Insemination (AI)', 'Natural mating', 'Pregnancy check'], required: true },
    { name: 'sire', label: 'Sire / semen', placeholder: 'e.g. HF-Elite-21' },
    { name: 'date', label: 'Date', type: 'date' },
    { name: 'notes', label: 'Notes', type: 'textarea', full: true },
  ],
  groups: [
    { name: 'name', label: 'Group name', placeholder: 'e.g. Herd C', required: true },
    { name: 'kind', label: 'Group kind', type: 'select', options: GROUP_KINDS, required: true },
    { name: 'species', label: 'Species', type: 'select', options: SPECIES },
    { name: 'location', label: 'Location', placeholder: 'e.g. Barn 3' },
    { name: 'capacity', label: 'Capacity', type: 'number' },
  ],
  'production/milk': [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'session', label: 'Session', type: 'select', options: ['Morning', 'Midday', 'Evening'], required: true },
    { name: 'volume', label: 'Volume', type: 'number', unit: 'L', required: true },
    { name: 'group', label: 'Group', placeholder: 'e.g. Herd A' },
    { name: 'fat', label: 'Butterfat', type: 'number', unit: '%' },
    { name: 'scc', label: 'Somatic cell count', type: 'number', unit: 'k/ml' },
  ],
  'production/eggs': [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'flock', label: 'Flock', placeholder: 'e.g. Flock F-04', required: true },
    { name: 'trays', label: 'Trays collected', type: 'number', required: true },
    { name: 'broken', label: 'Broken', type: 'number' },
    { name: 'grade', label: 'Grade', type: 'select', options: ['A', 'B', 'Mixed'] },
  ],
  'production/meat': [
    { name: 'batch', label: 'Batch / group', placeholder: 'e.g. Batch B-24', required: true },
    { name: 'weight', label: 'Avg weight', type: 'number', unit: 'kg', required: true },
    { name: 'adg', label: 'Avg daily gain', type: 'number', unit: 'g/day' },
    { name: 'target', label: 'Target weight', type: 'number', unit: 'kg' },
  ],
  vet: [
    { name: 'animal', label: 'Animal / group', placeholder: 'Tag or group', required: true },
    { name: 'condition', label: 'Condition / diagnosis', placeholder: 'e.g. Mastitis', required: true },
    { name: 'treatment', label: 'Treatment / vaccine', placeholder: 'Drug or vaccine name' },
    { name: 'dose', label: 'Dose', placeholder: 'e.g. 20 ml IM' },
    { name: 'date', label: 'Date', type: 'date' },
    { name: 'withdrawal', label: 'Withdrawal period', type: 'number', unit: 'days' },
  ],
  biosecurity: [
    { name: 'time', label: 'Date & time', type: 'date', required: true },
    { name: 'visitor', label: 'Visitor / purpose', placeholder: 'e.g. Vet visit', required: true },
    { name: 'access', label: 'Access mode', type: 'select', options: ['On foot', 'Vehicle', 'Motorcycle', 'Truck'] },
    { name: 'biosecurity', label: 'Biosecurity', type: 'select', options: ['Disinfected', 'PPE issued', 'None'] },
  ],
  feed: [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'item', label: 'Feed item', placeholder: 'e.g. Dairy meal', required: true },
    { name: 'quantity', label: 'Quantity used', type: 'number', unit: 'kg', required: true },
    { name: 'group', label: 'Group fed', placeholder: 'e.g. Herd A' },
    { name: 'waste', label: 'Waste', type: 'number', unit: 'kg' },
  ],
  inventory: [
    { name: 'item', label: 'Item', placeholder: 'e.g. Ear tags', required: true },
    { name: 'category', label: 'Category', type: 'select', options: ['Medicine', 'Consumable', 'Spare', 'Fuel', 'Packaging', 'Equipment', 'Chemical'], required: true },
    { name: 'quantity', label: 'Quantity', type: 'number', required: true },
    { name: 'unit', label: 'Unit', placeholder: 'e.g. pcs / L / kg' },
    { name: 'expiry', label: 'Expiry', type: 'date' },
    { name: 'supplier', label: 'Supplier', placeholder: 'Optional' },
  ],
  accounting: [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'description', label: 'Description', placeholder: 'e.g. Milk sale', required: true },
    { name: 'type', label: 'Type', type: 'select', options: ['Income', 'Expense'], required: true },
    { name: 'amount', label: 'Amount', type: 'number', unit: 'KES', required: true },
    { name: 'category', label: 'Category', placeholder: 'e.g. Milk / Feed / Labour' },
    { name: 'status', label: 'Status', type: 'select', options: ['Paid', 'Due'] },
  ],
  employees: [
    { name: 'name', label: 'Full name', required: true },
    { name: 'role', label: 'Role', type: 'select', options: ['Farm Manager', 'Herdsman', 'Milker', 'Poultry attendant', 'Veterinarian', 'General worker'], required: true },
    { name: 'phone', label: 'Phone', placeholder: '+254…' },
    { name: 'start', label: 'Start date', type: 'date' },
    { name: 'salary', label: 'Monthly salary', type: 'number', unit: 'KES' },
  ],

  // ── Dynamic (registry) modules ───────────────────────────────────────────
  species: [
    { name: 'displayName', label: 'Display name', placeholder: 'e.g. Dairy Cattle', required: true },
    { name: 'scientificName', label: 'Scientific name', placeholder: 'e.g. Bos taurus' },
    { name: 'category', label: 'Category', type: 'select', options: ['Large animals', 'Small ruminants', 'Swine', 'Poultry', 'Aquaculture', 'Rabbits', 'Bees', 'Snails', 'Insects', 'Exotic'], required: true },
    { name: 'groupKind', label: 'Group kind', type: 'select', options: GROUP_KINDS, required: true },
    { name: 'products', label: 'Product types', placeholder: 'e.g. milk, breeding-stock', full: true },
    { name: 'gestation', label: 'Gestation', type: 'number', unit: 'days' },
  ],
  pasture: [
    { name: 'paddock', label: 'Paddock', placeholder: 'e.g. Paddock E1', required: true },
    { name: 'action', label: 'Action', type: 'select', options: ['Start grazing', 'Move out', 'Rest', 'Fertilize', 'Irrigate'], required: true },
    { name: 'grass', label: 'Grass height', type: 'number', unit: 'cm' },
    { name: 'restDays', label: 'Rest days', type: 'number' },
  ],
  farms: [
    { name: 'name', label: 'Farm name', required: true },
    { name: 'location', label: 'Location', placeholder: 'Town / county' },
    { name: 'country', label: 'Country', placeholder: 'ISO e.g. KE' },
    { name: 'currency', label: 'Currency', placeholder: 'e.g. KES' },
    { name: 'manager', label: 'Manager', placeholder: 'Full name' },
  ],
  pregnancy: [
    { name: 'animal', label: 'Animal', placeholder: 'Tag / RFID', required: true },
    { name: 'method', label: 'Scan method', type: 'select', options: ['Ultrasound', 'Palpation', 'Blood test'], required: true },
    { name: 'age', label: 'Gestation age', type: 'number', unit: 'days' },
    { name: 'risk', label: 'Risk level', type: 'select', options: ['Low', 'Watch', 'High'] },
    { name: 'notes', label: 'Findings', type: 'textarea', full: true },
  ],
  births: [
    { name: 'date', label: 'Birth date', type: 'date', required: true },
    { name: 'dam', label: 'Dam (mother)', placeholder: 'Tag', required: true },
    { name: 'sire', label: 'Sire (father)', placeholder: 'Tag / semen' },
    { name: 'count', label: 'Offspring count', type: 'number' },
    { name: 'weight', label: 'Birth weight', type: 'number', unit: 'kg' },
    { name: 'outcome', label: 'Outcome', type: 'select', options: ['Healthy', 'Assisted', 'Complication', 'Stillborn'] },
  ],
  weight: [
    { name: 'subject', label: 'Animal / batch', required: true },
    { name: 'weight', label: 'Current weight', type: 'number', unit: 'kg', required: true },
    { name: 'target', label: 'Target weight', type: 'number', unit: 'kg' },
    { name: 'date', label: 'Date', type: 'date' },
  ],
  genetics: [
    { name: 'animal', label: 'Animal', placeholder: 'Tag', required: true },
    { name: 'sire', label: 'Sire', placeholder: 'Tag' },
    { name: 'dam', label: 'Dam', placeholder: 'Tag' },
    { name: 'test', label: 'Test type', type: 'select', options: ['DNA parentage', 'Genomic', 'None'] },
    { name: 'ebv', label: 'Breeding value (EBV)', placeholder: 'e.g. +412 kg milk' },
  ],
  medicine: [
    { name: 'drug', label: 'Drug', placeholder: 'e.g. Oxytetracycline', required: true },
    { name: 'batch', label: 'Batch no.', required: true },
    { name: 'expiry', label: 'Expiry', type: 'date', required: true },
    { name: 'quantity', label: 'Quantity', type: 'number' },
    { name: 'supplier', label: 'Supplier' },
    { name: 'cost', label: 'Unit cost', type: 'number', unit: 'KES' },
  ],
  telemedicine: [
    { name: 'animal', label: 'Animal / group', required: true },
    { name: 'issue', label: 'Issue', placeholder: 'e.g. Lameness', required: true },
    { name: 'vet', label: 'Vet', type: 'select', options: ['Dr. Otieno', 'AI triage', 'Assign later'] },
    { name: 'mode', label: 'Mode', type: 'select', options: ['Video', 'Chat + photo', 'Async'] },
    { name: 'notes', label: 'Notes', type: 'textarea', full: true },
  ],
  mortality: [
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'animal', label: 'Animal', placeholder: 'Tag', required: true },
    { name: 'species', label: 'Species', type: 'select', options: SPECIES },
    { name: 'cause', label: 'Cause', placeholder: 'e.g. Pneumonia', required: true },
    { name: 'necropsy', label: 'Necropsy', type: 'select', options: ['Not done', 'Done'] },
    { name: 'disposal', label: 'Disposal method', placeholder: 'e.g. Approved pit' },
  ],
  machinery: [
    { name: 'asset', label: 'Asset', placeholder: 'e.g. Tractor MF-240', required: true },
    { name: 'type', label: 'Type', type: 'select', options: ['Tractor', 'Dairy', 'Feed', 'Water', 'Power', 'Other'], required: true },
    { name: 'hours', label: 'Run hours', type: 'number', unit: 'h' },
    { name: 'nextService', label: 'Next service', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: ['Running', 'Maintenance', 'Down'] },
  ],
  marketing: [
    { name: 'customer', label: 'Customer', required: true },
    { name: 'type', label: 'Type', type: 'select', options: ['Milk buyer', 'Egg buyer', 'Meat buyer', 'Supplier', 'Other'], required: true },
    { name: 'contact', label: 'Contact', placeholder: 'Phone / email' },
    { name: 'value', label: 'Contract value', type: 'number', unit: 'KES' },
    { name: 'status', label: 'Status', type: 'select', options: ['Lead', 'Active', 'Contract'] },
  ],
  marketplace: [
    { name: 'title', label: 'Listing title', placeholder: 'e.g. In-calf heifers (5)', required: true },
    { name: 'category', label: 'Category', type: 'select', options: ['Livestock', 'Feed', 'Equipment', 'Veterinary'], required: true },
    { name: 'price', label: 'Price', type: 'number', unit: 'KES', required: true },
    { name: 'quantity', label: 'Quantity', placeholder: 'e.g. 5 head / 1 t' },
    { name: 'description', label: 'Description', type: 'textarea', full: true },
  ],
  waste: [
    { name: 'stream', label: 'Waste stream', type: 'select', options: ['Manure', 'Slurry', 'Compost', 'Dead stock'], required: true },
    { name: 'volume', label: 'Volume', placeholder: 'e.g. 2 t / 14 m³', required: true },
    { name: 'destination', label: 'Destination', placeholder: 'e.g. Biogas digester' },
    { name: 'date', label: 'Date', type: 'date' },
  ],
  compliance: [
    { name: 'standard', label: 'Standard', placeholder: 'e.g. Animal welfare', required: true },
    { name: 'scope', label: 'Scope', placeholder: 'e.g. Dairy' },
    { name: 'auditDate', label: 'Audit date', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: ['Compliant', 'In progress', 'Action needed'] },
  ],
  reports: [
    { name: 'name', label: 'Report', placeholder: 'e.g. Production summary', required: true },
    { name: 'frequency', label: 'Frequency', type: 'select', options: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annual'], required: true },
    { name: 'format', label: 'Format', type: 'select', options: ['PDF', 'Excel', 'CSV'], required: true },
    { name: 'recipients', label: 'Recipients', placeholder: 'Emails, comma-separated', full: true },
  ],
  documents: [
    { name: 'name', label: 'Document name', required: true },
    { name: 'type', label: 'Type', type: 'select', options: ['Certificate', 'Permit', 'Insurance', 'Invoice', 'Sales record'], required: true },
    { name: 'linkedTo', label: 'Linked to', placeholder: 'e.g. Herd A' },
    { name: 'expiry', label: 'Expiry', type: 'date' },
  ],
  alerts: [
    { name: 'name', label: 'Alert name', placeholder: 'e.g. Feed low', required: true },
    { name: 'module', label: 'Module', type: 'select', options: ['Health', 'Feed', 'Vaccinations', 'Breeding', 'Machinery', 'IoT'], required: true },
    { name: 'condition', label: 'Trigger condition', placeholder: 'e.g. days of cover < 7', full: true },
    { name: 'severity', label: 'Severity', type: 'select', options: ['Info', 'Attention', 'Critical'] },
    { name: 'channel', label: 'Channel', type: 'select', options: ['SMS', 'Email', 'Push', 'WhatsApp'] },
  ],
};

export function getForm(key?: string): FormField[] | undefined {
  return key ? FORMS[key] : undefined;
}
