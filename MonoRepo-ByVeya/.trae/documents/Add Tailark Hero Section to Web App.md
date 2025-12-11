## Objective
- Install `@tailark/faqs-4` using pnpm and integrate a reusable FAQ section across all pages with page-specific content via props or context, aligned with shared Tailark types and UI tokens.

## Working Directory
- Operate in `apps/web` at `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`.

## Preconditions
- Initialise shadcn/ui and Tailwind CSS (not yet present).
- Add Tailark registry to `components.json` per shared types guidance.
- MCP is already initialised (`pnpm dlx shadcn mcp init`) per doc.

## Initialise shadcn/ui + Tailwind
- Run `pnpm -C apps/web dlx shadcn@latest init`.
- If Tailwind is not added automatically:
  - `pnpm --filter web add -D tailwindcss postcss autoprefixer`.
  - Create `postcss.config.js` and `tailwind.config.ts` (content: `./src/**/*.{ts,tsx}`).
  - Add `@tailwind base; @tailwind components; @tailwind utilities;` to `src/app/globals.css`.

## Configure Tailark Registry (Shared Types)
- Update `apps/web/components.json` using `TailarkRegistryConfig` shape from `@repo/types/tailark`:
  - `{ "registries": { "@tailark": "https://tailark.com/r/{name}.json" } }`.
- Reference: Shared Types doc and Tailark docs.

## Install FAQs-4
- Command: `pnpm -C apps/web dlx shadcn add @tailark/faqs-4`.
- The CLI generates the FAQs component into `src/components/...` using shadcn/ui + Tailwind.

## Integration Architecture
- Create `src/context/faqs.tsx` with `FaqsContext` holding `{ items?: FaqItem[]; title?: string }`.
- Create `src/components/common/FAQSection.tsx` wrapper that imports the Tailark FAQs component and enforces local types, consuming `FaqsContext` when present, or props directly.
- In `src/app/layout.tsx`, render `FAQSection` at the end of `<body>` if context provides `items`. Pages without context can render `FAQSection` inline.

## Types & Tokens
- Define `FaqItem` type locally or add to `@repo/types` if needed: `{ question: string; answer: string }`.
- Use `@repo/ui` tokens (`tokens`) and `Theme` from `@repo/types/ui` to align colours, typography, spacing, and radius with your design system.

## Page-Specific Content
- Preferred: each page passes `items` to `FAQSection` directly for clarity.
- Alternative: central `faqsRegistry` keyed by pathname using `usePathname()` to auto-select FAQs for pages.

## Responsiveness & Accessibility
- Validate responsive behaviour across mobile, tablet, desktop using Tailwind utilities.
- Ensure semantic headings, accessible focus states, and proper ARIA labelling if needed.

## Verification
- With the existing `web` dev server, verify:
  - Build/types pass.
  - FAQs render correctly on each page.
  - No layout regressions.
  - Works across supported browsers.

## Documentation
- Add a section in `docs/` describing:
  - Install command `pnpm dlx shadcn add @tailark/faqs-4`.
  - How to supply page-specific FAQs via props or `FaqsContext`.
  - Styling guidance using `@repo/ui` tokens and accepted types.

## References
- Tailark registry: https://tailark.com/docs
- Shared Types guidance: `.trae/documents/Shared Types_ Tailark Registry Configuration System.md`