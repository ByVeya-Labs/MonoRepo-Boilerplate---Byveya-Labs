/**
 * @category UI Tokens
 * @since 0.2.0
 */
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

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type RadiusScale = {
  none: number
  sm: number
  md: number
  lg: number
  full: number
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type SpacingScale = {
  xs: number
  sm: number
  md: number
  lg: number
  xl: number
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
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

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type BorderWidthScale = {
  hairline: number
  thin: number
  normal: number
  thick: number
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type SizeScale = {
  xs: number
  sm: number
  md: number
  lg: number
  xl: number
  '2xl': number
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type Breakpoints = {
  sm: number
  md: number
  lg: number
  xl: number
  '2xl': number
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type ShadowScale = {
  elevation0: string
  elevation1: string
  elevation2: string
  elevation3: string
  elevation4: string
  elevation5: string
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type MotionScale = {
  duration: {
    fast: number
    normal: number
    slow: number
    ultra: number
  }
  easing: {
    standard: string
    decel: string
    accel: string
  }
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export type ZIndexScale = {
  base: number
  dropdown: number
  sticky: number
  overlay: number
  modal: number
  toast: number
  tooltip: number
}

/**
 * @category UI Tokens
 * @since 0.2.0
 */
export interface Theme {
  colors: ColorScale
  radius: RadiusScale
  borderWidth: BorderWidthScale
  spacing: SpacingScale
  size: SizeScale
  typography: TypographyScale
  shadow: ShadowScale
  motion: MotionScale
  zIndex: ZIndexScale
  breakpoints: Breakpoints
  palettes: SemanticPalette
  modes: {
    light: ModeColors
    dark: ModeColors
  }
}

export type Ramp10 = {
  50: string
  100: string
  200: string
  300: string
  400: string
  500: string
  600: string
  700: string
  800: string
  900: string
  950: string
}

export type SemanticPalette = {
  primary: Ramp10
  secondary: Ramp10
  neutral: Ramp10
  success: Ramp10
  warning: Ramp10
  destructive: Ramp10
}

export type ModeColors = {
  background: string
  foreground: string
  border: string
  muted: string
  mutedForeground: string
  primary: string
  primaryForeground: string
  secondary: string
  secondaryForeground: string
  success: string
  successForeground: string
  warning: string
  warningForeground: string
  destructive: string
  destructiveForeground: string
  card: string
  popover: string
}
