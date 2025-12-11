import { describe, it, expect } from 'vitest'
import { MockStripeService } from '../src/mockService'

describe('MockStripeService', () => {
  const svc = new MockStripeService()
  it('creates payment intent', async () => {
    const intent = await svc.createPaymentIntent({ amount: 1000, currency: 'usd' })
    expect(intent.id).toContain('pi_')
  })
  it('creates checkout session', async () => {
    const s = await svc.createCheckoutSession()
    expect(s.url).toContain('https://')
  })
  it('creates portal session', async () => {
    const s = await svc.createPortalSession()
    expect(s.url).toContain('https://')
  })
  it('creates and cancels subscription', async () => {
    const sub = await svc.createSubscription()
    expect(sub.id).toContain('sub_')
    const c = await svc.cancelSubscription()
    expect(c.status).toBe('canceled')
  })
})
