import type { SupabaseConfig } from '../lib/env'

/** Clear, non-technical notice shown when the build has no Supabase settings. */
export function NotConfigured({ config }: { config: Exclude<SupabaseConfig, { status: 'configured' }> }) {
  return (
    <div role="status" className="border-l-2 border-warning bg-surface px-4 py-3 text-sm leading-relaxed">
      <p className="font-medium text-ink">The studio is not connected to its database yet.</p>
      {config.status === 'missing' ? (
        <p className="mt-1 text-ink-muted">
          Missing setting{config.missing.length > 1 ? 's' : ''}:{' '}
          {config.missing.map((name, i) => (
            <span key={name}>
              {i > 0 && ', '}
              <code className="font-mono text-ink">{name}</code>
            </span>
          ))}
          . Copy <code className="font-mono text-ink">.env.example</code> to{' '}
          <code className="font-mono text-ink">.env.local</code> and fill them in.
        </p>
      ) : (
        <p className="mt-1 text-ink-muted">{config.reason}</p>
      )}
    </div>
  )
}
