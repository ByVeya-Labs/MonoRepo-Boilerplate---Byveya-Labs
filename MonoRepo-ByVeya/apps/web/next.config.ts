import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ['react-native', '@repo/ui', '@repo/hooks'],
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': require.resolve('react-native-web')
    }
    return config
  }
}

export default nextConfig
