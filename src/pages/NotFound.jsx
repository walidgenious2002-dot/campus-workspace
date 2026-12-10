import { Compass } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <motion.div
        animate={{ rotate: [0, 18, -14, 10, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="grid size-20 place-items-center rounded-3xl bg-neon-violet/15 text-violet-300 shadow-[0_0_50px_-8px_var(--neon-violet)]"
      >
        <Compass className="size-10" />
      </motion.div>
      <p className="mt-6 font-display text-6xl font-bold text-gradient">404</p>
      <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-sm text-muted-foreground">The page you are looking for does not exist or was moved.</p>
      <Button asChild className="mt-6">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  )
}
