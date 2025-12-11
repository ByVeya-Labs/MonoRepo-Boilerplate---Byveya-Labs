## Objectives
- Configure Shadcn MCP via `pnpm dlx shadcn mcp init`.
- Implement a centralised, versioned shared types package for Tailark registry and project-wide types.
- Build a shared UI library with design tokens, aligned with `shadcn/ui` conventions.

## MCP Setup
- Initialise MCP server:
  - Command: `pnpm dlx shadcn mcp init`.
  - Select your MCP client and enable the server in the client.
- Validate by prompting for Tailark blocks (non-code step).

## Shared Types Package
- Structure `packages/types/`:
  - `src/tailark/` for registry/domain types.
  - `src/ui/` for UI token types (theme scales, semantic tokens).
  - `src/index.ts` barrel re-exports.
- Namespacing via module paths:
  - `@repo/types/tailark` and `@repo/types/ui`.
- TSDoc coverage and categories (`@category Tailark`, `@category UI Tokens`).
- Type tests with `tsd` in `packages/types/test/`.
- Declaration-only build to `dist/`.
- Add `@repo/types` as workspace dependency where imported to ensure Turbo build order.

## UI Library + Tokens
- Enhance `packages/ui/`:
  - Add `src/tokens/` with base and semantic tokens (colour, spacing, radius, typography).
  - Export token accessors and inferred types.
  - Provide `Theme` interface aligned with Tailwind and Radix usage.
- Consumption examples:
  - `import { tokens } from '@repo/ui';`
  - `import { Theme } from '@repo/types/ui';`

## Path Aliases
- Keep base aliases in `packages/config/tsconfig.base.json` (already present).
- Ensure `apps/web` extends or mirrors aliases; `apps/mobile` already extends base.

## Build Integration
- `types`: `tsc` declaration build to `dist`.
- `ui`: build outputs to `dist`; tokens exported from `src/tokens`.
- Turbo pipeline uses `^build`; add `@repo/types` and `@repo/ui` workspace deps in consumers.

## Versioning Strategy
- Semantic versioning for `@repo/types` and `@repo/ui` using Changesets:
  - `major`: breaking shapes or token contract changes.
  - `minor`: additive tokens/types.
  - `patch`: fixes, docs.
- Annotate TSDoc with `@since`.

## Documentation
- `packages/types/README.md`: namespacing, import patterns, versioning, TSDoc conventions.
- `packages/ui/README.md`: token taxonomy, usage with `shadcn/ui`, examples.

## Verification
- Build `types` and run `tsd` tests.
- Build `ui`; run `pnpm --filter web build` to ensure tokens and types import cleanly.
- Spot-check Tailark prompts via MCP to confirm registry types align with CLI usage.

## Deliverables
- Configured MCP initialisation (no code changes here).
- Namespaced shared types (`tailark`, `ui`) with tests and docs.
- Shared UI tokens exported from `@repo/ui` with typed `Theme` contracts.
- Changesets for semantic versioning and Turbo-integrated builds.