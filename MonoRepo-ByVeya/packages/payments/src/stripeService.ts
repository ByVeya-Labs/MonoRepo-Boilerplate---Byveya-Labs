import Stripe from 'stripe'

type Currency = 'usd' | 'eur' | 'gbp'

export type CreateIntentInput = {
  amount: number
  currency: Currency
  customerId?: string
  metadata?: Record<string, string>
}

export type CreateCheckoutInput = {
  priceId?: string
  lineItems?: { price: string; quantity?: number }[]
  mode: 'payment' | 'subscription'
  customerId?: string
  successUrl: string
  cancelUrl: string
  metadata?: Record<string, string>
}

export type CreatePortalInput = {
  customerId: string
  returnUrl: string
}

export type CreateSubscriptionInput = {
  customerId: string
  priceId: string
  trialPeriodDays?: number
  metadata?: Record<string, string>
}

export class StripeService {
  private stripe: Stripe

  constructor(secretKey: string) {
    this.stripe = new Stripe(secretKey, { apiVersion: '2024-06-20' })
  }

  async createPaymentIntent(input: CreateIntentInput) {
    const intent = await this.stripe.paymentIntents.create({
      amount: input.amount,
      currency: input.currency,
      customer: input.customerId,
      metadata: input.metadata,
      automatic_payment_methods: { enabled: true }
    })
    return intent
  }

  async createCheckoutSession(input: CreateCheckoutInput) {
    const session = await this.stripe.checkout.sessions.create({
      mode: input.mode,
      line_items: input.lineItems ?? (input.priceId ? [{ price: input.priceId, quantity: 1 }] : undefined),
      customer: input.customerId,
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      metadata: input.metadata,
      allow_promotion_codes: true
    })
    return session
  }

  async createPortalSession(input: CreatePortalInput) {
    const session = await this.stripe.billingPortal.sessions.create({
      customer: input.customerId,
      return_url: input.returnUrl
    })
    return session
  }

  async createSubscription(input: CreateSubscriptionInput) {
    const sub = await this.stripe.subscriptions.create({
      customer: input.customerId,
      items: [{ price: input.priceId }],
      trial_period_days: input.trialPeriodDays,
      metadata: input.metadata
    })
    return sub
  }

  async cancelSubscription(subscriptionId: string, cancelAtPeriodEnd: boolean) {
    const sub = await this.stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: cancelAtPeriodEnd
    })
    return sub
  }

  async listInvoices(customerId: string, limit = 20) {
    const invoices = await this.stripe.invoices.list({ customer: customerId, limit })
    return invoices
  }

  async getCustomer(customerId: string) {
    const customer = await this.stripe.customers.retrieve(customerId)
    return customer
  }
}
