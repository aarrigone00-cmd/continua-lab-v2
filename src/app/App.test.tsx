import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { fakeSession, fakeSupabase } from '../test/fake-supabase'
import { App } from './App'
import { AuthProvider } from './AuthProvider'

describe('App routing', () => {
  it('sends signed-out visitors to the sign-in screen', async () => {
    const { client } = fakeSupabase()
    render(
      <MemoryRouter initialEntries={['/review']}>
        <AuthProvider client={client}>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: /the studio is private/i })).toBeInTheDocument()
  })

  it('shows the signed-in shell with every section and the workspace switcher', async () => {
    const { client } = fakeSupabase({ session: fakeSession() })
    render(
      <MemoryRouter initialEntries={['/']}>
        <AuthProvider client={client}>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    )
    expect(await screen.findByRole('heading', { name: 'Studio' })).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    for (const label of ['Library', 'Studio', 'Review', 'Calendar', 'Insights', 'Settings']) {
      expect(nav).toHaveTextContent(label)
    }
    expect(screen.getByRole('button', { name: 'Workspace' })).toBeDisabled()
    expect(screen.getByText('director@example.com')).toBeInTheDocument()
  })
})
