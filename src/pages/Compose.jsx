import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES, DEPARTMENTS, PRIORITIES, SECTIONS, YEARS } from '../data.js'
import { useStore } from '../store.jsx'

const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

export default function Compose() {
  const { dispatch, user } = useStore()
  const navigate = useNavigate()
  const [f, setF] = useState({
    title: '', description: '', category: 'Academic', priority: 'normal',
    depts: user.role === 'admin' ? [] : [user.dept], years: [], sections: [], expiresAt: '', publishAt: '', pinned: false,
  })
  const [error, setError] = useState('')
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }))
  const autoPublish = user.role !== 'faculty'

  const submit = (e) => {
    e.preventDefault()
    if (!f.title.trim() || !f.description.trim()) {
      setError('Add a title and a description before publishing.')
      return
    }
    dispatch({
      type: 'add',
      notice: {
        id: 'n' + Date.now(), title: f.title.trim(), description: f.description.trim(),
        category: f.category, priority: f.priority,
        targetDepartments: f.depts, targetYears: f.years, targetSections: f.sections,
        status: autoPublish ? 'published' : 'pending', createdBy: user.id,
        approvedBy: autoPublish ? user.id : null, remarks: '', pinned: f.pinned,
        publishAt: f.publishAt || null, expiresAt: f.expiresAt || null, createdAt: new Date().toISOString(),
      },
    })
    navigate(user.role === 'admin' ? '/notices' : '/mine')
  }

  return (
    <>
      <h1>New notice</h1>
      <form className="form" onSubmit={submit}>
        <label>Title<input value={f.title} onChange={(e) => set('title', e.target.value)} /></label>
        <label>Description<textarea rows="5" value={f.description} onChange={(e) => set('description', e.target.value)} /></label>
        <div className="row">
          <label>Category
            <select value={f.category} onChange={(e) => set('category', e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Priority
            <select value={f.priority} onChange={(e) => set('priority', e.target.value)}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label>Publish on<input type="date" value={f.publishAt} onChange={(e) => set('publishAt', e.target.value)} /></label>
          <label>Expires on<input type="date" value={f.expiresAt} onChange={(e) => set('expiresAt', e.target.value)} /></label>
        </div>

        <fieldset>
          <legend>Audience</legend>
          <div className="checks">
            {DEPARTMENTS.map((d) => (
              <label key={d.id} className="check">
                <input type="checkbox" checked={f.depts.includes(d.id)} disabled={user.role !== 'admin'} onChange={() => set('depts', toggleIn(f.depts, d.id))} />
                {d.code}
              </label>
            ))}
          </div>
          <div className="checks">
            {YEARS.map((y) => (
              <label key={y} className="check">
                <input type="checkbox" checked={f.years.includes(y)} onChange={() => set('years', toggleIn(f.years, y))} />
                Year {y}
              </label>
            ))}
          </div>
          <div className="checks">
            {SECTIONS.map((s) => (
              <label key={s} className="check">
                <input type="checkbox" checked={f.sections.includes(s)} onChange={() => set('sections', toggleIn(f.sections, s))} />
                Section {s}
              </label>
            ))}
          </div>
          <p className="muted">Leave years or sections empty to reach everyone in the selected departments.{user.role === 'admin' ? ' Leave departments empty for a college-wide notice.' : ''}</p>
        </fieldset>

        <label className="check"><input type="checkbox" checked={f.pinned} onChange={(e) => set('pinned', e.target.checked)} />Pin to top</label>
        {error && <p className="error" role="alert">{error}</p>}
        <div>
          <button className="btn primary" type="submit">{autoPublish ? 'Publish notice' : 'Send for approval'}</button>
        </div>
      </form>
    </>
  )
}
