## Working Directory
- `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya/apps/web`

## Landing Page Replacement
- Install blocks:
  - Hero One: `pnpm dlx shadcn add @tailark/hero-section-1`
  - Features Two: `pnpm dlx shadcn add @tailark/features-2`
- Replace `src/app/page.tsx` content:
  - Render Hero One at the top, Features Two immediately after.
  - Keep integrated FAQs via `FaqsProvider` and global `FAQSection`.
- Remove legacy CSS module layout or adapt to Tailwind utilities.

## Pages to Implement
- Pricing:
  - Install `@tailark/pricing-4` and integrate tiers, currency formatting, and callouts in `src/app/pricing/page.tsx`.
  - Optional comparator below pricing if needed.
- Contact:
  - Use `src/app/api/desk/contact/route.ts`; add `src/app/contact/page.tsx` with form, client validation, submission to that route, success and error states.
- Authentication:
  - Add `src/app/(auth)/login/page.tsx` and `src/app/(auth)/signup/page.tsx` with Supabase auth from `packages/supabase/src/client.ts`.
  - Add `src/app/(auth)/recover/page.tsx` for password reset request and completion flow.
  - Provide shared form components (inputs, buttons) using shadcn/ui primitives.

## CLI/MCP Integration
- Confirm `.mcp.json` present in `apps/web` and server initialised.
- Add a lightweight “Developer Tools” page `src/app/dev/cli/page.tsx` exposing common shadcn commands via MCP (read-only prompts or execution triggers), with safe handling and logs.

## Build & Types Remediation
- Framework config:
  - Silence Next 16 Turbopack error by adding `turbopack: {}` to `next.config.ts`, or switch build to `--webpack` consistently.
- Type errors:
  - Fix `packages/hooks/src/chat/useChatRoom.ts` by moving all `await` usage inside the existing IIFE inside `useEffect`; ensure the outer function is not `async`.
  - Add Supabase table types by importing from `packages/supabase/src/types.ts`; remove `never` inference by annotating result types.
  - Add missing path aliases in `apps/web/tsconfig.json` for `@repo/desk`, `@repo/ai`, `@repo/payments` and add workspace deps in `apps/web/package.json`.
  - Update `src/components/ui/accordion.tsx` to import `cn` from `@/src/lib/utils` (already added) and ensure `lucide-react` installed.

## Styling & Design System
- Ensure Tailwind v4 PostCSS plugin is used (`@tailwindcss/postcss`).
- Map brand colours, typography, spacing using `@repo/ui/src/tokens` and Tailwind theme extension.
- Keep copy in British English across pages.

## Testing
- Add unit tests for form validation and state logic.
- Add Playwright E2E tests covering:
  - Landing (hero, features, FAQs)
  - Pricing selection & currency
  - Contact submission
  - Auth flows (login, signup, recovery)
- Ensure CI runs tests; fix any flakiness.

## Accessibility & Performance
- Apply WCAG 2.1 AA patterns: semantic headings, accessible labels, focus-visible states, colour contrast.
- Use `next/image` with `sizes` and explicit dimensions.
- Run Lighthouse; target score ≥ 90 on key pages.

## Verification Steps
- Build scripts:
  - Align `dev` and `build` to chosen bundler; ensure zero warnings.
- Cross-browser checks: Chrome, Firefox, Safari, Edge.
- Mobile/desktop breakpoints and slow network simulation.
- Validate MCP command interactions.

## Commands (to run in apps/web)
- `pnpm dlx shadcn add @tailark/hero-section-1`
- `pnpm dlx shadcn add @tailark/features-2`
- `pnpm dlx shadcn add @tailark/pricing-4`
- If needed: `pnpm dlx shadcn add @tailark/comparator-1`
- Ensure dependencies: `pnpm add lucide-react clsx tailwind-merge`

## Deliverables
- Updated landing page, new pricing/contact/auth pages.
- CLI/MCP developer page.
- Passing build and tests, zero warnings.
- Accessibility and performance verified; documentation updated.