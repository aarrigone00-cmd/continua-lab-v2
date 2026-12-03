import { createContext, useContext } from 'react'
import type { Session } from '@supabase/supabase-js'

export type AuthState =
  | { status: 'unconfigured' }
  | { status: 'loading' }
  | { status: 'signed-out'; error?: string }
  | { status: 'signed-in'; session: Session }

export interface AuthContextValue {
  state: AuthState
  /** Email + password sign-in, as in v1. Returns a plain-language error or null. */
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>.')
  return value
}

/** Turns Supabase auth errors into sentences the user can act on. */
export function friendlyAuthError(message: string): string {
  const m = message.toLowerCase()
  if (m.includes('invalid login credentials')) return 'That email and password do not match. Please try again.'
  if (m.includes('email not confirmed')) return 'This email has not been confirmed yet. Check your inbox for the invitation.'
  if (m.includes('failed to fetch') || m.includes('network'))
    return 'The studio could not reach the server. Check your connection; if it persists, the Supabase project may be paused.'
  if (m.includes('rate limit') || m.includes('too many')) return 'Too many attempts. Please wait a minute and try again.'
  return 'Sign-in did not work. Please try again in a moment.'
}
