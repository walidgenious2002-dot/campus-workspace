import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useAuth } from '../hooks/useAuth.js'
import { getAuthError } from '../utils/authErrors.js'

// Optional Google sign-in. Domain/verified check AuthProvider e ache.
export default function GoogleButton({ onError }) {
  const { loginWithGoogle } = useAuth()
  const [busy, setBusy] = useState(false)

  const handleClick = async () => {
    setBusy(true)
    try {
      await loginWithGoogle()
    } catch (err) {
      onError(getAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button type="button" variant="outline" className="w-full" disabled={busy} onClick={handleClick}>
      <svg viewBox="0 0 48 48" className="size-4" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3A12 12 0 1 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 1 0 44 24c0-1.3-.1-2.700-.4-3.900z" />
        <path fill="#FF3D00" d="M6.300 14.700l6.600 4.800A12 12 0 0 1 24 12c3 0 5.800 1.100 7.900 3l5.700-5.700A20 20 0 0 0 6.300 14.700z" />
        <path fill="#4CAF50" d="M24 44c5.200 0 9.900-2 13.400-5.200l-6.200-5.200A12 12 0 0 1 12.700 28l-6.500 5C9.500 39.600 16.200 44 24 44z" />
        <path fill="#1976D2" d="M43.600 20.100H42V20H24v8h11.300a12 12 0 0 1-4.100 5.600l6.200 5.200C37 39.200 44 34 44 24c0-1.300-.1-2.700-.4-3.900z" />
      </svg>
      {busy ? 'Opening Google...' : 'Continue with Google'}
    </Button>
  )
}
