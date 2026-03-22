import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const STORAGE_KEY = 'luminous_journal_state_v1'

const initialState = {
  draft: {
    text: '',
    mood: 'happy',
    style: 'style-gold',
    tags: ['#Gratitude'],
    createdAt: new Date().toISOString(),
  },
  entries: [],
  settings: {
    reminderEnabled: true,
    darkModeEnabled: false,
  },
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return initialState
    }
    const parsed = JSON.parse(raw)
    return {
      ...initialState,
      ...parsed,
      draft: { ...initialState.draft, ...(parsed.draft || {}) },
      settings: { ...initialState.settings, ...(parsed.settings || {}) },
      entries: Array.isArray(parsed.entries) ? parsed.entries : [],
    }
  } catch {
    return initialState
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'UPDATE_DRAFT':
      return {
        ...state,
        draft: {
          ...state.draft,
          ...action.payload,
          createdAt: new Date().toISOString(),
        },
      }
    case 'SAVE_DRAFT_TO_JOURNAL': {
      const trimmedText = state.draft.text.trim()
      if (!trimmedText) {
        return state
      }
      const entry = {
        id: crypto.randomUUID(),
        text: trimmedText,
        mood: state.draft.mood,
        tags: state.draft.tags,
        style: state.draft.style,
        createdAt: state.draft.createdAt || new Date().toISOString(),
      }
      return {
        ...state,
        entries: [entry, ...state.entries],
        draft: {
          ...state.draft,
          text: '',
          createdAt: new Date().toISOString(),
        },
      }
    }
    case 'TOGGLE_SETTING':
      return {
        ...state,
        settings: {
          ...state.settings,
          [action.key]: action.value,
        },
      }
    case 'CLEAR_ALL_DATA':
      return initialState
    default:
      return state
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.settings.darkModeEnabled)
  }, [state.settings.darkModeEnabled])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
