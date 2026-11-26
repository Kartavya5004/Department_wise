import { createContext, useContext, useEffect, useReducer } from 'react'
import { SEED_NOTICES } from './data.js'
import { userById } from './utils.js'

const KEY = 'dnb-state-v1'
const initial = { currentUserId: null, notices: SEED_NOTICES, bookmarks: {}, reads: {} }

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : initial
  } catch {
    return initial
  }
}

function reducer(state, a) {
  switch (a.type) {
    case 'login':
      return { ...state, currentUserId: a.id }
    case 'logout':
      return { ...state, currentUserId: null }
    case 'add':
      return { ...state, notices: [a.notice, ...state.notices] }
    case 'review':
      return {
        ...state,
        notices: state.notices.map((n) =>
          n.id === a.id
            ? { ...n, status: a.approve ? 'published' : 'rejected', remarks: a.remarks, approvedBy: a.approve ? a.by : null }
            : n
        ),
      }
    case 'remove':
      return { ...state, notices: state.notices.filter((n) => n.id !== a.id) }
    case 'bookmark': {
      const list = state.bookmarks[a.user] ?? []
      const next = list.includes(a.id) ? list.filter((x) => x !== a.id) : [...list, a.id]
      return { ...state, bookmarks: { ...state.bookmarks, [a.user]: next } }
    }
    case 'read': {
      const list = state.reads[a.id] ?? []
      if (list.includes(a.user)) return state
      return { ...state, reads: { ...state.reads, [a.id]: [...list, a.user] } }
    }
    default:
      return state
  }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable: keep working in memory */
    }
  }, [state])
  const user = state.currentUserId ? userById(state.currentUserId) : null
  return <Ctx.Provider value={{ state, dispatch, user }}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)
