import { LogIn } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import FormField from '../components/FormField.jsx'
import GoogleButton from '../components/GoogleButton.jsx'
import VerifyPanel from '../components/VerifyPanel.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useForm } from '../hooks/useForm.js'
import { getAuthError } from '../utils/authErrors.js'
import { validateLogin } from '../utils/validation.js'

export default function Login() {
  const { user, login } = useAuth()
  const location = useLocation()
  const [error, setError] = useState('')
  const { field, handleSubmit, submitting } = useForm({ email: '', password: '' }, validateLogin)

  // Login kora kintu email verify kora nei: form na dekhiye verify panel
  if (user && !user.emailVerified) return <VerifyPanel />

  const submit = handleSubmit(async ({ email, password }) => {
    setError('')
    try {
      await login(email.trim(), password)
    } catch (err) {
      setError(getAuthError(err))
    }
  })

  const redirected = location.state?.from

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sign in with your institutional email.</p>
      </div>

      {redirected && !error && (
        <Alert>
          <AlertDescription>Please sign in with a verified @ac.bd account to open that page.</AlertDescription>
        </Alert>
      )}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={submit} noValidate className="space-y-4">
        <FormField label="Email" type="email" autoComplete="email" placeholder="yourid@ugrad.iiuc.ac.bd" {...field('email')} />
        <FormField label="Password" type="password" autoComplete="current-password" {...field('password')} />
        <Button type="submit" className="w-full" disabled={submitting}>
          <LogIn />
          {submitting ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        OR
        <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton onError={setError} />

      <p className="text-center text-sm text-muted-foreground">
        New here?{' '}
        <Link to="/register" className="font-medium text-neon-cyan hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  )
}
