import { useCallback } from 'react'
import { getConsent } from '@repo/utils/src/consent'

export function useAnalytics() {
  const track = useCallback(async (event: string, properties?: Record<string, any>, distinctId?: string) => {
    const consent = getConsent()
    if (!consent.analytics) return
    await fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, properties, distinctId })
    })
  }, [])
  return { track }
}

