# UI Tokens

## Overview
- Shared, typed design tokens exposed from `@repo/ui` and backed by `@repo/types/ui`.
- Use `Tokens.tokens` for colour, spacing, radii, typography, motion, shadows, z-index and breakpoints.
 - Includes full 10-step colour ramps (50–950) and light/dark semantic tokens.

## Usage
- Import tokens:
  - `import { Tokens } from '@repo/ui'`
  - `Tokens.tokens.colors.primary`
- Import type contracts:
  - `import type { Theme } from '@repo/types/ui'`
 - Generate CSS variables for modes:
   - `import { applyTheme, setColorMode } from '@repo/ui/src/tokens/mode'`
   - `applyTheme(Tokens.tokens)` and `setColorMode('system'|'light'|'dark')`

## Mapping to Tailwind
- In `tailwind.config.js`, you can map tokens to CSS variables or direct values:
  - `colors.primary = 'hsl(var(--primary))'` with `:root` variables sourced from tokens.
- Suggested breakpoints:
  - `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`.

## Naming Conventions
- CSS variables under `:root` for light mode and `.dark` for dark mode.
- Semantic vars: `--color-{name}` and `--color-{name}-foreground`.
- Ramp vars: `--color-{palette}-{step}` e.g. `--color-primary-500`.

## Accessibility
- Foreground/background semantic pairs are selected to meet WCAG AA (≥ 4.5).
- Tests validate contrast for both light and dark modes.

## Versioning
- Semantic versioning with Changesets.
  - Additive changes: minor.
  - Breaking token contracts: major.

## Conventions
- Keep token additions additive and documented.
- Prefer semantic tokens (`background`, `foreground`, `border`, `muted`) over direct palette references.
