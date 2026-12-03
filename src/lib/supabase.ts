import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { readSupabaseConfig, type SupabaseConfig } from './env'

/** Public Supabase settings for this build (never contains a secret key). */
export const supabaseConfig: SupabaseConfig = readSupabaseConfig({
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_PUBLISHABLE_KEY: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
})

/**
 * Browser client, or `null` when the app is not configured. Uses only the
 * publishable key; every table is protected by Row Level Security.
 * Typed table definitions arrive once Lina's baseline migration exists
 * (`supabase gen types typescript`).
 */
export const supabase: SupabaseClient | null =
  supabaseConfig.status === 'configured'
    ? createClient(supabaseConfig.url, supabaseConfig.publishableKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null
