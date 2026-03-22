import BottomNav from './BottomNav'
import TopBar from './TopBar'

function AppShell({ actionIcon, actionLabel, onAction, children }) {
  return (
    <div className="app-shell">
      <TopBar actionIcon={actionIcon} actionLabel={actionLabel} onAction={onAction} />
      <main className="app-main">{children}</main>
      <BottomNav />
    </div>
  )
}

export default AppShell
