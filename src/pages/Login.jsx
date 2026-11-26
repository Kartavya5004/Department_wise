import { Navigate, useNavigate } from 'react-router-dom'
import { USERS } from '../data.js'
import { useStore } from '../store.jsx'

const ROLE = { admin: 'Admin', hod: 'HOD', faculty: 'Faculty', student: 'Student' }

export default function Login() {
  const { user, dispatch } = useStore()
  const navigate = useNavigate()
  if (user) return <Navigate to="/notices" replace />

  return (
    <div className="login">
      <h1>Department-Wise Digital Notice Board</h1>
      <p className="muted">Pick a demo account to sign in. Each role sees different screens.</p>
      <div className="accounts">
        {USERS.map((u) => (
          <button
            key={u.id}
            className="account"
            onClick={() => { dispatch({ type: 'login', id: u.id }); navigate('/notices') }}
          >
            <strong>{ROLE[u.role]}</strong>
            <span>{u.name}</span>
            <span className="muted">
              {u.role === 'student' ? `${u.dept.toUpperCase()} · Year ${u.year} · Section ${u.section}` : u.dept ? u.dept.toUpperCase() : 'Whole college'}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
