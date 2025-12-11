import { ChatList } from '@repo/ui'
import { useChatConversations } from '@repo/hooks/src/chat/useChatConversations'
import { router } from 'expo-router'

export default function Page() {
  const { data } = useChatConversations('me')
  return <ChatList items={data} onOpen={(id) => router.push(`/chat/${id}`)} />
}

