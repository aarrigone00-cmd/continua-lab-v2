interface PlaceholderPageProps {
  title: string
  milestone: string
  summary: string
}

/** Empty state for sections that later milestones will fill. */
export function PlaceholderPage({ title, milestone, summary }: PlaceholderPageProps) {
  return (
    <section aria-labelledby="page-title" className="max-w-2xl">
      <p className="mb-3 text-[11px] uppercase tracking-label text-ink-muted">{milestone} · not built yet</p>
      <h1 id="page-title" className="font-display text-4xl text-ink">
        {title}
      </h1>
      <p className="mt-4 leading-relaxed text-ink-muted">{summary}</p>
    </section>
  )
}
