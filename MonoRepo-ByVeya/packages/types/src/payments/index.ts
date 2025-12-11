export type PaymentStatus = 'requires_payment_method' | 'processing' | 'succeeded' | 'canceled' | 'failed'

export type PaymentTransaction = {
  id: string
  amount: number
  currency: string
  status: PaymentStatus
  metadata?: Record<string, string>
}

export type SubscriptionPlan = {
  id: string
  name: string
  priceId: string
  amount: number
  currency: string
  interval: 'month' | 'year'
}

export type Subscription = {
  id: string
  customerId: string
  plan: SubscriptionPlan
  status: 'active' | 'trialing' | 'incomplete' | 'canceled' | 'past_due' | 'unpaid'
  currentPeriodStart: number
  currentPeriodEnd: number
  cancelAtPeriodEnd: boolean
}

export type CustomerBilling = {
  customerId: string
  email: string
  name?: string
  defaultPaymentMethod?: string
  address?: {
    line1?: string
    line2?: string
    city?: string
    state?: string
    postalCode?: string
    country?: string
  }
}

export type InvoiceLine = {
  description?: string
  amount: number
  currency: string
  quantity?: number
}

export type Invoice = {
  id: string
  number?: string
  amountPaid: number
  hostedInvoiceUrl?: string
  status: 'draft' | 'open' | 'paid' | 'uncollectible' | 'void'
  lines: InvoiceLine[]
}

export type PaymentError = {
  code: string
  message: string
  retryable?: boolean
}
