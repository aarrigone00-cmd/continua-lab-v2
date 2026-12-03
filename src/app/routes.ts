/** Main sections of the studio, in the order of the ADR's feature folders. */
export interface Section {
  path: string
  label: string
  /** Milestone that brings this section to life (build plan; order provisional). */
  milestone: 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M0'
}

export const sections: readonly Section[] = [
  { path: '/library', label: 'Library', milestone: 'M1' },
  { path: '/studio', label: 'Studio', milestone: 'M2' },
  { path: '/review', label: 'Review', milestone: 'M3' },
  { path: '/calendar', label: 'Calendar', milestone: 'M4' },
  { path: '/insights', label: 'Insights', milestone: 'M5' },
  { path: '/settings', label: 'Settings', milestone: 'M0' },
] as const
