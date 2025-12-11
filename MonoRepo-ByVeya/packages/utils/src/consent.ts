export type ConsentCategory = 'analytics' | 'marketing' | 'functional'

export type ConsentState = Partial<Record<ConsentCategory, boolean>>

export function getConsent(): ConsentState {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem('consent')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export function setConsent(state: ConsentState) {
  if (typeof window === 'undefined') return
  localStorage.setItem('consent', JSON.stringify(state))
}

