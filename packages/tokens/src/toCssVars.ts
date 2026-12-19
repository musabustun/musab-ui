import { fontFamily, radius } from './primitives.ts'
import type { Theme } from './semantic.ts'

const PREFIX = '--ds-'

/** Theme -> `--ds-*` custom properties (kebab-case names, as written in the theme keys). */
export function toCssVars(theme: Theme): Record<string, string> {
  const colors = Object.entries(theme.color).map(([name, value]) => [`${PREFIX}${name}`, value] as const)
  const shadows = Object.entries(theme.shadow).map(([name, value]) => [`${PREFIX}shadow-${name}`, value] as const)
  return Object.fromEntries([...colors, ...shadows])
}

/** Theme-independent variables (radius, font) shared by both themes. */
export function staticCssVars(): Record<string, string> {
  const radii = Object.entries(radius).map(([name, value]) => [`${PREFIX}radius-${name}`, `${value}px`] as const)
  return Object.fromEntries([...radii, [`${PREFIX}font-sans`, fontFamily.sans], [`${PREFIX}font-mono`, fontFamily.mono]])
}
