import { CATEGORIES, DEPARTMENTS, USERS } from '../data.js'
import { useStore } from '../store.jsx'
import { userById } from '../utils.js'

function Bars({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <div className="bars">
      {rows.map((r) => (
        <div className="bar-row" key={r.label}>
          <span className="bar-label">{r.label}</span>
          <div className="bar-track"><div className="bar-fill" style={{ width: (r.value / max) * 100 + '%' }} /></div>
          <strong>{r.value}</strong>
        </div>
      ))}
    </div>
  )
}

export default function Stats() {
  const { state, user } = useStore()
  const published = state.notices.filter((n) => n.status === 'published')
  const scope = user.role === 'hod'
    ? published.filter((n) => n.targetDepartments.includes(user.dept) || n.targetDepartments.length === 0)
    : published

  const byDept = DEPARTMENTS.map((d) => ({
    label: d.code,
    value: scope.filter((n) => n.targetDepartments.includes(d.id) || n.targetDepartments.length === 0).length,
  }))
  const byCat = CATEGORIES.map((c) => ({ label: c, value: scope.filter((n) => n.category === c).length }))
  const pending = state.notices.filter((n) => n.status === 'pending').length

  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid">
        <section className="panel"><h2>Published notices</h2><div className="big">{scope.length}</div></section>
        <section className="panel"><h2>Waiting for approval</h2><div className="big">{pending}</div></section>
        <section className="panel"><h2>Notices reaching each department</h2><Bars rows={byDept} /></section>
        <section className="panel"><h2>Notices by category</h2><Bars rows={byCat} /></section>
      </div>
      {user.role === 'admin' && (
        <section className="panel">
          <h2>People</h2>
          <table>
            <thead><tr><th>Name</th><th>Role</th><th>Department</th></tr></thead>
            <tbody>
              {USERS.map((u) => (
                <tr key={u.id}><td>{u.name}</td><td>{u.role}</td><td>{u.dept ? u.dept.toUpperCase() : 'College'}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  )
}
