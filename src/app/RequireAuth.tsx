import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { useAuth } from './auth-context'

/** Lets signed-in users through; everyone else goes to the sign-in screen. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { state } = useAuth()
  const location = useLocation()

  if (state.status === 'loading') {
    return (
      <p role="status" className="grid min-h-dvh place-items-center text-sm text-ink-muted">
        Opening the studio…
      </p>
    )
  }
  if (state.status !== 'signed-in') {
    return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />
  }
  return <>{children}</>
}
