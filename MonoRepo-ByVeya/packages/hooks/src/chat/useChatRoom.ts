import { useEffect, useMemo, useRef, useState } from 'react'
import { createClient } from '@repo/supabase'

export function useChatRoom(conversationId: string, userId: string) {
  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || ''
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''
    return createClient(url, key)
  }, [])
  const [messages, setMessages] = useState<any[]>([])
  const [typingUsers, setTypingUsers] = useState<Record<string, number>>({})
  const [participants, setParticipants] = useState<any[]>([])
  const [statuses, setStatuses] = useState<Record<string, 'sent' | 'delivered' | 'read'>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const timer = useRef<any>()

  useEffect(() => {
    let active = true
    ;(async () => {
      const { data: rows, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(50)
      if (!active) return
      if (error) setError(error as any)
      else setMessages(rows || [])
      setLoading(false)
    })()

    const { data: parts } = await supabase
      .from('participants')
      .select('*')
      .eq('conversation_id', conversationId)
    setParticipants(parts || [])
    const ids = (messages || []).map((m) => m.id)
    if (ids.length) {
      const { data: statRows } = await supabase
        .from('message_status')
        .select('*')
        .in('message_id', ids)
      const agg: Record<string, 'sent' | 'delivered' | 'read'> = {}
      statRows?.forEach((s) => {
        const cur = agg[s.message_id] || 'sent'
        const next = s.status === 'read' ? 'read' : s.status === 'delivered' ? (cur === 'read' ? 'read' : 'delivered') : cur
        agg[s.message_id] = next
      })
      setStatuses(agg)
    }

    const changes = supabase
      .channel(`chat:messages:${conversationId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
        (payload) => {
          setMessages((prev) => {
            if (payload.eventType === 'INSERT') return [payload.new, ...prev]
            if (payload.eventType === 'UPDATE') return prev.map((m) => (m.id === payload.new.id ? payload.new : m))
            if (payload.eventType === 'DELETE') return prev.filter((m) => m.id !== payload.old.id)
            return prev
          })
        }
      )
    const statusChan = supabase
      .channel(`status:${conversationId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'message_status' }, (payload) => {
        const s = payload.new as any
        setStatuses((prev) => {
          const cur = prev[s.message_id] || 'sent'
          const next = s.status === 'read' ? 'read' : s.status === 'delivered' ? (cur === 'read' ? 'read' : 'delivered') : cur
          return { ...prev, [s.message_id]: next }
        })
      })
    const typing = supabase
      .channel(`typing:${conversationId}`, { config: { broadcast: { self: true } } })
      .on('broadcast', { event: 'typing' }, ({ payload }) => {
        const id = payload?.userId as string
        setTypingUsers((prev) => ({ ...prev, [id]: Date.now() }))
        clearTimeout(timer.current)
        timer.current = setTimeout(() => {
          setTypingUsers((prev) => {
            const next: Record<string, number> = {}
            Object.entries(prev).forEach(([k, t]) => {
              if (Date.now() - t < 2000) next[k] = t
            })
            return next
          })
        }, 1500)
      })
    changes.subscribe()
    statusChan.subscribe()
    typing.subscribe()
    return () => {
      supabase.removeChannel(changes)
      supabase.removeChannel(statusChan)
      supabase.removeChannel(typing)
    }
  }, [supabase, conversationId])

  async function send(content: string) {
    const { data, error } = await supabase.from('messages').insert({ conversation_id: conversationId, sender_id: userId, content }).select('*').single()
    if (error) throw error
    await supabase.from('message_status').upsert({ message_id: data.id, user_id: userId, status: 'sent' })
    return data
  }

  function emitTyping() {
    supabase.channel(`typing:${conversationId}`).send({ type: 'broadcast', event: 'typing', payload: { userId } })
  }

  async function markRead(messageId: string) {
    await supabase.from('message_status').upsert({ message_id: messageId, user_id: userId, status: 'read' })
    await supabase.from('read_receipts').upsert({ message_id: messageId, user_id: userId })
  }

  return { messages, typingUsers, statuses, participants, loading, error, send, emitTyping, markRead }
}

