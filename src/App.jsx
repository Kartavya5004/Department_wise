import { Navigate, Route, Routes } from 'react-router-dom'
import { useStore } from './store.jsx'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Notices from './pages/Notices.jsx'
import Compose from './pages/Compose.jsx'
import MyNotices from './pages/MyNotices.jsx'
import Approvals from './pages/Approvals.jsx'
import Stats from './pages/Stats.jsx'

function Guard({ roles, children }) {
  const { user } = useStore()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/notices" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Guard><Layout /></Guard>}>
        <Route path="/notices" element={<Notices />} />
        <Route path="/compose" element={<Guard roles={['faculty', 'hod', 'admin']}><Compose /></Guard>} />
        <Route path="/mine" element={<Guard roles={['faculty', 'hod']}><MyNotices /></Guard>} />
        <Route path="/approvals" element={<Guard roles={['hod']}><Approvals /></Guard>} />
        <Route path="/stats" element={<Guard roles={['hod', 'admin']}><Stats /></Guard>} />
      </Route>
      <Route path="*" element={<Navigate to="/notices" replace />} />
    </Routes>
  )
}
