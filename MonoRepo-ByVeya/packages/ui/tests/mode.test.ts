import { describe, it, expect, beforeEach } from 'vitest'
import { tokens } from '../src/tokens'
import { applyTheme, setColorMode, getColorMode, resolveMode, generateCSS } from '../src/tokens/mode'

const mm = (value: 'light' | 'dark') => {
  // @ts-ignore
  window.matchMedia = (query: string) => ({ matches: value === 'dark', media: query, onchange: null, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false })
}

const toRGB = (hsl: string) => {
  const [h, s, l] = hsl
    .replace(/hsl\(|\)/g, '')
    .split(' ')
    .map((v, i) => (i === 0 ? parseFloat(v) : parseFloat(v.replace('%', ''))))
  const a = s / 100
  const b = l / 100
  const k = (n: number) => (n + h / 30) % 12
  const c = a * Math.min(b, 1 - b)
  const f = (n: number) => b - c * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  const r = Math.round(255 * f(0))
  const g = Math.round(255 * f(8))
  const bl = Math.round(255 * f(4))
  return [r, g, bl]
}

const luminance = (rgb: number[]) => {
  const srgb = rgb.map(v => v / 255).map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2]
}

const contrast = (a: string, b: string) => {
  const l1 = luminance(toRGB(a))
  const l2 = luminance(toRGB(b))
  const hi = Math.max(l1, l2)
  const lo = Math.min(l1, l2)
  return (hi + 0.05) / (lo + 0.05)
}

describe('mode resolver', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  it('generates CSS variables with ramps and modes', () => {
    const css = generateCSS(tokens)
    expect(css).toContain(':root')
    expect(css).toContain('--color-primary-500')
    expect(css).toContain('.dark')
  })

  it('applies theme CSS to the document head', () => {
    applyTheme(tokens)
    const style = document.getElementById('ui-tokens')
    expect(style).toBeTruthy()
    expect(style!.textContent).toContain('--color-background')
  })

  it('resolves system mode and toggles class', () => {
    mm('dark')
    setColorMode('system')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(resolveMode(getColorMode())).toBe('dark')
    mm('light')
    setColorMode('system')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})

describe('accessibility', () => {
  it('foreground/background meet AA contrast for light mode', () => {
    const ratio = contrast(tokens.modes.light.foreground, tokens.modes.light.background)
    expect(ratio).toBeGreaterThanOrEqual(4.5)
  })
  it('foreground/background meet AA contrast for dark mode', () => {
    const ratio = contrast(tokens.modes.dark.foreground, tokens.modes.dark.background)
    expect(ratio).toBeGreaterThanOrEqual(4.5)
  })
})

