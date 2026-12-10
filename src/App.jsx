import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import { ProtectedRoute, PublicRoute } from './components/RouteGuards.jsx'
import SetupNotice from './components/SetupNotice.jsx'
import { isFirebaseConfigured } from './firebase.js'
import AuthLayout from './pages/AuthLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Notes from './pages/Notes.jsx'
import Register from './pages/Register.jsx'

// Routes:  /  /login  /register  (public)   /dashboard  /notes  (protected)   *  (not found)
export default function App() {
  if (!isFirebaseConfigured) return <SetupNotice />

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />

        <Route element={<PublicRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notes" element={<Notes />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
