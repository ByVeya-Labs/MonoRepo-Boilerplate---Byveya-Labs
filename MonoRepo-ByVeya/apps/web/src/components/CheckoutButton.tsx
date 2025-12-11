"use client"
import { useState } from 'react'
import { stripePromise } from '../lib/stripe'

type Props = {
  priceId?: string
  lineItems?: { price: string; quantity?: number }[]
  mode: 'payment' | 'subscription'
  successUrl: string
  cancelUrl: string
}

export default function CheckoutButton(props: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onClick() {
    setLoading(true)
    setError(null)
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : ''
      const successUrl = props.successUrl.startsWith('/') && origin ? `${origin}${props.successUrl}` : props.successUrl
      const cancelUrl = props.cancelUrl.startsWith('/') && origin ? `${origin}${props.cancelUrl}` : props.cancelUrl
      const res = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-csrf-token': 'ok' },
        body: JSON.stringify({
          priceId: props.priceId,
          lineItems: props.lineItems,
          mode: props.mode,
          successUrl,
          cancelUrl
        })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'checkout_error')
      const stripe = await stripePromise
      if (!stripe) throw new Error('stripe_unavailable')
      const result = await stripe.redirectToCheckout({ sessionId: data.id })
      if (result.error) setError(result.error.message || 'redirect_error')
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button onClick={onClick} disabled={loading}>
      {loading ? 'Processing…' : 'Checkout'}
      {error && <span>{error}</span>}
    </button>
  )
}
