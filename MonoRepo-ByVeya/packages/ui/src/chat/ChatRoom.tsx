import { FlatList, StyleSheet, TextInput, View } from 'react-native'
import { useState } from 'react'
import { Text } from '../primitives/Text'
import { Button } from '../primitives/Button'
import { StatusTick } from './StatusTick'
import { tokens } from '../tokens'
import { useVoiceRecognition } from '@repo/hooks'

type Message = { id: string; sender_id: string; content: string; created_at: string }

type Props = {
  messages: Message[]
  statuses?: Record<string, 'sent' | 'delivered' | 'read'>
  onSend: (text: string) => void
  onTyping: () => void
}

export function ChatRoom({ messages, statuses, onSend, onTyping }: Props) {
  const [value, setValue] = useState('')
  const voice = useVoiceRecognition()
  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <View style={styles.messageRow}>
            <Text>{item.content}</Text>
            <StatusTick status={statuses?.[item.id]} />
          </View>
        )}
        inverted
      />
      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message"
          value={value}
          onChangeText={(t) => {
            setValue(t)
            onTyping()
          }}
          onSubmitEditing={(e) => {
            onSend(e.nativeEvent.text)
            setValue('')
          }}
        />
        <Button onPress={() => voice.start((t) => setValue((prev) => (prev ? prev + ' ' + t : t)), { lang: 'en-GB' })} disabled={!voice.supported}>Voice</Button>
        <Button onPress={() => {
          if (value.trim()) onSend(value)
          setValue('')
        }}>Send</Button>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: tokens.space.md },
  messageRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: tokens.space.sm },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: tokens.radius.md, paddingHorizontal: tokens.space.lg, height: 40 }
})
