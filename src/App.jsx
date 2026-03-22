import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import AppShell from './components/AppShell'
import CardPreviewPage from './pages/CardPreviewPage'
import DailyEntryPage from './pages/DailyEntryPage'
import JournalHistoryPage from './pages/JournalHistoryPage'
import SettingsPage from './pages/SettingsPage'

const TOP_BAR_BY_PATH = {
  '/entry': { actionIcon: 'calendar_today', actionLabel: 'Date' },
  '/preview': { actionIcon: 'close', actionLabel: 'Back to entry' },
  '/journal': { actionIcon: 'search', actionLabel: 'Search' },
  '/settings': { actionIcon: 'search', actionLabel: 'Search' },
}

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const topBarConfig = TOP_BAR_BY_PATH[location.pathname] ?? TOP_BAR_BY_PATH['/entry']

  const handleTopBarAction = () => {
    if (location.pathname === '/preview') {
      navigate('/entry')
    }
  }

  return (
    <AppShell
      actionIcon={topBarConfig.actionIcon}
      actionLabel={topBarConfig.actionLabel}
      onAction={handleTopBarAction}
    >
      <Routes>
        <Route path="/" element={<Navigate to="/entry" replace />} />
        <Route path="/entry" element={<DailyEntryPage />} />
        <Route path="/preview" element={<CardPreviewPage />} />
        <Route path="/journal" element={<JournalHistoryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </AppShell>
  )
}

export default App
