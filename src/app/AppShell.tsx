import { NavLink, Outlet } from 'react-router'
import { useAuth } from './auth-context'
import { sections } from './routes'
import { WorkspaceSwitcher } from './WorkspaceSwitcher'

/** Signed-in frame: section navigation, workspace switcher, sign out. */
export function AppShell() {
  const { state, signOut } = useAuth()
  const email = state.status === 'signed-in' ? state.session.user.email : undefined

  return (
    <div className="grid min-h-dvh md:grid-cols-[15rem_1fr]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-ink focus:px-3 focus:py-2 focus:text-ink-inverse"
      >
        Skip to content
      </a>
      <aside className="flex flex-col gap-8 border-b border-rule bg-surface p-6 md:border-r md:border-b-0">
        <p className="font-display text-lg text-ink">Continua Lab</p>
        <WorkspaceSwitcher />
        <nav aria-label="Sections">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 md:flex-col">
            {sections.map((s) => (
              <li key={s.path}>
                <NavLink
                  to={s.path}
                  className={({ isActive }) =>
                    `block py-1 text-sm transition-colors ${isActive ? 'text-ink underline underline-offset-4' : 'text-ink-muted hover:text-ink'}`
                  }
                >
                  {s.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto grid gap-2 text-xs text-ink-muted">
          {email && <span className="truncate">{email}</span>}
          <button type="button" onClick={() => void signOut()} className="w-fit text-left text-ink-muted underline hover:text-ink">
            Sign out
          </button>
        </div>
      </aside>
      <main id="main" className="p-6 md:p-12">
        <Outlet />
      </main>
    </div>
  )
}
