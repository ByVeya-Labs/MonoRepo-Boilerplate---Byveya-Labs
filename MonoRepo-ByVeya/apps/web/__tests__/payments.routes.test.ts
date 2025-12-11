import { describe, it, expect } from 'vitest'
import { POST as createIntent } from '../src/app/api/payments/intents/route'
import { POST as createCheckout } from '../src/app/api/payments/checkout/route'
import { POST as createPortal } from '../src/app/api/payments/portal/route'

describe('payments api', () => {
  it('creates a payment intent', async () => {
    const req = new Request('http://localhost', { method: 'POST', body: JSON.stringify({ amount: 1000, currency: 'usd' }) }) as any
    const res = await createIntent(req)
    expect(res.ok).toBe(true)
  })
  it('creates checkout session', async () => {
    const payload = { priceId: 'price_test', mode: 'subscription', successUrl: 'https://example.com/s', cancelUrl: 'https://example.com/c' }
    const req = new Request('http://localhost', { method: 'POST', body: JSON.stringify(payload) }) as any
    const res = await createCheckout(req)
    expect(res.ok).toBe(true)
  })
  it('creates portal session', async () => {
    const payload = { customerId: 'cust_test', returnUrl: 'https://example.com' }
    const req = new Request('http://localhost', { method: 'POST', body: JSON.stringify(payload) }) as any
    const res = await createPortal(req)
    expect(res.ok).toBe(true)
  })
})
