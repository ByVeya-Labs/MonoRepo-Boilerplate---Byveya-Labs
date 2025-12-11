import { GroupManage } from '@repo/ui'
import { useGroupManage } from '@repo/hooks/src/chat/useGroupManage'
import { useLocalSearchParams } from 'expo-router'

export default function Page() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { createGroup, addMember, removeMember } = useGroupManage()
  return (
    <GroupManage
      onCreate={(name, members) => { createGroup(name, members) }}
      onAdd={(userId) => { addMember(String(id), userId) }}
      onRemove={(userId) => { removeMember(String(id), userId) }}
    />
  )
}