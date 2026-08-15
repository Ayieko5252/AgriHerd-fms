/**
 * Shared Tailwind preset built from the design tokens.
 * Web app tailwind.config uses: `presets: [require('@agriherd/design-tokens/tailwind').default]`.
 * Colors map to CSS variables so light/dark theming is handled by tokens.css.
 */
import type { Config } from 'tailwindcss';

const preset: Partial<Config> = {
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'var(--brand-primary)',
          primary: 'var(--brand-primary)',
          600: 'var(--brand-primary-600)',
          700: 'var(--brand-primary-700)',
          accent: 'var(--brand-accent)',
          'accent-soft': 'var(--brand-accent-soft)',
        },
        earth: {
          soil: 'var(--earth-soil)',
          wheat: 'var(--earth-wheat)',
          clay: 'var(--earth-clay)',
        },
        ink: {
          900: 'var(--ink-900)',
          700: 'var(--ink-700)',
          500: 'var(--ink-500)',
        },
        line: 'var(--line)',
        surface: 'var(--surface)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        danger: 'var(--danger)',
        info: 'var(--info)',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },
      backgroundImage: {
        'wash-gradient': 'var(--bg-gradient)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
      },
      fontSize: {
        '5xl': ['3rem', { lineHeight: '1.05' }],
        '4xl': ['2.25rem', { lineHeight: '1.1' }],
        '3xl': ['1.875rem', { lineHeight: '1.15' }],
      },
    },
  },
};

export default preset;
