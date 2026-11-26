import { useMemo, useState } from 'react'
import NoticeCard from '../components/NoticeCard.jsx'
import { CATEGORIES } from '../data.js'
import { useStore } from '../store.jsx'
import { isVisible } from '../utils.js'

export default function Notices() {
  const { state, user } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [urgentOnly, setUrgentOnly] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const saved = state.bookmarks[user.id] ?? []

  const list = useMemo(
    () =>
      state.notices
        .filter((n) => isVisible(n, user))
        .filter((n) => cat === 'All' || n.category === cat)
        .filter((n) => !urgentOnly || n.priority === 'urgent')
        .filter((n) => !savedOnly || saved.includes(n.id))
        .filter((n) => (n.title + ' ' + n.description).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt)),
    [state.notices, user, q, cat, urgentOnly, savedOnly, saved]
  )

  return (
    <>
      <h1>Notices</h1>
      <div className="filters">
        <input aria-label="Search notices" placeholder="Search notices" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="chips">
          {['All', ...CATEGORIES].map((c) => (
            <button key={c} className={'chip' + (cat === c ? ' on' : '')} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
          <button className={'chip' + (urgentOnly ? ' on' : '')} aria-pressed={urgentOnly} onClick={() => setUrgentOnly(!urgentOnly)}>Urgent only</button>
          <button className={'chip' + (savedOnly ? ' on' : '')} aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>Bookmarked</button>
        </div>
      </div>
      {list.length === 0 ? (
        <p className="empty">No notices match. Clear a filter or search for something else.</p>
      ) : (
        list.map((n) => <NoticeCard key={n.id} notice={n} />)
      )}
    </>
  )
}
