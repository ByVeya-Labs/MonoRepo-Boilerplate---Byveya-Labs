import { View, TextInput, StyleSheet } from 'react-native'
import { Text } from '../primitives/Text'
import { Button } from '../primitives/Button'
import { tokens } from '../tokens'

type Props = {
  onCreate: (name: string, members: string[]) => void
  onAdd: (userId: string) => void
  onRemove: (userId: string) => void
}

export function GroupManage({ onCreate, onAdd, onRemove }: Props) {
  let name = ''
  let member = ''
  return (
    <View style={styles.container}>
      <Text>Create Group</Text>
      <TextInput placeholder="Group name" style={styles.input} onSubmitEditing={(e) => onCreate(e.nativeEvent.text, [])} />
      <Text>Manage Members</Text>
      <View style={styles.row}>
        <TextInput placeholder="User ID" style={styles.input} onChangeText={() => {}} onSubmitEditing={(e) => onAdd(e.nativeEvent.text)} />
        <Button>Add</Button>
      </View>
      <View style={styles.row}>
        <TextInput placeholder="User ID" style={styles.input} onSubmitEditing={(e) => onRemove(e.nativeEvent.text)} />
        <Button>Remove</Button>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: tokens.space.lg, gap: tokens.space.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: tokens.space.sm },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: tokens.radius.md, paddingHorizontal: tokens.space.lg, height: 40 }
})