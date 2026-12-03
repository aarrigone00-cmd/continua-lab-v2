/**
 * PLACEHOLDER. The real switcher lists the workspaces the signed-in user is a
 * member of (v1 tables `workspaces` + `workspace_members`, read through RLS).
 * It is wired once Lina's baseline migration gives us the exact v1 columns
 * and generated types — we do not guess column names.
 */
export function WorkspaceSwitcher() {
  return (
    <div className="grid gap-1">
      <span className="text-[11px] uppercase tracking-label text-ink-muted" id="workspace-label">
        Workspace
      </span>
      <button
        type="button"
        disabled
        aria-labelledby="workspace-label"
        aria-describedby="workspace-hint"
        className="w-full cursor-not-allowed border border-rule bg-surface px-3 py-2 text-left text-sm text-ink-muted"
      >
        Not loaded yet
      </button>
      <span id="workspace-hint" className="text-[11px] text-ink-muted">
        Connects after the v1 data baseline.
      </span>
    </div>
  )
}
