## Overview
- Integrate Stripe across server, shared types, web and mobile with secure, redirect-based flows
- Centralise payment logic in a new workspace package and expose Next.js API handlers
- Add comprehensive tests, CSRF and webhook signature validation, and British-English documentation

## Repository Changes
- New package `packages/payments` for Stripe service and mocks
- Shared types in `packages/types/src/payments/*`
- Next.js server endpoints in `apps/web/src/app/api/payments/*`
- Web client helpers/components under `apps/web/src/*`
- Mobile helpers/screens under `apps/mobile/app/*`
- Docs: `docs/API_PAYMENTS.md`, `docs/PAYMENTS_GUIDE_WEB.md`, `docs/PAYMENTS_GUIDE_MOBILE.md`, `docs/PAYMENTS_ERRORS.md`

## Server-side Setup
- Add Stripe SDK to `packages/payments/package.json`
- Environment variables:
  - `STRIPE_SECRET_KEY` (live/test)
  - `STRIPE_PUBLISHABLE_KEY` (client)
  - `STRIPE_WEBHOOK_SECRET` (per environment)
  - Optional: `STRIPE_PRICE_BASIC`, `STRIPE_PRICE_PRO`, `APP_URL`
- Create `packages/payments/src/stripeService.ts`:
  - Initialise Stripe client with `STRIPE_SECRET_KEY`
  - Methods: `createPaymentIntent`, `createCheckoutSession`, `createPortalSession`, `createSubscription`, `cancelSubscription`, `listInvoices`, `getCustomer`, `attachPaymentMethod`
  - Error mapping to shared `PaymentError` codes
- Create `packages/payments/src/webhooks.ts`:
  - Verify signature using raw body and `STRIPE_WEBHOOK_SECRET`
  - Handle events: `checkout.session.completed`, `payment_intent.succeeded|payment_intent.payment_failed`, `customer.subscription.created|updated|deleted`, `invoice.paid|invoice.payment_failed`
- Create `packages/payments/src/index.ts` to re-export public API
- Add lightweight mock: `packages/payments/src/mockService.ts`
  - Activated by `STRIPE_MOCK=true` or missing keys
  - Deterministic fake IDs and statuses for tests/dev

## Shared Types Implementation
- Add `packages/types/src/payments/` with:
  - `PaymentTransaction`: id, amount, currency, status, metadata
  - `SubscriptionPlan`: id, name, priceId, amount, interval
  - `Subscription`: id, customerId, plan, status, currentPeriodStart|End, cancelAtPeriodEnd
  - `CustomerBilling`: customerId, email, name, defaultPaymentMethod, address
  - `Invoice`: id, number, amountPaid, hostedInvoiceUrl, status, lines
  - `PaymentError`: code, message, retryable
  - Barrel exports in `packages/types/src/payments/index.ts`

## Payment Flow (API Endpoints)
- `apps/web/src/app/api/payments/intents/route.ts`
  - POST: create PaymentIntent via `stripeService.createPaymentIntent`
- `apps/web/src/app/api/payments/checkout/route.ts`
  - POST: create Checkout Session with priceId(s), mode one-off or subscription
  - Returns `sessionId` and `url`
- `apps/web/src/app/api/payments/webhook/route.ts`
  - POST: raw-body read, signature validation, event dispatch
  - Runtime: `nodejs` only
- `apps/web/src/app/api/payments/portal/route.ts`
  - POST: create Billing Portal Session and return `url`
- `apps/web/src/app/api/payments/subscriptions/route.ts`
  - POST: create/update/downgrade using `priceId`
  - DELETE: cancel subscription with `cancelAtPeriodEnd`
- All endpoints: origin check and CSRF token header validation, strict POST for mutations

## Client Integration
- Web (`apps/web`):
  - Add `@stripe/stripe-js`
  - Helper `src/lib/stripe.ts`: `loadStripe(NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)`
  - Component `src/components/CheckoutButton.tsx`
    - Calls `/api/payments/checkout` and `redirectToCheckout({ sessionId })`
    - Loading and error states
  - Component `src/components/BillingPortalButton.tsx` to open returned `url`
- Mobile (`apps/mobile`):
  - Helper to call `/api/payments/checkout`
  - Use `Linking.openURL(session.url)` for deep link
  - Configure `app.json` scheme if needed
  - Loading and error states in screens

## Subscription Management
- Web page `src/app/billing/page.tsx` with actions:
  - View current plan and status from `/api/payments/subscriptions` and invoices
  - Upgrade/downgrade: call `/api/payments/checkout` with subscription `priceId`
  - Update payment method / billing history: open Billing Portal via `/api/payments/portal`
- Mobile screen `app/billing/index.tsx` mirrors web functionality

## Testing Requirements
- Unit tests (Vitest) in `packages/payments/__tests__` for service methods
- Integration tests in `apps/web/__tests__` for API handlers using mock service
- End-to-end tests (Playwright) in `apps/web/e2e`:
  - Checkout flow using Stripe test keys and success URL
  - Billing Portal redirect verification
- CI: run unit and integration on PR; E2E marked as separate job with test keys

## Security Considerations
- CSRF protection:
  - Require `X-CSRF-Token` and validate session/nonce
  - Validate `Origin`/`Referer` against allowed `APP_URL`
- Webhook signatures:
  - Use `stripe.webhooks.constructEvent(rawBody, signature, STRIPE_WEBHOOK_SECRET)`
- Do not expose secret keys client-side; only `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- PCI compliance best practices:
  - Use Stripe-hosted Checkout and Billing Portal
  - No card data handled in our servers
  - Enforce HTTPS and HSTS

## Configuration
- `apps/web/.env.local` for test keys and webhook secret
- `apps/web/next.config.ts`:
  - Ensure runtime is Node for webhook route
- `turbo.json` update to include `payments` build and test pipelines
- Document price IDs mapping per environment

## Documentation
- `docs/API_PAYMENTS.md`: endpoints, payloads, responses, status codes
- `docs/PAYMENTS_GUIDE_WEB.md`: web client integration steps and examples
- `docs/PAYMENTS_GUIDE_MOBILE.md`: mobile deep linking and flows
- `docs/PAYMENTS_ERRORS.md`: error taxonomy and handling patterns
- British English throughout

## Rollout Steps
1. Create `packages/payments` with service, webhooks and mock
2. Add shared types in `packages/types/src/payments/*`
3. Implement API routes under `apps/web/src/app/api/payments/*`
4. Add web and mobile client helpers/components/screens
5. Add tests: unit, integration, Playwright E2E
6. Configure environment variables and CI
7. Write documentation under `docs/*`
8. Validate locally with Stripe test mode and sample events
