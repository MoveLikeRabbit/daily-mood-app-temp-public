import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/entry', label: 'Write', icon: 'edit_note' },
  { to: '/preview', label: 'Preview', icon: 'auto_stories' },
  { to: '/journal', label: 'Journal', icon: 'insights' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

function BottomNav() {
  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            isActive ? 'bottom-nav-item bottom-nav-item-active' : 'bottom-nav-item'
          }
        >
          <span className="material-symbols-outlined">{item.icon}</span>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
