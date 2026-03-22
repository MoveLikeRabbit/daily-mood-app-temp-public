import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SectionCard from '../components/SectionCard'
import { useAppContext } from '../context/AppContext'
import { buildCardSvg, formatEntryDate, MOOD_MAP } from '../utils/journal'

const STYLE_PRESETS = ['style-gold', 'style-ocean', 'style-mint', 'style-dusk', 'style-add']

function CardPreviewPage() {
  const { state, dispatch } = useAppContext()
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  const mood = MOOD_MAP[state.draft.mood] || MOOD_MAP.happy
  const date = formatEntryDate(state.draft.createdAt)

  const cardText = useMemo(() => {
    const trimmed = state.draft.text.trim()
    return trimmed || 'Every sunrise is a poem written on the earth\'s surface...'
  }, [state.draft.text])

  const handleShare = async () => {
    const payload = {
      title: 'Luminous Journal Card',
      text: `${date.fullLabel} · ${mood.label}\n\n${cardText}`,
    }

    try {
      if (navigator.share) {
        await navigator.share(payload)
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(payload.text)
      }
      setMessage('Card content is ready to share.')
    } catch {
      setMessage('Share canceled.')
    }
  }

  const handleDownload = () => {
    const svg = buildCardSvg({
      text: cardText,
      moodLabel: mood.label,
      dateLabel: date.fullLabel,
      style: state.draft.style,
    })
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `luminous-card-${Date.now()}.svg`
    anchor.click()
    URL.revokeObjectURL(url)
    setMessage('Card downloaded as SVG image.')
  }

  const handleSaveToJournal = () => {
    if (!state.draft.text.trim()) {
      setMessage('Write something first, then save to journal.')
      navigate('/entry')
      return
    }
    dispatch({ type: 'SAVE_DRAFT_TO_JOURNAL' })
    setMessage('Saved to journal.')
    navigate('/journal')
  }

  return (
    <div className="page card-preview-page">
      <section className="preview-card-wrap">
        <article className={`preview-card ${state.draft.style}`.trim()}>
          <div className="preview-card-head">
            <div>
              <p>{date.fullLabel}</p>
              <h2>{mood.label} Moment</h2>
            </div>
            <div className="preview-mood-icon">
              <span className="material-symbols-outlined">{mood.icon}</span>
            </div>
          </div>

          <blockquote>
            <span className="material-symbols-outlined">format_quote</span>
            <p>{cardText}</p>
          </blockquote>

          <footer>
            <div>
              <span className="material-symbols-outlined">edit_note</span>
              <span>One Sentence Diary</span>
            </div>
            <div className="palette-dots">
              <span />
              <span />
            </div>
          </footer>
        </article>
      </section>

      <SectionCard>
        <div className="card-customize-head">
          <h3 className="section-title">Card Customization</h3>
          <span className="mini-badge">Pick a Style</span>
        </div>
        <div className="style-swatches">
          {STYLE_PRESETS.map((preset) => (
            <button
              key={preset}
              className={`swatch ${preset} ${state.draft.style === preset ? 'swatch-active' : ''}`.trim()}
              type="button"
              onClick={() => dispatch({ type: 'UPDATE_DRAFT', payload: { style: preset } })}
            />
          ))}
        </div>
      </SectionCard>

      <button className="primary-cta" type="button" onClick={handleShare}>
        <span className="material-symbols-outlined">ios_share</span>
        Share Card
      </button>

      <div className="dual-action-row">
        <button type="button" onClick={handleSaveToJournal}>
          <span className="material-symbols-outlined">bookmark</span>
          Save to Journal
        </button>
        <button type="button" onClick={handleDownload}>
          <span className="material-symbols-outlined">download</span>
          Download Image
        </button>
      </div>

      <div className="chips-row centered">
        {(state.draft.tags || []).map((tag) => (
          <span key={tag} className="chip chip-highlight">
            {tag}
          </span>
        ))}
      </div>

      {message ? <p className="inline-message">{message}</p> : null}
    </div>
  )
}

export default CardPreviewPage
