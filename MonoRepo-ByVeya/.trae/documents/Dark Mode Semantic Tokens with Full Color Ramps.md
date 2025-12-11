## Objectives
- Build a comprehensive light/dark semantic token system with 10-step colour ramps (50–950) and a mode-aware resolver.
- Use CSS custom properties for all colour values, ensure WCAG AA, and provide types, docs, and tests.

## Token System
- Add typed colour ramps to `@repo/types/ui`:
  - `Ramp10` with keys `50–950`.
  - `SemanticPalette` for `primary, secondary, neutral, success, warning, destructive`.
  - `ModeColors` holding semantic tokens for each mode.
  - Extend `Theme` with `palettes` and `modes` (light/dark) while keeping existing fields intact.
- Implement full palettes and mode semantics in `@repo/ui/src/tokens/index.ts`.

## CSS Variables
- Generate CSS custom properties for `:root` (light) and `.dark` (dark) using tokens.
- Provide a helper to inject CSS and update variables consistently across the app.

## Mode Resolver
- Implement a resolver in `@repo/ui/src/tokens/mode.ts`:
  - Detect system preference via `matchMedia`.
  - Manual override with localStorage (`color-mode`) and class toggle (`.dark`).
  - API: `applyTheme(theme)`, `setColorMode(mode)`, `getColorMode()`, `resolveMode(mode)`, `generateCSS(theme)`.

## Accessibility
- Ensure foreground/background semantic pairs meet WCAG AA (≥ 4.5 contrast).
- Provide tests to validate contrast for both modes.

## Documentation
- Expand `packages/ui/README.md` with naming conventions, CSS variable names, mode usage and examples.

## Testing
- `vitest` tests in `@repo/ui`:
  - Mode switching and CSS variable injection.
  - Contrast ratio checks for semantic pairs.
- `tsd` tests in `@repo/types` to validate types for ramps and modes.

## Deliverables
- Complete palette definitions and mode semantics.
- Mode-aware resolver implementation with CSS variables.
- Documentation and example usage.
- Tests covering functionality and accessibility.