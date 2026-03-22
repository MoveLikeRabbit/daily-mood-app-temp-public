import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SectionCard from '../components/SectionCard'
import { useAppContext } from '../context/AppContext'

function downloadJSON(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

function SettingsPage() {
  const navigate = useNavigate()
  const { state, dispatch } = useAppContext()
  const [message, setMessage] = useState('')

  const reminderEnabled = state.settings.reminderEnabled
  const darkModeEnabled = state.settings.darkModeEnabled

  const handleExport = () => {
    downloadJSON(`luminous-journal-${Date.now()}.json`, state)
    setMessage('Journal data exported.')
  }

  const handleSignOut = () => {
    const confirmed = window.confirm('This will clear local journal data on this device. Continue?')
    if (!confirmed) {
      return
    }
    dispatch({ type: 'CLEAR_ALL_DATA' })
    setMessage('Local data cleared.')
    navigate('/entry')
  }

  return (
    <div className="page settings-page">
      <section className="profile-section">
        <div className="avatar-wrap">
          <img src="https://i.pravatar.cc/200?img=10" alt="Elena avatar" />
          <span className="material-symbols-outlined">verified</span>
        </div>
        <h2>Elena</h2>
        <p>Capturing light, one sentence at a time.</p>
        <div className="streak-badge">
          <span className="material-symbols-outlined">local_fire_department</span>
          <strong>{state.entries.length} ENTRIES</strong>
        </div>
      </section>

      <div className="settings-grid">
        <SectionCard>
          <div className="setting-row">
            <div>
              <h3>Daily Reminder</h3>
              <p>Gentle nudge at 9:00 PM</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={reminderEnabled}
                onChange={(event) =>
                  dispatch({ type: 'TOGGLE_SETTING', key: 'reminderEnabled', value: event.target.checked })
                }
              />
              <span />
            </label>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="setting-row">
            <div>
              <h3>Dark Mode</h3>
              <p>Rest your eyes at night</p>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={darkModeEnabled}
                onChange={(event) =>
                  dispatch({ type: 'TOGGLE_SETTING', key: 'darkModeEnabled', value: event.target.checked })
                }
              />
              <span />
            </label>
          </div>
        </SectionCard>

        <button className="section-card setting-link-row setting-link-button" type="button" onClick={handleExport}>
          <span className="material-symbols-outlined">ios_share</span>
          <h3>Export Data</h3>
          <span className="material-symbols-outlined">chevron_right</span>
        </button>

        <button
          className="section-card setting-link-row setting-link-button"
          type="button"
          onClick={() => setMessage('Luminous Journal v0.1.0')}
        >
          <span className="material-symbols-outlined">info</span>
          <h3>About</h3>
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>

      <section className="plus-card">
        <h3>Luminous Plus</h3>
        <p>Unlimited entries, cloud sync, and custom mood icons.</p>
        <button type="button" onClick={() => setMessage('Upgrade flow is not connected yet.')}>Upgrade Now</button>
      </section>

      <button className="signout-button" type="button" onClick={handleSignOut}>
        <span className="material-symbols-outlined">logout</span>
        Clear Local Data
      </button>

      {message ? <p className="inline-message">{message}</p> : null}
    </div>
  )
}

export default SettingsPage
