/**
 * AgriHerd Design Tokens — single source of truth (Section 2 of the build spec).
 * Consumed by the web app (Tailwind preset + CSS vars), the mobile app, and any
 * server-side chart/report styling. Do not hard-code hex values elsewhere.
 */

export const brand = {
  primary: '#16803C', // forest green — primary buttons, active nav, links
  primary600: '#1E8A3C',
  primary700: '#12652F', // hover / pressed
  accent: '#22C55E', // vivid green — highlights / emphasis
  accentSoft: '#DCFCE7', // accent tint for chips / success bg
} as const;

export const earth = {
  soil: '#7C4A21', // livestock / soil module headers
  wheat: '#E9B949', // honey / egg modules, warning-ish highlights
  clay: '#C2703D',
} as const;

export const ink = {
  ink900: '#0F172A', // headings (near-black, bold)
  ink700: '#334155',
  ink500: '#64748B', // body / secondary text
} as const;

export const surface = {
  line: '#E5E7EB', // card + divider borders
  surface: '#FFFFFF', // cards
  bg: '#FFFFFF',
  bgGradient: 'linear-gradient(135deg,#FBF7F0 0%,#F1F8F1 100%)', // cream -> soft green wash
} as const;

export const semantic = {
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
  info: '#2563EB',
} as const;

export const dark = {
  bg: '#0B1220',
  surface: '#111A2B',
  line: '#1E2A3D',
  ink: '#E2E8F0',
} as const;

/**
 * Status → color mapping used consistently across the whole app.
 * healthy/active=green, due/attention=amber, sick/overdue/critical=red,
 * info/scheduled=blue, archived/sold=slate.
 */
export const status = {
  healthy: semantic.success,
  active: semantic.success,
  attention: semantic.warning,
  due: semantic.warning,
  critical: semantic.danger,
  sick: semantic.danger,
  overdue: semantic.danger,
  info: semantic.info,
  scheduled: semantic.info,
  archived: '#64748B',
  sold: '#64748B',
} as const;

export type StatusKey = keyof typeof status;

export const typography = {
  fontHeading: '"Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif',
  fontBody: '"Inter", ui-sans-serif, system-ui, sans-serif',
  // px scale from the spec
  size: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  weight: { regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800 },
} as const;

export const radius = {
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1rem', // rounded-2xl cards
  full: '9999px', // pill badges
} as const;

export const shadow = {
  sm: '0 1px 2px 0 rgb(15 23 42 / 0.05)',
  card: '0 1px 3px 0 rgb(15 23 42 / 0.08), 0 1px 2px -1px rgb(15 23 42 / 0.06)',
} as const;

export const tokens = {
  brand,
  earth,
  ink,
  surface,
  semantic,
  dark,
  status,
  typography,
  radius,
  shadow,
} as const;

export default tokens;
