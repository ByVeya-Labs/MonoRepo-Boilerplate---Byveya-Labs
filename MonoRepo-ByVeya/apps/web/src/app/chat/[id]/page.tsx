"use client"
import { ChatRoom } from '@repo/ui'
import { useChatRoom } from '@repo/hooks/src/chat/useChatRoom'
import { useState } from 'react'

type Props = { params: { id: string } }

export default function Page({ params }: Props) {
  const { messages, statuses, send, emitTyping } = useChatRoom(params.id, 'me')
  const [aiReply, setAiReply] = useState<string>('')
  async function askAI() {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'openrouter/auto:free', messages: [{ role: 'user', content: 'Summarise this chat' }] })
    })
    const data = await res.json()
    const text = data?.choices?.[0]?.message?.content || ''
    setAiReply(text)
  }
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <button onClick={askAI}>Ask AI</button>
      {aiReply && <div>{aiReply}</div>}
      <ChatRoom messages={messages} statuses={statuses} onSend={(t) => { send(t) }} onTyping={() => emitTyping()} />
    </div>
  )
}
