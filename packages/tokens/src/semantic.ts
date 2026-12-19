import { withAlpha } from './color.ts'
import { amber, black, blue, green, opacity, red, shadow, white, zinc } from './primitives.ts'

export interface ThemeColors {
  background: string
  foreground: string
  surface: string
  'surface-2': string
  'surface-3': string
  muted: string
  border: string
  'border-strong': string
  primary: string
  'primary-hover': string
  'primary-foreground': string
  'primary-soft': string
  'primary-soft-foreground': string
  danger: string
  'danger-hover': string
  'danger-foreground': string
  'danger-soft': string
  'danger-soft-foreground': string
  success: string
  'success-foreground': string
  'success-soft': string
  'success-soft-foreground': string
  warning: string
  'warning-foreground': string
  'warning-soft': string
  'warning-soft-foreground': string
  focus: string
  overlay: string
  thumb: string
}

export interface Theme {
  colorScheme: 'light' | 'dark'
  color: ThemeColors
  shadow: { sm: string; md: string; lg: string }
}

const lightForeground = '#11181c'
const darkForeground = '#ecedee'

export const lightTheme: Theme = {
  colorScheme: 'light',
  color: {
    background: white,
    foreground: lightForeground,
    surface: white,
    'surface-2': zinc[100],
    'surface-3': zinc[200],
    muted: zinc[600],
    border: withAlpha('#111111', opacity.hairline),
    'border-strong': zinc[300],
    primary: blue[500],
    'primary-hover': blue[600],
    'primary-foreground': white,
    'primary-soft': blue[50],
    'primary-soft-foreground': blue[700],
    danger: red[600],
    'danger-hover': red[700],
    'danger-foreground': white,
    'danger-soft': red[50],
    'danger-soft-foreground': red[800],
    success: green[700],
    'success-foreground': white,
    'success-soft': green[50],
    'success-soft-foreground': green[800],
    warning: amber[500],
    'warning-foreground': zinc[950],
    'warning-soft': amber[50],
    'warning-soft-foreground': amber[800],
    focus: withAlpha(blue[500], 0.4),
    overlay: withAlpha(black, opacity.overlay),
    thumb: zinc[50],
  },
  shadow: shadow.light,
}

export const darkTheme: Theme = {
  colorScheme: 'dark',
  color: {
    background: zinc[950],
    foreground: darkForeground,
    surface: zinc[900],
    'surface-2': zinc[800],
    'surface-3': zinc[700],
    muted: zinc[400],
    border: withAlpha(white, opacity.hairline),
    'border-strong': withAlpha(white, 0.16),
    primary: blue[500],
    'primary-hover': blue[600],
    'primary-foreground': white,
    'primary-soft': withAlpha(blue[500], opacity.soft),
    'primary-soft-foreground': blue[300],
    danger: red[600],
    'danger-hover': red[700],
    'danger-foreground': white,
    'danger-soft': withAlpha(red[500], opacity.soft),
    'danger-soft-foreground': red[300],
    success: green[500],
    'success-foreground': zinc[950],
    'success-soft': withAlpha(green[500], opacity.soft),
    'success-soft-foreground': green[300],
    warning: amber[500],
    'warning-foreground': zinc[950],
    'warning-soft': withAlpha(amber[500], opacity.soft),
    'warning-soft-foreground': amber[300],
    focus: withAlpha(blue[400], 0.5),
    overlay: withAlpha(black, opacity.overlayDark),
    thumb: zinc[50],
  },
  shadow: shadow.dark,
}
