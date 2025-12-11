import { useMemo } from 'react'
import { createClient } from '@repo/supabase'

export function useSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL || ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''
  return useMemo(() => createClient(url, key), [url, key])
}

