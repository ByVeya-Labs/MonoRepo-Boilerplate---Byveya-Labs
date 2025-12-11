import type { Theme, Ramp10, SemanticPalette, ModeColors } from '@repo/types/ui'

export type ColorScale = {
  primary: string
  primaryForeground: string
  secondary: string
  secondaryForeground: string
  muted: string
  mutedForeground: string
  accent: string
  accentForeground: string
  destructive: string
  destructiveForeground: string
  background: string
  foreground: string
  border: string
}

export type RadiusScale = {
  none: number
  sm: number
  md: number
  lg: number
  full: number
}

export type SpacingScale = {
  xs: number
  sm: number
  md: number
  lg: number
  xl: number
}

export type TypographyScale = {
  fontFamily: string
  fontSize: {
    xs: number
    sm: number
    md: number
    lg: number
    xl: number
  }
  lineHeight: {
    tight: number
    normal: number
    relaxed: number
  }
  fontWeight: {
    regular: number
    medium: number
    bold: number
  }
}

export const tokens: Theme = {
  colors: {
    primary: 'hsl(222.2 47.4% 11.2%)',
    primaryForeground: 'hsl(210 40% 98%)',
    secondary: 'hsl(210 40% 96.1%)',
    secondaryForeground: 'hsl(222.2 47.4% 11.2%)',
    muted: 'hsl(210 40% 96.1%)',
    mutedForeground: 'hsl(215.4 16.9% 46.9%)',
    accent: 'hsl(210 40% 96.1%)',
    accentForeground: 'hsl(222.2 47.4% 11.2%)',
    destructive: 'hsl(0 84.2% 60.2%)',
    destructiveForeground: 'hsl(210 40% 98%)',
    background: 'hsl(0 0% 100%)',
    foreground: 'hsl(222.2 47.4% 11.2%)',
    border: 'hsl(214.3 31.8% 91.4%)'
  },
  borderWidth: {
    hairline: 1,
    thin: 2,
    normal: 3,
    thick: 4
  },
  radius: {
    none: 0,
    sm: 6,
    md: 8,
    lg: 12,
    full: 9999
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24
  },
  size: {
    xs: 28,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 56,
    '2xl': 64
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: { xs: 12, sm: 14, md: 16, lg: 18, xl: 20 },
    lineHeight: { tight: 1.2, normal: 1.5, relaxed: 1.7 },
    fontWeight: { regular: 400, medium: 500, bold: 700 }
  },
  shadow: {
    elevation0: 'none',
    elevation1: '0 1px 2px rgba(0,0,0,0.06)',
    elevation2: '0 2px 4px rgba(0,0,0,0.08)',
    elevation3: '0 4px 8px rgba(0,0,0,0.10)',
    elevation4: '0 8px 12px rgba(0,0,0,0.12)',
    elevation5: '0 12px 20px rgba(0,0,0,0.14)'
  },
  motion: {
    duration: { fast: 100, normal: 200, slow: 300, ultra: 700 },
    easing: {
      standard: 'cubic-bezier(0.2, 0, 0, 1)',
      decel: 'cubic-bezier(0, 0, 0.2, 1)',
      accel: 'cubic-bezier(0.4, 0, 1, 1)'
    }
  },
  zIndex: {
    base: 0,
    dropdown: 100,
    sticky: 200,
    overlay: 400,
    modal: 500,
    toast: 600,
    tooltip: 700
  },
  breakpoints: { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 },
  palettes: palettes(),
  modes: modes()
}

