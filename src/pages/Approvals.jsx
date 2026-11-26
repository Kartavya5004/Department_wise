import { useState } from 'react'
import NoticeCard from '../components/NoticeCard.jsx'
import { useStore } from '../store.jsx'

export default function Approvals() {
  const { state, dispatch, user } = useStore()
  const [remarks, setRemarks] = useState({})
  const pending = state.notices.filter(
    (n) => n.status === 'pending' && (n.targetDepartments.includes(user.dept) || n.targetDepartments.length === 0)
  )

  const review = (id, approve) => {
    dispatch({ type: 'review', id, approve, remarks: remarks[id] ?? '', by: user.id })
  }

  return (
    <>
      <h1>Approvals</h1>
      {pending.length === 0 && <p className="empty">Nothing waiting for review.</p>}
      {pending.map((n) => (
        <NoticeCard key={n.id} notice={n}>
          <div className="actions">
            <input
              aria-label="Remarks"
              placeholder="Remarks (optional)"
              value={remarks[n.id] ?? ''}
              onChange={(e) => setRemarks({ ...remarks, [n.id]: e.target.value })}
            />
            <button className="btn primary" onClick={() => review(n.id, true)}>Approve</button>
            <button className="btn danger" onClick={() => review(n.id, false)}>Reject</button>
          </div>
        </NoticeCard>
      ))}
    </>
  )
}
