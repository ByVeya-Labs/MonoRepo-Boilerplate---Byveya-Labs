import { Platform } from 'react-native'

export function useVoiceRecognition() {
  const supported = Platform.OS === 'web' && !!((globalThis as any).SpeechRecognition || (globalThis as any).webkitSpeechRecognition)
  const start = (onText: (t: string) => void, opts?: { lang?: string }) => {
    if (!supported) return
    const w = globalThis as any
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition
    const recognition = new SR()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = opts?.lang || 'en-GB'
    recognition.onresult = (event: any) => {
      const t = event.results?.[0]?.[0]?.transcript || ''
      if (t) onText(t)
    }
    try {
      recognition.start()
    } catch {}
  }
  return { supported, start }
}

