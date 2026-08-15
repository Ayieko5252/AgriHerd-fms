import type { Config } from 'tailwindcss';
import preset from '@agriherd/design-tokens/tailwind';

const config: Config = {
  presets: [preset as Partial<Config>],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
};

export default config;
