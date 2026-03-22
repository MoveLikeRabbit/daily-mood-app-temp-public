import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SectionCard from '../components/SectionCard'
import { useAppContext } from '../context/AppContext'

const MOODS = [
  { key: 'happy', label: 'Happy', icon: 'sentiment_very_satisfied', colorClass: 'mood-happy' },
  { key: 'calm', label: 'Calm', icon: 'self_improvement', colorClass: 'mood-calm' },
  { key: 'sad', label: 'Sad', icon: 'sentiment_dissatisfied', colorClass: 'mood-sad' },
  { key: 'anxious', label: 'Anxious', icon: 'waves', colorClass: 'mood-anxious' },
  { key: 'inspired', label: 'Inspired', icon: 'lightbulb', colorClass: 'mood-inspired' },
]

function DailyEntryPage() {
  const navigate = useNavigate()
  const { state, dispatch } = useAppContext()
  const [error, setError] = useState('')

  const text = state.draft.text
  const selectedMood = state.draft.mood
  const countText = useMemo(() => `${text.length} / 280`, [text.length])

  const handleGenerateCard = () => {
    if (!text.trim()) {
      setError('Write at least one sentence before generating your card.')
      return
    }
    setError('')
    navigate('/preview')
  }

  return (
    <div className="page daily-entry-page">
      <div className="page-heading">
        <p>Today's Reflection</p>
        <h2>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</h2>
      </div>

      <SectionCard className="entry-canvas-card">
        <textarea
          placeholder="What's your story today?"
          value={text}
          maxLength={280}
          onChange={(event) => dispatch({ type: 'UPDATE_DRAFT', payload: { text: event.target.value } })}
        />
        <div className="entry-canvas-footer">
          <div className="chips-row">
            <span className="chip chip-highlight">#Gratitude</span>
            <span className="chip">+ Tag</span>
          </div>
          <span className="entry-count">{countText}</span>
        </div>
      </SectionCard>

      <SectionCard>
        <h3 className="section-title">How do you feel?</h3>
        <div className="mood-grid">
          {MOODS.map((mood) => {
            const isActive = selectedMood === mood.key
            return (
              <button
                key={mood.key}
                className={`mood-item ${mood.colorClass} ${isActive ? 'mood-item-active' : ''}`.trim()}
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_DRAFT', payload: { mood: mood.key } })}
              >
                <span className="material-symbols-outlined">{mood.icon}</span>
                <span>{mood.label}</span>
              </button>
            )
          })}
        </div>
      </SectionCard>

      <button className="primary-cta" type="button" onClick={handleGenerateCard}>
        <span className="material-symbols-outlined">style</span>
        Generate Card
      </button>

      {error ? <p className="inline-message inline-message-error">{error}</p> : null}
    </div>
  )
}

export default DailyEntryPage
