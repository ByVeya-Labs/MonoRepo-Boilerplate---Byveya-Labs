import { useEffect, useMemo, useState } from 'react'
import { createClient } from '@repo/supabase'

export function useChatConversations(userId: string) {
  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || ''
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''
    return createClient(url, key)
  }, [])
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let active = true
    ;(async () => {
      const { data: rows, error } = await supabase
        .from('conversations')
        .select('*')
        .order('created_at', { ascending: false })
      if (!active) return
      if (error) setError(error as any)
      else setData(rows || [])
      setLoading(false)
    })()
    const channel = supabase
      .channel('chat:conversations')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'conversations' }, (payload) => {
        setData((prev) => {
          if (payload.eventType === 'INSERT') return [payload.new, ...prev]
          if (payload.eventType === 'UPDATE')
            return prev.map((r) => (r.id === payload.new.id ? payload.new : r))
          if (payload.eventType === 'DELETE') return prev.filter((r) => r.id !== payload.old.id)
          return prev
        })
      })
    channel.subscribe()
    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [supabase, userId])

  return { data, loading, error }
}

