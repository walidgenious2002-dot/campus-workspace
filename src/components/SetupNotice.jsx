import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { TriangleAlert } from 'lucide-react'

// .env set kora na thakle ei guide dekhay
export default function SetupNotice() {
  return (
    <div className="mx-auto mt-24 max-w-xl px-4">
      <Alert variant="destructive">
        <TriangleAlert />
        <AlertTitle>Firebase setup needed</AlertTitle>
        <AlertDescription>
          <p>
            Copy <code className="rounded bg-white/10 px-1">.env.example</code> to{' '}
            <code className="rounded bg-white/10 px-1">.env</code> and paste your Firebase web app
            config values, then restart the dev server. On Vercel, add the same variables in Project
            Settings, Environment Variables, and redeploy.
          </p>
        </AlertDescription>
      </Alert>
    </div>
  )
}
