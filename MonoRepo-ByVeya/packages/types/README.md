# Shared Types: Tailark Registry & UI Tokens

## Purpose
- Centralise type definitions for Tailark registry configuration and UI tokens across the monorepo.
- Ensure consistent, documented, versioned types with clear import ergonomics.

## Import Patterns
- Tailark registry types:
  - `import { TailarkRegistryConfig, TailarkBlockId } from '@repo/types/tailark'`
- UI token contracts:
  - `import type { Theme } from '@repo/types/ui'`

## Namespacing
- Tailark types live under `@repo/types/tailark`.
- UI token types live under `@repo/types/ui`.

## Versioning
- Semantic versioning powered by Changesets.
  - Major: breaking type changes.
  - Minor: additive fields/types.
  - Patch: documentation and fixes without surface changes.
- Each exported API is annotated with TSDoc `@since`.

## TSDoc Conventions
- All exported types require TSDoc with `@category`, `@remarks`, `@example` where useful.

## Type Tests
- `pnpm --filter @repo/types test` runs `tsd` tests under `packages/types/test`.

## Build & Consumption
- Declarations are emitted to `packages/types/dist`.
- Turbo ensures `@repo/types` builds before consumers via workspace dependencies.

## MCP & Tailark
- Configure Shadcn MCP: `pnpm dlx shadcn mcp init` and enable the server in your client.
- Registry example for `components.json`:
  - `{ "registries": { "@tailark": "https://tailark.com/r/{name}.json" } }`

