import type { CSSProperties } from 'react';
import type { LandingPageTheme } from '@/types/db';

// Brand defaults, mirroring the :root values in src/app/globals.css — used
// by the admin color pickers so "unset" shows the real fallback rather than
// an empty swatch.
export const DEFAULT_THEME_COLORS: Required<LandingPageTheme> = {
  ink: '#141414',
  parchment: '#ffffff',
  parchment_dim: '#f2f2f2',
  clay: '#141414',
  moss: '#5c5c5c',
  gold: '#767676',
  wine: '#2b2b2b',
};

export const THEME_COLOR_LABELS: Record<keyof LandingPageTheme, string> = {
  ink: 'Ink (body text)',
  parchment: 'Parchment (background)',
  parchment_dim: 'Parchment, dim (section background)',
  clay: 'Clay (headings, primary accent)',
  moss: 'Moss (secondary accent)',
  gold: 'Gold (highlights)',
  wine: 'Wine (dark accent)',
};

// Maps LandingPageTheme keys to the CSS custom properties they override
// (defined with their brand defaults in src/app/globals.css). Unset keys
// simply inherit the :root default, so a partial override is safe.
const CSS_VAR_BY_KEY: Record<keyof LandingPageTheme, string> = {
  ink: '--ink',
  parchment: '--parchment',
  parchment_dim: '--parchment-dim',
  clay: '--clay',
  moss: '--moss',
  gold: '--gold',
  wine: '--wine',
};

export type ThemePreset = {
  name: string;
  colors: Required<LandingPageTheme>;
};

// Ready-made palettes shown as swatch cards in the admin so picking a look
// doesn't require tuning 7 colors by hand. "Hi Dopa Studio" mirrors the
// brand defaults (black, gray, white); "Classic Parchment" keeps the old warm
// look; the others swap the full set together for a cohesive feel.
export const THEME_PRESETS: ThemePreset[] = [
  { name: 'Hi Dopa Studio', colors: { ...DEFAULT_THEME_COLORS } },
  {
    name: 'Hi Dopa Studio Dark',
    colors: {
      ink: '#f5f5f5',
      parchment: '#111111',
      parchment_dim: '#1c1c1c',
      clay: '#ffffff',
      moss: '#a3a3a3',
      gold: '#9e9e9e',
      wine: '#2b2b2b',
    },
  },
  {
    name: 'Classic Parchment',
    colors: {
      ink: '#221c17',
      parchment: '#f3ece0',
      parchment_dim: '#e9e0d0',
      clay: '#9c4a2c',
      moss: '#5b6b4d',
      gold: '#b8873b',
      wine: '#4a2226',
    },
  },
  {
    name: 'Midnight Wine',
    colors: {
      ink: '#f3ece0',
      parchment: '#2a1418',
      parchment_dim: '#241014',
      clay: '#d98b5f',
      moss: '#8a9a7a',
      gold: '#e3b05f',
      wine: '#7a3b42',
    },
  },
  {
    name: 'Spring Moss',
    colors: {
      ink: '#24291f',
      parchment: '#f1f4ec',
      parchment_dim: '#e4ead9',
      clay: '#6b7f4f',
      moss: '#46593a',
      gold: '#c99a3e',
      wine: '#5c3a3a',
    },
  },
  {
    name: 'Golden Hour',
    colors: {
      ink: '#2b1d10',
      parchment: '#fbf0dd',
      parchment_dim: '#f3e2c2',
      clay: '#b5651d',
      moss: '#73783e',
      gold: '#d9a441',
      wine: '#7a3420',
    },
  },
  {
    name: 'Blush Clay',
    colors: {
      ink: '#3a2420',
      parchment: '#f7ece6',
      parchment_dim: '#efdcd2',
      clay: '#b5614a',
      moss: '#7c8468',
      gold: '#c99a5c',
      wine: '#6e333a',
    },
  },
  {
    name: 'Christmas Eve',
    colors: {
      ink: '#1d2620',
      parchment: '#f8f2e7',
      parchment_dim: '#eee3cf',
      clay: '#a3212b',
      moss: '#1f4d3a',
      gold: '#c9a24a',
      wine: '#5a161c',
    },
  },
];

export function getThemePreset(name: string): ThemePreset | undefined {
  return THEME_PRESETS.find((preset) => preset.name === name);
}

export function themeToStyle(theme: LandingPageTheme | null | undefined): CSSProperties {
  if (!theme) return {};
  const style: Record<string, string> = {};
  for (const [key, cssVar] of Object.entries(CSS_VAR_BY_KEY)) {
    const value = theme[key as keyof LandingPageTheme];
    if (value) style[cssVar] = value;
  }
  return style as CSSProperties;
}