function palettes(): SemanticPalette {
  const neutral: Ramp10 = {
    50: 'hsl(210 40% 98%)',
    100: 'hsl(214 32% 91%)',
    200: 'hsl(212 24% 85%)',
    300: 'hsl(213 21% 77%)',
    400: 'hsl(215 19% 68%)',
    500: 'hsl(215 16% 59%)',
    600: 'hsl(215 14% 47%)',
    700: 'hsl(215 14% 34%)',
    800: 'hsl(217 15% 26%)',
    900: 'hsl(215 19% 18%)',
    950: 'hsl(222 47% 11%)'
  }
  const primary: Ramp10 = {
    50: 'hsl(210 100% 97%)',
    100: 'hsl(210 92% 90%)',
    200: 'hsl(210 92% 80%)',
    300: 'hsl(210 90% 70%)',
    400: 'hsl(210 88% 60%)',
    500: 'hsl(210 85% 50%)',
    600: 'hsl(210 85% 45%)',
    700: 'hsl(210 82% 40%)',
    800: 'hsl(210 80% 35%)',
    900: 'hsl(210 78% 28%)',
    950: 'hsl(210 70% 22%)'
  }
  const secondary: Ramp10 = {
    50: 'hsl(225 60% 97%)',
    100: 'hsl(225 48% 92%)',
    200: 'hsl(225 45% 85%)',
    300: 'hsl(225 42% 74%)',
    400: 'hsl(225 40% 65%)',
    500: 'hsl(225 38% 55%)',
    600: 'hsl(225 36% 48%)',
    700: 'hsl(225 34% 40%)',
    800: 'hsl(225 32% 32%)',
    900: 'hsl(225 30% 25%)',
    950: 'hsl(225 28% 18%)'
  }
  const success: Ramp10 = {
    50: 'hsl(145 60% 95%)',
    100: 'hsl(145 50% 88%)',
    200: 'hsl(145 48% 80%)',
    300: 'hsl(145 46% 70%)',
    400: 'hsl(145 44% 60%)',
    500: 'hsl(145 42% 50%)',
    600: 'hsl(145 42% 44%)',
    700: 'hsl(145 42% 38%)',
    800: 'hsl(145 42% 32%)',
    900: 'hsl(145 42% 24%)',
    950: 'hsl(145 42% 18%)'
  }
  const warning: Ramp10 = {
    50: 'hsl(40 100% 96%)',
    100: 'hsl(40 95% 90%)',
    200: 'hsl(40 90% 83%)',
    300: 'hsl(40 88% 75%)',
    400: 'hsl(40 85% 66%)',
    500: 'hsl(40 80% 55%)',
    600: 'hsl(40 80% 50%)',
    700: 'hsl(40 78% 45%)',
    800: 'hsl(40 76% 40%)',
    900: 'hsl(40 74% 34%)',
    950: 'hsl(40 72% 26%)'
  }
  const destructive: Ramp10 = {
    50: 'hsl(0 85% 96%)',
    100: 'hsl(0 80% 90%)',
    200: 'hsl(0 78% 82%)',
    300: 'hsl(0 76% 72%)',
    400: 'hsl(0 74% 63%)',
    500: 'hsl(0 72% 54%)',
    600: 'hsl(0 64% 48%)',
    700: 'hsl(0 62% 42%)',
    800: 'hsl(0 60% 36%)',
    900: 'hsl(0 58% 30%)',
    950: 'hsl(0 56% 24%)'
  }
  return { primary, secondary, neutral, success, warning, destructive }
}

function modes(): { light: ModeColors; dark: ModeColors } {
  const p = palettes()
  const light: ModeColors = {
    background: p.neutral[50],
    foreground: p.neutral[950],
    border: p.neutral[200],
    muted: p.neutral[100],
    mutedForeground: p.neutral[700],
    primary: p.primary[600],
    primaryForeground: p.neutral[50],
    secondary: p.secondary[200],
    secondaryForeground: p.neutral[950],
    success: p.success[600],
    successForeground: p.neutral[50],
    warning: p.warning[600],
    warningForeground: p.neutral[50],
    destructive: p.destructive[600],
    destructiveForeground: p.neutral[50],
    card: p.neutral[50],
    popover: p.neutral[50]
  }
  const dark: ModeColors = {
    background: p.neutral[950],
    foreground: p.neutral[50],
    border: p.neutral[800],
    muted: p.neutral[900],
    mutedForeground: p.neutral[300],
    primary: p.primary[400],
    primaryForeground: p.neutral[950],
    secondary: p.secondary[400],
    secondaryForeground: p.neutral[950],
    success: p.success[400],
    successForeground: p.neutral[950],
    warning: p.warning[400],
    warningForeground: p.neutral[950],
    destructive: p.destructive[400],
    destructiveForeground: p.neutral[950],
    card: p.neutral[900],
    popover: p.neutral[900]
  }
  return { light, dark }
}
