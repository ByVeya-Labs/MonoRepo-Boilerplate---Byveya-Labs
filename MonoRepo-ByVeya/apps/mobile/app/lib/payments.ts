export async function createCheckoutSession(input: { priceId?: string; lineItems?: { price: string; quantity?: number }[]; mode: 'payment' | 'subscription'; successUrl: string; cancelUrl: string }) {
  const res = await fetch(`${process.env.EXPO_PUBLIC_WEB_URL}/api/payments/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error || 'checkout_error')
  return data
}

export async function createBillingPortal(input: { customerId: string; returnUrl: string }) {
  const res = await fetch(`${process.env.EXPO_PUBLIC_WEB_URL}/api/payments/portal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input)
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error || 'portal_error')
  return data
}
