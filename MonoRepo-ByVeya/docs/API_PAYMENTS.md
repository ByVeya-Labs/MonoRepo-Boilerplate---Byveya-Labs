# Payments API

- POST `/api/payments/intents`: Create PaymentIntent
  - Body: `{ amount, currency, customerId?, metadata? }`
  - Returns: `{ id, clientSecret }`
- POST `/api/payments/checkout`: Create Checkout Session
  - Body: `{ priceId? | lineItems[], mode, successUrl, cancelUrl, customerId?, metadata? }`
  - Returns: `{ id, url }`
- POST `/api/payments/portal`: Create Billing Portal Session
  - Body: `{ customerId, returnUrl }`
  - Returns: `{ id, url }`
- POST `/api/payments/webhook`: Stripe webhook receiver
  - Headers: `stripe-signature`
  - Validates signature and responds `200`
- POST `/api/payments/subscriptions`: Create/Update subscription
  - Body: `{ customerId, priceId, trialPeriodDays?, metadata? }`
  - Returns: `{ id, status }`
- DELETE `/api/payments/subscriptions?id=...&cancelAtPeriodEnd=...`: Cancel subscription
  - Returns: `{ id, status }`

Security
- Require `X-CSRF-Token` header for mutation endpoints
- Validate `Origin`/`Referer` against `APP_URL`
- Never include secret keys in client payloads
