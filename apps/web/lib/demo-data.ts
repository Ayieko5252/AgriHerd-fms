/**
 * Representative sample data for the Phase-0b dashboard.
 * These numbers illustrate what the FMS surfaces; from Phase 1+ they are replaced by
 * live queries against the Animal / Production / Health / Feed / Finance modules.
 */

export const kpis = {
  totalAnimals: 1284,
  healthIndex: 92, // %
  revenueMonth: 48250, // KES
  expensesMonth: 31900,
  get profitMonth() {
    return this.revenueMonth - this.expensesMonth;
  },
  milkTodayL: 2140,
  eggsTodayTrays: 186,
  feedDaysCover: 11,
  mortalityRatePct: 1.4,
  fcr: 1.62, // feed conversion ratio
  activePregnancies: 47,
};

export const speciesBreakdown = [
  { name: 'Dairy Cattle', count: 312, color: 'var(--brand-primary)' },
  { name: 'Layer Poultry', count: 640, color: 'var(--brand-accent)' },
  { name: 'Goats', count: 210, color: 'var(--earth-wheat)' },
  { name: 'Tilapia (ponds)', count: 122, color: 'var(--info)' },
];

// 14-day milk (L) and egg (trays) production trend.
export const productionTrend = [
  { d: 'W1', milk: 1980, eggs: 168 },
  { d: 'W2', milk: 2010, eggs: 171 },
  { d: 'W3', milk: 1975, eggs: 165 },
  { d: 'W4', milk: 2040, eggs: 174 },
  { d: 'W5', milk: 2088, eggs: 178 },
  { d: 'W6', milk: 2062, eggs: 176 },
  { d: 'W7', milk: 2115, eggs: 181 },
  { d: 'W8', milk: 2098, eggs: 179 },
  { d: 'W9', milk: 2140, eggs: 186 },
];

export type AttentionSeverity = 'critical' | 'attention' | 'info';

export const attentionQueue: {
  id: string;
  severity: AttentionSeverity;
  title: string;
  detail: string;
  module: string;
}[] = [
  { id: '1', severity: 'critical', title: '3 cows flagged high disease-risk', detail: 'AI model · barn B · reduced rumination + lower yield', module: 'Health' },
  { id: '2', severity: 'attention', title: '28 birds due for Newcastle vaccine', detail: 'Flock F-04 · scheduled for tomorrow', module: 'Vaccinations' },
  { id: '3', severity: 'attention', title: 'Feed cover at 11 days', detail: 'Layer mash below reorder point — raise a PO', module: 'Feed' },
  { id: '4', severity: 'info', title: '5 expected calvings this week', detail: 'Predicted from gestation tracking', module: 'Breeding' },
  { id: '5', severity: 'info', title: 'Pond 2 dissolved-oxygen trending low', detail: 'IoT sensor · 5.1 mg/L at 06:00', module: 'Aquaculture' },
];
