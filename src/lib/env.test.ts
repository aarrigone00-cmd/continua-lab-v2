import { describe, expect, it } from 'vitest'
import { isSecretKey, readSupabaseConfig } from './env'

function jwtWithRole(role: string): string {
  const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '')
  return `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ role, iss: 'supabase' })}.signature`
}

describe('readSupabaseConfig', () => {
  it('reports both settings missing when nothing is set (app must still render)', () => {
    expect(readSupabaseConfig({})).toEqual({
      status: 'missing',
      missing: ['VITE_SUPABASE_URL', 'VITE_SUPABASE_PUBLISHABLE_KEY'],
    })
  })

  it('accepts a publishable key and trims a trailing slash from the URL', () => {
    expect(
      readSupabaseConfig({ VITE_SUPABASE_URL: 'https://abc.supabase.co/', VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_x' }),
    ).toEqual({ status: 'configured', url: 'https://abc.supabase.co', publishableKey: 'sb_publishable_x' })
  })

  it('falls back to the legacy anon key name', () => {
    const anon = jwtWithRole('anon')
    const config = readSupabaseConfig({ VITE_SUPABASE_URL: 'https://abc.supabase.co', VITE_SUPABASE_ANON_KEY: anon })
    expect(config).toMatchObject({ status: 'configured', publishableKey: anon })
  })

  it('refuses secret keys of both styles so they never ship to the browser', () => {
    for (const key of ['sb_secret_abc', jwtWithRole('service_role')]) {
      expect(isSecretKey(key)).toBe(true)
      expect(readSupabaseConfig({ VITE_SUPABASE_URL: 'https://abc.supabase.co', VITE_SUPABASE_PUBLISHABLE_KEY: key }).status).toBe(
        'invalid',
      )
    }
  })

  it('rejects non-https URLs except a local Supabase stack', () => {
    expect(readSupabaseConfig({ VITE_SUPABASE_URL: 'http://abc.supabase.co', VITE_SUPABASE_PUBLISHABLE_KEY: 'k' }).status).toBe('invalid')
    expect(readSupabaseConfig({ VITE_SUPABASE_URL: 'http://127.0.0.1:54321', VITE_SUPABASE_PUBLISHABLE_KEY: 'k' }).status).toBe(
      'configured',
    )
  })
})
