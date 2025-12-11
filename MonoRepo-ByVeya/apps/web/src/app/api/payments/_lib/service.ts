import { StripeService, MockStripeService } from '@repo/payments'

function getService() {
  const useMock = process.env.STRIPE_MOCK === 'true'
  if (useMock) return new MockStripeService() as any
  const key = process.env.STRIPE_SECRET_KEY || ''
  return new StripeService(key)
}

export const stripeService = getService()
