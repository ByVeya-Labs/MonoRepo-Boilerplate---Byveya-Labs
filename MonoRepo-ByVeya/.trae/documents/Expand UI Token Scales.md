## Objectives
- Expand the shared UI token system with comprehensive, production-ready scales.
- Keep changes additive and fully typed, with TSDoc and semantic versioning.

## Token Taxonomy (Additive)
- Colours
  - Base ramps: `neutral`, `primary`, `secondary`, `accent`, `success`, `warning`, `destructive` with steps `50–950`.
  - Semantic tokens: `background`, `foreground`, `border`, `muted`, `mutedForeground`, `card`, `popover` plus state variants `default/hover/active/focus/disabled`.
  - Dark mode set: parallel semantic mapping with keys `dark.background`, `dark.foreground`, etc., or separate `theme.mode` switch.
  - Opacity tokens: `o/0–100` for overlay patterns.
- Spacing & Sizing
  - Spacing ramp: `1–16` units (2,4,6,8,...,64).
  - Size scale: `component` sizes (`xs–2xl`) for controls.
  - Container widths and breakpoints (`sm, md, lg, xl, 2xl`).
- Radii & Border
  - Radii ramp: `none, xs, sm, md, lg, xl, full`.
  - Border widths: `hairline, thin, normal, thick`.
- Typography
  - Fonts: families and fallbacks.
  - Size ramp: `10–24`.
  - Line-heights: `tight, normal, relaxed`.
  - Weights: `100–900` steps.
  - Letter-spacing tokens: `tight, normal, wide`.
- Elevation & Overlays
  - Shadows: `elevation/0–5`.
  - Overlay colour + opacity.
- Motion
  - Durations: `fast–ultra` (75–700ms).
  - Easing: `standard, decel, accel` cubic-bezier.
- Z-Index
  - Levels: `base, dropdown, sticky, overlay, modal, toast, tooltip`.

## Types & Structure
- Update `@repo/types/ui` `Theme` interface to include expanded groups:
  - `colors`, `radius`, `borderWidth`, `spacing`, `size`, `typography`, `shadow`, `motion`, `zIndex`, `breakpoints`.
- Provide TSDoc for all new fields and categories.
- Keep additive changes for a `minor` version bump via Changesets.

## Implementation
- Extend `packages/ui/src/tokens/index.ts` to provide values for the new tokens while importing `Theme` from `@repo/types/ui`.
- Preserve existing exports (`Tokens.tokens`) and add named exports for common ramps if helpful (optional).

## Tests
- Add `tsd` tests in `packages/types/test/ui.test-d.ts` to validate assignability and presence of new keys.

## Documentation
- Update `packages/types/README.md` and add `packages/ui/README.md` to describe the expanded token taxonomy, examples of usage, and Tailwind mapping guidance.

## Verification
- Typecheck `@repo/ui` and `web` to confirm alias resolution and token usage.
- Run `tsd` tests and ensure all pass.

## Deliverables
- Updated `Theme` type and token object implementations with TSDoc.
- Passing type tests and refreshed documentation.
- Changeset for a minor release of `@repo/types` and `@repo/ui`. 