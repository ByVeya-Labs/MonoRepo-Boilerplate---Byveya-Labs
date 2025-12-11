type Currency = 'usd' | 'eur' | 'gbp'

function id(prefix: string) {
  const rnd = Math.random().toString(36).slice(2, 10)
  return `${prefix}_${rnd}`
}

export class MockStripeService {
  async createPaymentIntent(input: { amount: number; currency: Currency }) {
    return { id: id('pi'), amount: input.amount, currency: input.currency, status: 'requires_payment_method' }
  }
  async createCheckoutSession() {
    return { id: id('cs'), url: `https://checkout.stripe.dev/session/${id('sess')}` }
  }
  async createPortalSession() {
    return { id: id('bps'), url: `https://billing.stripe.dev/session/${id('sess')}` }
  }
  async createSubscription() {
    return { id: id('sub'), status: 'active' }
  }
  async cancelSubscription() {
    return { id: id('sub'), status: 'canceled' }
  }
  async listInvoices() {
    return { data: [] }
  }
  async getCustomer(customerId: string) {
    return { id: customerId, email: 'test@example.com' }
  }
}
