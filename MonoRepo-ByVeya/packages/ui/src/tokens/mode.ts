import type { Theme } from '@repo/types/ui'

export type ColorMode = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'color-mode'
const STYLE_ID = 'ui-tokens'

export const getSystemMode = (): 'light' | 'dark' =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export const getColorMode = (): ColorMode =>
  typeof window === 'undefined' ? 'light' : (localStorage.getItem(STORAGE_KEY) as ColorMode) || 'system'

export const resolveMode = (mode: ColorMode): 'light' | 'dark' => (mode === 'system' ? getSystemMode() : mode)

export const setColorMode = (mode: ColorMode) => {
  if (typeof document === 'undefined') return
  localStorage.setItem(STORAGE_KEY, mode)
  const resolved = resolveMode(mode)
  document.documentElement.classList.toggle('dark', resolved === 'dark')
}

export const generateCSS = (theme: Theme) => {
  const toVars = (m: Theme['modes']['light']) => `
    --color-background: ${m.background};
    --color-foreground: ${m.foreground};
    --color-border: ${m.border};
    --color-muted: ${m.muted};
    --color-muted-foreground: ${m.mutedForeground};
    --color-primary: ${m.primary};
    --color-primary-foreground: ${m.primaryForeground};
    --color-secondary: ${m.secondary};
    --color-secondary-foreground: ${m.secondaryForeground};
    --color-success: ${m.success};
    --color-success-foreground: ${m.successForeground};
    --color-warning: ${m.warning};
    --color-warning-foreground: ${m.warningForeground};
    --color-destructive: ${m.destructive};
    --color-destructive-foreground: ${m.destructiveForeground};
    --color-card: ${m.card};
    --color-popover: ${m.popover};
  `
  const ramps = (p: Theme['palettes']) => {
    const entries = Object.entries(p)
    const vars = entries
      .map(([k, ramp]) =>
        Object.entries(ramp)
          .map(([step, value]) => `--color-${k}-${step}: ${value};`)
          .join('\n')
      )
      .join('\n')
    return vars
  }
  const lightVars = toVars(theme.modes.light)
  const darkVars = toVars(theme.modes.dark)
  const paletteVars = ramps(theme.palettes)
  return `:root{${paletteVars}\n${lightVars}}\n.dark{${darkVars}}`
}

export const applyTheme = (theme: Theme) => {
  if (typeof document === 'undefined') return
  const css = generateCSS(theme)
  let node = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!node) {
    node = document.createElement('style')
    node.id = STYLE_ID
    document.head.appendChild(node)
  }
  node.textContent = css
}

