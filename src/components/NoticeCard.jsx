import { useState } from 'react'
import { useStore } from '../store.jsx'
import { audienceLabel, fmt, userById } from '../utils.js'

export default function NoticeCard({ notice: n, showStatus = false, children }) {
  const { state, dispatch, user } = useStore()
  const [open, setOpen] = useState(false)
  const read = state.reads[n.id] ?? []
  const saved = (state.bookmarks[user.id] ?? []).includes(n.id)
  const isAuthor = n.createdBy === user.id
  const author = userById(n.createdBy)

  const toggle = () => {
    setOpen(!open)
    if (!open) dispatch({ type: 'read', id: n.id, user: user.id })
  }

  return (
    <article className={'card pri-' + n.priority}>
      <div className="tags">
        <span className={'tag t-' + n.priority}>{n.priority}</span>
        <span className="tag t-cat">{n.category}</span>
        {n.pinned && <span className="tag t-cat">Pinned</span>}
        {showStatus && <span className={'tag s-' + n.status}>{n.status}</span>}
      </div>
      <h2>{n.title}</h2>
      <p className={open ? '' : 'clamp'}>{n.description}</p>
      {n.remarks && <p className="remarks">HOD remarks: {n.remarks}</p>}
      <div className="meta">
        <span>{author?.name} · {fmt(n.createdAt)}</span>
        <span>For: {audienceLabel(n)}</span>
        {isAuthor && n.status === 'published' && <span>Read by {read.length}</span>}
        <span className="spacer" />
        <button className="btn ghost" onClick={toggle}>{open ? 'Show less' : 'Read more'}</button>
        {n.status === 'published' && (
          <button
            className={'btn ' + (saved ? 'on' : 'ghost')}
            aria-pressed={saved}
            onClick={() => dispatch({ type: 'bookmark', id: n.id, user: user.id })}
          >
            {saved ? 'Bookmarked' : 'Bookmark'}
          </button>
        )}
      </div>
      {children}
    </article>
  )
}
