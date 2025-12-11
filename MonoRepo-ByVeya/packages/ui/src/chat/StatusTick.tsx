import { Text } from '../primitives/Text'

type Props = {
  status: 'sent' | 'delivered' | 'read' | undefined
}

export function StatusTick({ status }: Props) {
  if (!status || status === 'sent') return <Text>✓</Text>
  if (status === 'delivered') return <Text>✓✓</Text>
  if (status === 'read') return <Text>✓✓</Text>
  return null
}