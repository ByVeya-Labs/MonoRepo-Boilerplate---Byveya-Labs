## Scope
- Create a single monorepo baseline (Expo mobile + Next.js web) with shared packages, Supabase backend, EAS setup, CI, and docs.
- Implement a WhatsApp‑inspired real‑time chat across mobile/web with OpenRouter AI integration.
- Add customer communications and analytics layer: Zoho Desk integration, PostHog analytics, and web/mobile tagging for Facebook Pixel, GTM, Google Ads ROAS, plus a generic pixel adapter.

## Monorepo Foundations
- `pnpm` workspaces + `turbo` pipelines (`lint`, `typecheck`, `build`, `test`).
- TS strict with project references; shared configs in `packages/config`.
- Root: `/Users/landry/Documents/Dev-Projects/MonoRepo-ByVeya`.

## Repository Layout
- `apps/mobile` — Expo managed app (`expo-router`, EAS Build/Update).
- `apps/web` — Next.js (App Router) dashboard; RN components via `react-native-web`.
- `apps/web/app/api/*` — Next.js API routes (OpenRouter proxy, Zoho Desk bridge) or Supabase Edge Functions equivalents.
- `packages/ui` — shared RN/Expo UI primitives and components.
- `packages/hooks` — shared hooks (auth, data, realtime, analytics, consent).
- `packages/utils` — shared utilities (formatting, storage, feature flags, tagging adaptor).
- `packages/types` — unified domain & API types.
- `packages/supabase` — SQL schema, migrations, `database.types.ts`, typed client.
- `packages/ai` — OpenRouter utilities (`listFreeModels`, chat API schema types).
- `packages/desk` — Zoho Desk client wrapper, endpoints, mappers.
- `packages/config` — ESLint, Prettier, TS base, Jest/Vitest, Turbo pipeline.
- `docs/` — British English documentation.
- `.github/workflows` — CI (lint/typecheck/test/build) + optional EAS workflows.

## Mobile (Expo)
- Managed workflow with `expo-router` routes in `apps/mobile/app/`.
- `app.config.ts`: `updates.url`, `runtimeVersion`, `plugins: ['expo-router']`.
- `eas.json` profiles: `development`, `preview`, `staging`, `production` with channels.
- Auth: Supabase `EXPO_PUBLIC_*` env; tokens in `expo-secure-store`.
- Analytics: PostHog RN SDK; consent gates for event capture; server‑side conversion proxies for FB/Ads.

## Web (Next.js)
- App Router; RN components via `react-native-web`.
- `next.config.js`: transpile `react-native`, `expo`, `@expo/vector-icons`; alias `'react-native$' → 'react-native-web'`.
- Analytics tags loaded via GTM container; fallbacks to direct `fbq`, `gtag` if needed; consent gating.

## Supabase Backend
- MVP schema:
  - Core: `profiles`, `items`, standard boilerplate tables with RLS.
  - Chat: `conversations`, `participants`, `messages`, `message_status`, `read_receipts`.
- Realtime: Postgres Changes on chat tables; Broadcast channels for typing/presence.
- Types: `supabase gen types typescript --schema public,storage,auth > packages/supabase/database.types.ts`.
- Typed client reused across apps and packages.

## Real‑Time Chat (WhatsApp‑inspired)
- Statuses: `sent` on insert; `delivered` via client ack/presence; `read` on room focus.
- Typing indicators: Realtime Broadcast `typing:conversation_<id>`.
- Shared hooks: `useChatConversations`, `useChatRoom`, `useTyping`, `useMessageSend`, `useReadReceipt`.
- Shared UI: `ChatList`, `ChatRoom`, `MessageBubble`, `Composer`, `TypingIndicator`, `StatusTick`.
- Routes: Mobile `app/chat/*`; Web `/chat/*`.

## OpenRouter Integration (AI)
- `packages/ai/models.ts`: `listFreeModels()` → `GET https://openrouter.ai/api/v1/models` filter slugs with `:free`.
- Proxy endpoint (server‑side only): Next.js API route or Supabase Edge Function.
- Env: `OPENROUTER_API_KEY` server‑only; clients call proxy.
- Use standard Chat Completions; stream responses to chat UI.

## Zoho Desk Integration
- OAuth 2.0 via Zoho Accounts; securely store tokens server‑side.
- Client wrapper in `packages/desk` for endpoints:
  - Contacts: create/update/list; contact form submission → ticket creation.
  - Tickets: create, update, search, status/history, tags; bug report flow.
  - Surveys: list/trigger, results fetch (if API available) or via Desk forms.
  - General communications: threads, comments, attachments.
- API routes or Edge Functions to bridge web/mobile to Desk.
- References: Zoho Desk API docs (tickets, contacts, OAuth scopes).

## Analytics & Tracking
- PostHog:
  - Web: `posthog-js` initialised via GTM or directly; capture core events.
  - Mobile: RN SDK; consistent event schema shared via `packages/types`.
- Tagging adapters (web):
  - GTM: load container; fire tags post‑consent.
  - Facebook Pixel: `fbq('init', ...)`, `fbq('track', 'PageView'/custom)` via GTM.
  - Google Ads ROAS: `gtag('config','AW-...')`, `gtag('event','purchase',{ value, currency, ... })`.
  - Generic pixel adaptor for “Pexels tracking” placeholder (to be mapped to provider).
- Mobile equivalents:
  - Prefer server‑side conversions (Facebook/Ads) via server endpoints when events occur; avoid embedding ad SDKs in managed Expo.
  - PostHog covers in‑app analytics; conversion pings sent server‑side.
- Synchronisation:
  - Event bus in `packages/utils/tracking.ts` dispatches to PostHog and queues server‑side conversions.
  - Webhook/cron workers (Edge Functions) ensure reliable delivery.

## Consent & Compliance (GDPR/CCPA)
- Consent manager:
  - Categories: `analytics`, `marketing`, `functional`; opt‑in per user.
  - Store consent in Supabase; respect consent in web/mobile.
- Data subject rights:
  - Export/delete request endpoints; audit logs.
- Tag firing gated by consent; Do Not Track respected; IP anonymisation where applicable.

## Error Handling & Monitoring
- Unified error wrapper with structured logs; redact PII.
- PostHog capture for error events; optional Sentry later.
- Healthchecks for API proxies (Zoho, OpenRouter) and realtime subscriptions.

## CI/CD
- `ci.yml`: Node + pnpm, cache, run `pnpm -w lint typecheck test build`.
- Optional EAS build/update workflows for mobile; secrets via GitHub Actions.

## Documentation (British English)
- Getting Started, Environment setup, EAS, Supabase schema/types, Chat realtime, OpenRouter proxy, Zoho Desk endpoints/scopes, Analytics tagging and consent, Error/Monitoring.

## Verification Plan
- Typecheck, lint, unit tests for hooks/utils.
- Web/mobile manual flows: messaging, typing, statuses; AI model list + chat; Zoho Desk ticket create/search; analytics events visible in PostHog; server‑side conversions fired.
- Consent toggles verified; no tags fire before opt‑in; GDPR endpoints working.

## Next Step
- Confirm the plan. I will scaffold the monorepo in the working directory and implement mobile/web apps, shared packages, Supabase schema/types, chat realtime, OpenRouter + Zoho Desk integrations, analytics tagging, consent, CI, and documentation end‑to‑end.