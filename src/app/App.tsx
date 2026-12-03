import { Navigate, Route, Routes } from 'react-router'
import { CalendarPage } from '../features/calendar/CalendarPage'
import { InsightsPage } from '../features/insights/InsightsPage'
import { LibraryPage } from '../features/library/LibraryPage'
import { ReviewPage } from '../features/review/ReviewPage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { StudioPage } from '../features/studio/StudioPage'
import { AppShell } from './AppShell'
import { RequireAuth } from './RequireAuth'
import { SignInPage } from './SignInPage'

/** Route table. Wrap in a router and <AuthProvider> (see main.tsx). */
export function App() {
  return (
    <Routes>
      <Route path="/sign-in" element={<SignInPage />} />
      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/studio" replace />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="studio" element={<StudioPage />} />
        <Route path="review" element={<ReviewPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/studio" replace />} />
      </Route>
    </Routes>
  )
}
