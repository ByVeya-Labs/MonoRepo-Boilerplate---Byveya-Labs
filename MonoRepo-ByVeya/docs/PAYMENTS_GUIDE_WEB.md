# Web Integration Guide

- Install `@stripe/stripe-js`
- Set `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- Use `src/lib/stripe.ts` to load Stripe
- Use `CheckoutButton` with `priceId` and `mode`
- Handle loading and error states
- Use `BillingPortalButton` to open Stripe portal
- Ensure `APP_URL` matches site origin
