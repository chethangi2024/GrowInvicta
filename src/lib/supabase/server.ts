import 'server-only'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

export const GROWINVICTA_WEBSITE_ID = process.env.GROWINVICTA_WEBSITE_ID || '47b98c6d-aa61-4b37-9088-bef475605b94'

let cachedClient: SupabaseClient | null = null

export function getSupabaseServerClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient

  const url = process.env.SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) {
    return null
  }

  cachedClient = createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
  return cachedClient
}
