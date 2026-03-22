import { useEffect, useMemo, useState } from 'react'
import SectionCard from '../components/SectionCard'
import { useAppContext } from '../context/AppContext'
import { formatEntryDate, MOOD_MAP } from '../utils/journal'

function JournalHistoryPage() {
  const { state } = useAppContext()
  const [query, setQuery] = useState('')

  const monthOptions = useMemo(() => {
    const monthSet = new Set(state.entries.map((entry) => formatEntryDate(entry.createdAt).monthLabel))
    const months = Array.from(monthSet)
    return months.length ? months : [formatEntryDate(new Date().toISOString()).monthLabel]
  }, [state.entries])

  const [activeMonth, setActiveMonth] = useState(monthOptions[0])

  useEffect(() => {
    if (!monthOptions.includes(activeMonth)) {
      setActiveMonth(monthOptions[0])
    }
  }, [activeMonth, monthOptions])

  const visibleEntries = useMemo(() => {
    return state.entries
      .filter((entry) => {
        const formatted = formatEntryDate(entry.createdAt)
        const matchesMonth = formatted.monthLabel === activeMonth
        const lowerQuery = query.toLowerCase().trim()
        if (!lowerQuery) {
          return matchesMonth
        }
        return (
          matchesMonth &&
          (entry.text.toLowerCase().includes(lowerQuery) ||
            (entry.tags || []).join(' ').toLowerCase().includes(lowerQuery))
        )
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [activeMonth, query, state.entries])

  const title = visibleEntries[0]
    ? formatEntryDate(visibleEntries[0].createdAt).monthTitle
    : `${activeMonth} ${new Date().getFullYear()}`

  return (
    <div className="page journal-page">
      <div className="search-box">
        <span className="material-symbols-outlined">search</span>
        <input
          type="text"
          placeholder="Search your memories..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="month-filter-row">
        {monthOptions.map((month) => (
          <button
            key={month}
            className={`month-pill ${month === activeMonth ? 'month-pill-active' : ''}`.trim()}
            type="button"
            onClick={() => setActiveMonth(month)}
          >
            {month}
          </button>
        ))}
      </div>

      <div className="timeline-head">
        <h2>{title}</h2>
        <div />
      </div>

      <div className="timeline-list">
        {visibleEntries.length ? null : (
          <SectionCard>
            <p className="empty-state">No entries yet. Save one from the preview page.</p>
          </SectionCard>
        )}

        {visibleEntries.map((entry) => {
          const formatted = formatEntryDate(entry.createdAt)
          const mood = MOOD_MAP[entry.mood] || MOOD_MAP.happy
          return (
            <SectionCard key={entry.id} className="timeline-card">
              <div className="timeline-date">
                <span>{formatted.dayLabel}</span>
                <strong>{formatted.dayOfMonth}</strong>
              </div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>{mood.label}</span>
                  <span className="material-symbols-outlined">{mood.icon}</span>
                </div>
                <p>{entry.text}</p>
                <div className="chips-row">
                  {(entry.tags || []).map((tag) => (
                    <span key={`${entry.id}-${tag}`} className="chip chip-highlight">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SectionCard>
          )
        })}
      </div>
    </div>
  )
}

export default JournalHistoryPage
