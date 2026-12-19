/** Raw design scales. Platform-agnostic: no DOM, CSS or React. Numbers are px unless noted. */

export const blue = {
  50: '#e6f1fe',
  100: '#cce3fd',
  200: '#99c7fb',
  300: '#66aaf9',
  400: '#338ef7',
  500: '#006fee',
  600: '#005bc4',
  700: '#004493',
  800: '#002e62',
  900: '#001731',
} as const

export const zinc = {
  50: '#fafafa',
  100: '#f4f4f5',
  200: '#e4e4e7',
  300: '#d4d4d8',
  400: '#a1a1aa',
  500: '#71717a',
  600: '#52525b',
  700: '#3f3f46',
  800: '#27272a',
  900: '#18181b',
  950: '#09090b',
} as const

export const green = {
  50: '#f0fdf4',
  100: '#dcfce7',
  200: '#bbf7d0',
  300: '#86efac',
  400: '#4ade80',
  500: '#22c55e',
  600: '#16a34a',
  700: '#15803d',
  800: '#166534',
  900: '#14532d',
  950: '#052e16',
} as const

export const amber = {
  50: '#fffbeb',
  100: '#fef3c7',
  200: '#fde68a',
  300: '#fcd34d',
  400: '#fbbf24',
  500: '#f59e0b',
  600: '#d97706',
  700: '#b45309',
  800: '#92400e',
  900: '#78350f',
  950: '#451a03',
} as const

export const red = {
  50: '#fef2f2',
  100: '#fee2e2',
  200: '#fecaca',
  300: '#fca5a5',
  400: '#f87171',
  500: '#ef4444',
  600: '#dc2626',
  700: '#b91c1c',
  800: '#991b1b',
  900: '#7f1d1d',
  950: '#450a0a',
} as const

export const white = '#ffffff'
export const black = '#000000'

export const radius = {
  none: 0,
  sm: 6,
  md: 12,
  lg: 20,
  xl: 24,
  full: 9999,
} as const

/** 4px base grid. Keys are the multiplier. */
export const spacing = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const

export const fontFamily = {
  sans: "'Geist', ui-sans-serif, system-ui, sans-serif",
  mono: "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
} as const

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const

export const lineHeight = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 28,
  '2xl': 32,
  '3xl': 36,
  '4xl': 40,
} as const

export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const

export const shadow = {
  light: {
    sm: '0 0 5px 0 rgb(0 0 0 / 0.02), 0 2px 10px 0 rgb(0 0 0 / 0.06), 0 0 1px 0 rgb(0 0 0 / 0.3)',
    md: '0 0 15px 0 rgb(0 0 0 / 0.03), 0 2px 30px 0 rgb(0 0 0 / 0.08), 0 0 1px 0 rgb(0 0 0 / 0.3)',
    lg: '0 0 30px 0 rgb(0 0 0 / 0.04), 0 30px 60px 0 rgb(0 0 0 / 0.12), 0 0 1px 0 rgb(0 0 0 / 0.3)',
  },
  dark: {
    sm: '0 0 5px 0 rgb(0 0 0 / 0.05), 0 2px 10px 0 rgb(0 0 0 / 0.2), inset 0 0 1px 0 rgb(255 255 255 / 0.15)',
    md: '0 0 15px 0 rgb(0 0 0 / 0.06), 0 2px 30px 0 rgb(0 0 0 / 0.22), inset 0 0 1px 0 rgb(255 255 255 / 0.15)',
    lg: '0 0 30px 0 rgb(0 0 0 / 0.07), 0 30px 60px 0 rgb(0 0 0 / 0.26), inset 0 0 1px 0 rgb(255 255 255 / 0.15)',
  },
} as const

export const motion = {
  duration: { fast: 150, base: 200, slow: 250 },
  easing: {
    out: [0, 0, 0.58, 1],
    standard: [0.4, 0, 0.2, 1],
  },
  pressScale: 0.97,
} as const

export const opacity = {
  disabled: 0.5,
  hairline: 0.08,
  soft: 0.16,
  overlay: 0.4,
  overlayDark: 0.6,
} as const
