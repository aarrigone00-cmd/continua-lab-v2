import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { vi } from 'vitest'

/** Minimal stand-in for the Supabase auth client; never touches the network. */
export function fakeSupabase(opts: { session?: Session | null; signInError?: string } = {}) {
  const signInWithPassword = vi.fn(() =>
    Promise.resolve({ data: {}, error: opts.signInError ? { message: opts.signInError } : null }),
  )
  const client = {
    auth: {
      getSession: vi.fn(() => Promise.resolve({ data: { session: opts.session ?? null }, error: null })),
      onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
      signInWithPassword,
      signOut: vi.fn(() => Promise.resolve({ error: null })),
    },
  }
  return { client: client as unknown as SupabaseClient, signInWithPassword }
}

export function fakeSession(email = 'director@example.com'): Session {
  return { access_token: 't', refresh_token: 'r', expires_in: 3600, token_type: 'bearer', user: { id: 'u1', email } } as unknown as Session
}
