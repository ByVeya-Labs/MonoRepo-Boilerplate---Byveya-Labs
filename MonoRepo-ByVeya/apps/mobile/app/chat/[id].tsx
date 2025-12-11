import { ChatRoom } from '@repo/ui'
import { useChatRoom } from '@repo/hooks/src/chat/useChatRoom'
import { useLocalSearchParams } from 'expo-router'

export default function Page() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { messages, statuses, send, emitTyping } = useChatRoom(String(id), 'me')
  return <ChatRoom messages={messages} statuses={statuses} onSend={(t) => { send(t) }} onTyping={() => emitTyping()} />
}

