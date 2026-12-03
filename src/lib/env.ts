/**
 * Reads the public Supabase settings from Vite env vars.
 *
 * Only the publishable key (or the legacy "anon" key) may reach the browser.
 * If someone pastes a secret / service_role key by mistake, we refuse it
 * instead of shipping it: the app shows the "not configured" screen.
 */

export interface RawEnv {
  VITE_SUPABASE_URL?: string | undefined
  VITE_SUPABASE_PUBLISHABLE_KEY?: string | undefined
  VITE_SUPABASE_ANON_KEY?: string | undefined
}

export type SupabaseConfig =
  | { status: 'configured'; url: string; publishableKey: string }
  | { status: 'missing'; missing: ('VITE_SUPABASE_URL' | 'VITE_SUPABASE_PUBLISHABLE_KEY')[] }
  | { status: 'invalid'; reason: string }

function clean(value: string | undefined): string {
  return (value ?? '').trim()
}

/** True for keys that must never be in browser code. */
export function isSecretKey(key: string): boolean {
  if (key.startsWith('sb_secret_')) return true
  // Legacy JWT keys: the payload says which role they carry.
  const parts = key.split('.')
  if (parts.length === 3 && parts[1]) {
    try {
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))) as unknown
      if (typeof payload === 'object' && payload !== null && 'role' in payload) {
        return (payload as { role: unknown }).role === 'service_role'
      }
    } catch {
      return false
    }
  }
  return false
}

export function readSupabaseConfig(env: RawEnv): SupabaseConfig {
  const url = clean(env.VITE_SUPABASE_URL)
  const publishableKey = clean(env.VITE_SUPABASE_PUBLISHABLE_KEY) || clean(env.VITE_SUPABASE_ANON_KEY)

  const missing: ('VITE_SUPABASE_URL' | 'VITE_SUPABASE_PUBLISHABLE_KEY')[] = []
  if (!url) missing.push('VITE_SUPABASE_URL')
  if (!publishableKey) missing.push('VITE_SUPABASE_PUBLISHABLE_KEY')
  if (missing.length > 0) return { status: 'missing', missing }

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return { status: 'invalid', reason: 'VITE_SUPABASE_URL is not a valid web address.' }
  }
  const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1'
  if (parsed.protocol !== 'https:' && !isLocal) {
    return { status: 'invalid', reason: 'VITE_SUPABASE_URL must start with https://.' }
  }

  if (isSecretKey(publishableKey)) {
    return {
      status: 'invalid',
      reason:
        'A secret (service role) key was supplied. Only the publishable key may be used in the browser. Remove it from the env file and rotate it in Supabase.',
    }
  }

  return { status: 'configured', url: url.replace(/\/+$/, ''), publishableKey }
}
