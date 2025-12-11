import { FlatList, Pressable, StyleSheet, View } from 'react-native'
import { Text } from '../primitives/Text'

type Conversation = { id: string; name: string | null }

type Props = {
  items: Conversation[]
  onOpen: (id: string) => void
}

export function ChatList({ items, onOpen }: Props) {
  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => onOpen(item.id)} style={styles.row}>
          <View style={styles.avatar} />
          <Text>{item.name || 'Conversation'}</Text>
        </Pressable>
      )}
    />
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#ddd' }
})

