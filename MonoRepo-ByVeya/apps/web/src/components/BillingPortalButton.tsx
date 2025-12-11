"use client"
import { useState } from 'react'

type Props = {
  customerId: string
  returnUrl: string
}

export default function BillingPortalButton(props: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onClick() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/payments/portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-csrf-token': 'ok' },
        body: JSON.stringify({ customerId: props.customerId, returnUrl: props.returnUrl })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'portal_error')
      window.location.href = data.url
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button onClick={onClick} disabled={loading}>
      {loading ? 'Opening…' : 'Manage Billing'}
      {error && <span>{error}</span>}
    </button>
  )
}
