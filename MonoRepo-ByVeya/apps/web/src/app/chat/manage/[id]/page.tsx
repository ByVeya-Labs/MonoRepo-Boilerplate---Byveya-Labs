"use client"
import { GroupManage } from '@repo/ui'
import { useGroupManage } from '@repo/hooks/src/chat/useGroupManage'

export default function Page({ params }: { params: { id: string } }) {
  const { createGroup, addMember, removeMember } = useGroupManage()
  return (
    <div style={{ padding: 24 }}>
      <GroupManage
        onCreate={(name, members) => { createGroup(name, members) }}
        onAdd={(userId) => { addMember(params.id, userId) }}
        onRemove={(userId) => { removeMember(params.id, userId) }}
      />
    </div>
  )
}