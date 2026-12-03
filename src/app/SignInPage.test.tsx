import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { fakeSupabase } from '../test/fake-supabase'
import { AuthProvider } from './AuthProvider'
import { SignInPage } from './SignInPage'

describe('SignInPage', () => {
  it('shows a clear "not configured" notice and disables the form without credentials', () => {
    render(
      <MemoryRouter>
        <AuthProvider client={null}>
          <SignInPage config={{ status: 'missing', missing: ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY'] }} />
        </AuthProvider>
      </MemoryRouter>,
    )
    expect(screen.getByRole('status')).toHaveTextContent('not connected to its database yet')
    expect(screen.getByLabelText('Email')).toBeDisabled()
    expect(screen.getByRole('button', { name: /enter the studio/i })).toBeDisabled()
  })

  it('signs in with email and password and shows a plain-language error on failure', async () => {
    const { client, signInWithPassword } = fakeSupabase({ signInError: 'Invalid login credentials' })
    render(
      <MemoryRouter>
        <AuthProvider client={client}>
          <SignInPage config={{ status: 'configured', url: 'https://x.supabase.co', publishableKey: 'sb_publishable_x' }} />
        </AuthProvider>
      </MemoryRouter>,
    )
    const user = userEvent.setup()
    await user.type(screen.getByLabelText('Email'), ' director@example.com ')
    await user.type(screen.getByLabelText('Password'), 'pw')
    await user.click(screen.getByRole('button', { name: /enter the studio/i }))

    expect(signInWithPassword).toHaveBeenCalledWith({ email: 'director@example.com', password: 'pw' })
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('That email and password do not match.')
    })
  })
})
