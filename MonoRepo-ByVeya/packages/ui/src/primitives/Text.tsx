import { Text as RNText, StyleSheet } from 'react-native'
import { tokens } from '../tokens'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export function Text({ children }: Props) {
  return <RNText style={styles.text}>{children as any}</RNText>
}

const styles = StyleSheet.create({
  text: {
    color: tokens.color.text,
    fontSize: 16
  }
})
