import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useStore } from '../store.jsx'
import { isVisible } from '../utils.js'

export default function Layout() {
  const { state, dispatch, user } = useStore()
  const navigate = useNavigate()

  const unread = state.notices.filter(
    (n) => isVisible(n, user) && !(state.reads[n.id] ?? []).includes(user.id)
  ).length
  const pending = state.notices.filter(
    (n) => n.status === 'pending' && n.createdBy && userByDept(n, user)
  ).length

  const links = [
    { to: '/notices', label: 'Notices', roles: ['student', 'faculty', 'hod', 'admin'] },
    { to: '/compose', label: 'New notice', roles: ['faculty', 'hod', 'admin'] },
    { to: '/mine', label: 'My notices', roles: ['faculty', 'hod'] },
    { to: '/approvals', label: 'Approvals', roles: ['hod'], badge: pending },
    { to: '/stats', label: 'Dashboard', roles: ['hod', 'admin'] },
  ].filter((l) => l.roles.includes(user.role))

  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">Notice Board</div>
        <nav aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => 'nav' + (isActive ? ' on' : '')}>
              {l.label}
              {l.badge ? <span className="count">{l.badge}</span> : null}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main">
        <header className="top">
          <div>
            <strong>{user.name}</strong>
            <div className="muted">
              {user.role === 'student'
                ? `Student · ${user.dept.toUpperCase()} · Year ${user.year} · Section ${user.section}`
                : user.role === 'admin' ? 'Admin' : `${user.role === 'hod' ? 'HOD' : 'Faculty'} · ${user.dept.toUpperCase()}`}
            </div>
          </div>
          <div className="top-right">
            <span className="muted">{unread} unread</span>
            <button className="btn ghost" onClick={() => { dispatch({ type: 'logout' }); navigate('/login') }}>
              Log out
            </button>
          </div>
        </header>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  )
}

function userByDept(n, user) {
  if (user.role !== 'hod') return false
  return n.targetDepartments.includes(user.dept) || n.targetDepartments.length === 0
}
