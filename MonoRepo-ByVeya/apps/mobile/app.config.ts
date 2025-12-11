import { ExpoConfig } from 'expo/config'

const config: ExpoConfig = {
  name: 'ByVeya Mobile',
  slug: 'byveya-mobile',
  version: '0.1.0',
  scheme: 'byveya',
  plugins: ['expo-router'],
  updates: {
    url: process.env.EXPO_PUBLIC_UPDATES_URL || ''
  },
  runtimeVersion: {
    policy: 'appVersion'
  }
}

export default config
