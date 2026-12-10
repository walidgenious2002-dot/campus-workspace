import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { isAllowedEmail } from '../utils/email.js'
import Splash from './Splash.jsx'

// /dashboard ar /notes: login kora + verified + @ac.bd hole-i dhukte parbe
export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Splash />
  const allowed = user && user.emailVerified && isAllowedEmail(user.email)
  if (!allowed) return <Navigate to="/login" replace state={{ from: location }} />
  return <Outlet />
}

// /login ar /register: already verified user hole dashboard e pathai.
// (Unverified user ekhane thake, karon verify panel ekhanei dekhano hoy)
export function PublicRoute() {
  const { user, loading } = useAuth()
  if (loading) return <Splash />
  if (user?.emailVerified) return <Navigate to="/dashboard" replace />
  return <Outlet />
}
