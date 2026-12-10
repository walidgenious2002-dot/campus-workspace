import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import FormField from '../components/FormField.jsx'
import GoogleButton from '../components/GoogleButton.jsx'
import VerifyPanel from '../components/VerifyPanel.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useForm } from '../hooks/useForm.js'
import { getAuthError } from '../utils/authErrors.js'
import { validateRegister } from '../utils/validation.js'

export default function Register() {
  const { user, register } = useAuth()
  const [error, setError] = useState('')
  const { field, handleSubmit, submitting } = useForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    validateRegister,
  )

  // Register hoye gele (verification email pathano hoye gele) verify panel dekhai
  if (user && !user.emailVerified) return <VerifyPanel />

  const submit = handleSubmit(async ({ name, email, password }) => {
    setError('')
    try {
      await register(name.trim(), email.trim(), password)
    } catch (err) {
      setError(getAuthError(err))
    }
  })

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Use your <strong className="text-foreground">@ac.bd</strong> email. We will send a verification link.
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={submit} noValidate className="space-y-4">
        <FormField label="Full name" autoComplete="name" {...field('name')} />
        <FormField label="Email" type="email" autoComplete="email" placeholder="yourid@ugrad.iiuc.ac.bd" {...field('email')} />
        <FormField label="Password" type="password" autoComplete="new-password" {...field('password')} />
        <FormField label="Confirm password" type="password" autoComplete="new-password" {...field('confirmPassword')} />
        <Button type="submit" className="w-full" disabled={submitting}>
          <UserPlus />
          {submitting ? 'Creating account...' : 'Register'}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        OR
        <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton onError={setError} />

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{' '}
        <Link to="/login" className="font-medium text-neon-cyan hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
