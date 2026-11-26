import { USERS, DEPARTMENTS } from './data.js'

export const userById = (id) => USERS.find((u) => u.id === id)
export const deptName = (id) => DEPARTMENTS.find((d) => d.id === id)?.code ?? 'College'

export function isVisible(n, u) {
  if (n.status !== 'published') return false
  const now = new Date()
  if (n.publishAt && new Date(n.publishAt) > now) return false
  if (n.expiresAt && new Date(n.expiresAt + 'T23:59:59') < now) return false
  if (u.role === 'admin') return true
  if (n.targetDepartments.length && !n.targetDepartments.includes(u.dept)) return false
  if (u.role === 'student') {
    if (n.targetYears.length && !n.targetYears.includes(u.year)) return false
    if (n.targetSections.length && !n.targetSections.includes(u.section)) return false
  }
  return true
}

export const fmt = (iso) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })

export function audienceLabel(n) {
  const d = n.targetDepartments.length ? n.targetDepartments.map((x) => x.toUpperCase()).join(', ') : 'Whole college'
  const y = n.targetYears.length ? ` · Year ${n.targetYears.join(', ')}` : ''
  const s = n.targetSections.length ? ` · Section ${n.targetSections.join(', ')}` : ''
  return d + y + s
}
