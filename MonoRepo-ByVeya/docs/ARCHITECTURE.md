## Monorepo Architecture

- apps/mobile: Expo managed app with Expo Router and EAS
- apps/web: Next.js App Router dashboard rendering React Native components via react-native-web
- packages/ui: Shared UI primitives based on React Native
- packages/hooks: Shared hooks including Supabase client initialiser
- packages/utils: Shared utilities
- packages/types: Shared domain types
- packages/supabase: Typed Supabase client and database types
- packages/ai: OpenRouter utilities
- packages/desk: Zoho Desk API wrapper

## Environment
- Web: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
- Mobile: EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY, EXPO_PUBLIC_UPDATES_URL

