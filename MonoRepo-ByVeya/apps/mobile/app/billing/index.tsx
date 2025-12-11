import { useState } from 'react'
import { Linking, Platform } from 'react-native'
import { createBillingPortal, createCheckoutSession } from '../lib/payments'

export default function BillingScreen() {
  const [loadingPortal, setLoadingPortal] = useState(false)
  const [loadingCheckout, setLoadingCheckout] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function openPortal() {
    setLoadingPortal(true)
    setError(null)
    try {
      const data = await createBillingPortal({ customerId: 'cust_test', returnUrl: `${process.env.EXPO_PUBLIC_WEB_URL}` })
      await Linking.openURL(data.url)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoadingPortal(false)
    }
  }

  async function checkout() {
    setLoadingCheckout(true)
    setError(null)
    try {
      const successUrl = `${process.env.EXPO_PUBLIC_WEB_URL}/billing/success`
      const cancelUrl = `${process.env.EXPO_PUBLIC_WEB_URL}/billing/cancel`
      const data = await createCheckoutSession({ priceId: process.env.EXPO_PUBLIC_PRICE_ID as string, mode: 'subscription', successUrl, cancelUrl })
      const target = Platform.OS === 'web' ? data.url : data.url
      await Linking.openURL(target)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoadingCheckout(false)
    }
  }

  return (
    <>
      <button onPress={checkout} disabled={loadingCheckout}>{loadingCheckout ? 'Processing…' : 'Subscribe'}</button>
      <button onPress={openPortal} disabled={loadingPortal}>{loadingPortal ? 'Opening…' : 'Manage Billing'}</button>
      {error && <span>{error}</span>}
    </>
  )
}
