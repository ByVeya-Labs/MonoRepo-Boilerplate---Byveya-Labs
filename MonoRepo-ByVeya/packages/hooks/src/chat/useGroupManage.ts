import { useMemo } from 'react'
import { createClient } from '@repo/supabase'

export function useGroupManage() {
  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || ''
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''
    return createClient(url, key)
  }, [])
  async function createGroup(name: string, memberIds: string[]) {
    const { data: convo, error } = await supabase.from('conversations').insert({ name, is_group: true }).select('*').single()
    if (error) throw error
    await supabase.from('participants').insert(memberIds.map((u) => ({ conversation_id: convo.id, user_id: u, role: 'member' })))
    return convo
  }
  async function addMember(conversationId: string, userId: string) {
    await supabase.from('participants').insert({ conversation_id: conversationId, user_id: userId, role: 'member' })
  }
  async function removeMember(conversationId: string, userId: string) {
    await supabase.from('participants').delete().eq('conversation_id', conversationId).eq('user_id', userId)
  }
  return { createGroup, addMember, removeMember }
}