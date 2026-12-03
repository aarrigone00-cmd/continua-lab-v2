/** Main sections of the studio, in the order of the ADR's feature folders. */
export interface Section {
  path: string
  label: string
}

export const sections: readonly Section[] = [
  { path: '/library', label: 'Library' },
  { path: '/studio', label: 'Studio' },
  { path: '/review', label: 'Review' },
  { path: '/calendar', label: 'Calendar' },
  { path: '/insights', label: 'Insights' },
  { path: '/settings', label: 'Settings' },
] as const
