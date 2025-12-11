import { Pressable, Text, StyleSheet } from 'react-native'
import { tokens } from '../tokens'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  onPress?: () => void
  disabled?: boolean
}

export function Button({ children, onPress, disabled }: Props) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={styles.btn}>
      <Text style={styles.label}>{children as any}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: tokens.space.sm + 2,
    paddingHorizontal: tokens.space.lg,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.primary
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
})
