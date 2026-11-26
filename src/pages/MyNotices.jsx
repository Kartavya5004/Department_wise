import NoticeCard from '../components/NoticeCard.jsx'
import { useStore } from '../store.jsx'

export default function MyNotices() {
  const { state, dispatch, user } = useStore()
  const mine = state.notices.filter((n) => n.createdBy === user.id)

  return (
    <>
      <h1>My notices</h1>
      {mine.length === 0 && <p className="empty">You have not created any notices yet.</p>}
      {mine.map((n) => (
        <NoticeCard key={n.id} notice={n} showStatus>
          <div className="actions">
            <button className="btn danger" onClick={() => dispatch({ type: 'remove', id: n.id })}>Delete</button>
          </div>
        </NoticeCard>
      ))}
    </>
  )
}
