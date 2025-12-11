"use client"
import Link from 'next/link'
import { ChatList } from '@repo/ui'
import { useChatConversations } from '@repo/hooks/src/chat/useChatConversations'

export default function Page() {
  const { data } = useChatConversations('me')
  function open(id: string) {}
  return (
    <div style={{ padding: 24 }}>
      <h1>Chats</h1>
      <ChatList items={data} onOpen={(id) => { open(id) }} />
      <ul>
        {data.map((c: any) => (
          <li key={c.id}><Link href={`/chat/${c.id}`}>{c.name || 'Conversation'}</Link></li>
        ))}
      </ul>
    </div>
  )
}
