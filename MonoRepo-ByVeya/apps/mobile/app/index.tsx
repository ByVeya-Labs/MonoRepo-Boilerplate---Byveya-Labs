import { View, StyleSheet } from 'react-native'
import { Text, Button } from '@repo/ui'

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Welcome</Text>
      <Button>Get Started</Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
})

