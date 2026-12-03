import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { supabase as defaultClient } from '../lib/supabase'
import { AuthContext, friendlyAuthError, type AuthContextValue, type AuthState } from './auth-context'

interface AuthProviderProps {
  children: ReactNode
  /** Injected in tests; defaults to the app's browser client (null when not configured). */
  client?: SupabaseClient | null
}

export function AuthProvider({ children, client = defaultClient }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>(client ? { status: 'loading' } : { status: 'unconfigured' })

  useEffect(() => {
    if (!client) return
    let active = true

    client.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) return
        if (error) setState({ status: 'signed-out', error: friendlyAuthError(error.message) })
        else if (data.session) setState({ status: 'signed-in', session: data.session })
        else setState({ status: 'signed-out' })
      })
      .catch((err: unknown) => {
        if (active) setState({ status: 'signed-out', error: friendlyAuthError(String(err)) })
      })

    const { data } = client.auth.onAuthStateChange((_event, session) => {
      if (!active) return
      setState(session ? { status: 'signed-in', session } : { status: 'signed-out' })
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [client])

  const signIn = useCallback<AuthContextValue['signIn']>(
    async (email, password) => {
      if (!client) return { error: 'The studio is not configured yet.' }
      try {
        const { error } = await client.auth.signInWithPassword({ email, password })
        return { error: error ? friendlyAuthError(error.message) : null }
      } catch (err) {
        return { error: friendlyAuthError(String(err)) }
      }
    },
    [client],
  )

  const signOut = useCallback(async () => {
    if (client) await client.auth.signOut()
  }, [client])

  const value = useMemo(() => ({ state, signIn, signOut }), [state, signIn, signOut])
  return <AuthContext value={value}>{children}</AuthContext>
}
