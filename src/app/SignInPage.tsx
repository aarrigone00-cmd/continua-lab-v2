import { useId, useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import type { SupabaseConfig } from '../lib/env'
import { supabaseConfig as defaultConfig } from '../lib/supabase'
import { useAuth } from './auth-context'
import { NotConfigured } from './NotConfigured'

/**
 * Sign-in: email + password, invite-only — the same approach as v1, so the
 * user's existing v1 login keeps working. Visual is a placeholder until
 * Ettore's locked look and Cini's journey are in.
 */
export function SignInPage({ config = defaultConfig }: { config?: SupabaseConfig }) {
  const { state, signIn } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const errorId = useId()

  if (state.status === 'signed-in') return <Navigate to={from} replace />

  const configured = config.status === 'configured'
  const sessionError = state.status === 'signed-out' ? state.error : undefined
  const shownError = error ?? sessionError ?? null

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!configured || busy) return
    setBusy(true)
    setError(null)
    const result = await signIn(email.trim(), password)
    setBusy(false)
    if (result.error) setError(result.error)
  }

  const label = 'text-[11px] uppercase tracking-label text-ink-muted'
  const field =
    'w-full border-0 border-b border-rule-strong bg-transparent py-3 text-lg text-ink outline-none transition-colors focus-visible:border-accent focus-visible:outline-none disabled:opacity-40'

  return (
    <main className="mx-auto grid min-h-dvh max-w-6xl grid-cols-12 items-center gap-x-6 gap-y-12 px-6 py-12 md:px-12">
      <header className="col-span-12 md:col-span-6">
        <p className="mb-8 text-[11px] uppercase tracking-label text-ink-muted">Continua Lab · LACASACONTINUA</p>
        <h1 className="font-display text-5xl leading-[1.05] text-ink md:text-7xl">
          The studio
          <br />
          is private.
        </h1>
      </header>

      <section className="col-span-12 md:col-span-5 md:col-start-8" aria-label="Sign in">
        {!configured && (
          <div className="mb-8">
            <NotConfigured config={config} />
          </div>
        )}

        <form onSubmit={(e) => void onSubmit(e)} className="grid gap-7" noValidate aria-describedby={shownError ? errorId : undefined}>
          <label className="grid gap-1">
            <span className={label}>Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              disabled={!configured}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
          </label>
          <label className="grid gap-1">
            <span className={label}>Password</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              disabled={!configured}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={field}
            />
          </label>

          {shownError && (
            <p id={errorId} role="alert" className="border-l-2 border-danger pl-3 text-sm text-ink">
              {shownError}
            </p>
          )}

          <div>
            <button
              type="submit"
              disabled={!configured || busy || !email || !password}
              className="inline-flex items-center gap-3 bg-ink px-6 py-3 text-sm font-medium text-ink-inverse transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              {busy ? 'Opening…' : 'Enter the studio'} <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="text-xs text-ink-muted">Access is by invitation only. New accounts can’t be created from this page.</p>
        </form>
      </section>
    </main>
  )
}
