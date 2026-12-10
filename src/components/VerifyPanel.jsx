import { CheckCircle2, MailCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useAuth } from '../hooks/useAuth.js'
import { getAuthError } from '../utils/authErrors.js'

// Register/login er por jodi email verify na thake, form er jaygay ei panel dekhai.
export default function VerifyPanel() {
  const { user, resendVerification, refreshUser, logout } = useAuth()
  const [message, setMessage] = useState(null) // { type, text }
  const [busy, setBusy] = useState('')

  const run = (name, fn) => async () => {
    setBusy(name)
    setMessage(null)
    try {
      await fn()
    } catch (err) {
      setMessage({ type: 'destructive', text: getAuthError(err) })
    } finally {
      setBusy('')
    }
  }

  const resend = run('resend', async () => {
    await resendVerification()
    setMessage({ type: 'success', text: 'Verification email sent again. Check your inbox and spam folder.' })
  })

  const check = run('check', async () => {
    const verified = await refreshUser()
    // Verified hole PublicRoute nijei dashboard e pathabe
    if (!verified) setMessage({ type: 'destructive', text: 'Your email is not verified yet. Click the link in the email first.' })
  })

  return (
    <div className="space-y-5 text-center sm:text-left">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        className="mx-auto grid size-14 place-items-center rounded-2xl bg-neon-cyan/12 text-cyan-300 shadow-[0_0_34px_-6px_var(--neon-cyan)] sm:mx-0"
      >
        <MailCheck className="size-7" />
      </motion.div>

      <div>
        <h1 className="text-2xl font-bold">Verify your email</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We sent a verification link to <strong className="break-all text-foreground">{user.email}</strong>.
          Open it, then come back and press the button below. Only verified accounts can open the workspace.
        </p>
      </div>

      {message && (
        <Alert variant={message.type}>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2.5">
        <Button className="w-full" onClick={check} disabled={Boolean(busy)}>
          <CheckCircle2 />
          {busy === 'check' ? 'Checking...' : 'I have verified my email'}
        </Button>
        <Button variant="outline" className="w-full" onClick={resend} disabled={Boolean(busy)}>
          {busy === 'resend' ? 'Sending...' : 'Resend email'}
        </Button>
        <Button variant="ghost" className="w-full" onClick={() => logout()}>
          Use a different account
        </Button>
      </div>
    </div>
  )
}
