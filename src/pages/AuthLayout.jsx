import { ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import RobotIntro from '../components/RobotIntro.jsx'

// /login ar /register er shared layout. Ekhane robot intro chole:
// robot chabi niye ashe -> locked card khule dey -> chole jay (~4.5s).
const TIMELINE = [
  ['unlock', 1500],
  ['open', 2400],
  ['leave', 3500],
  ['done', 4500],
]

export default function AuthLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState(reduceMotion ? 'done' : 'enter')
  const [k] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 480 ? 0.72 : 1))

  useEffect(() => {
    if (reduceMotion) return
    const timers = TIMELINE.map(([name, at]) => setTimeout(() => setPhase(name), at))
    return () => timers.forEach(clearTimeout)
  }, [reduceMotion])

  const unlocked = phase === 'open' || phase === 'leave' || phase === 'done'

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-9rem)] w-full max-w-md items-center px-4 py-8">
      <div className="relative w-full">
        <RobotIntro phase={phase} k={k} />

        <motion.div
          initial={false}
          animate={
            unlocked
              ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
              : { opacity: 0.45, scale: 0.92, filter: 'blur(9px)' }
          }
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          inert={!unlocked}
          className="relative rounded-[1.4rem] bg-gradient-to-br from-neon-violet/60 via-white/10 to-neon-cyan/50 p-px shadow-[0_0_70px_-25px_var(--neon-violet)]"
        >
          <div className="glass rounded-[1.35rem] bg-card/90 p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2 text-xs font-medium text-cyan-200/90">
              <ShieldCheck className="size-4" />
              Verified @ac.bd students only
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
              >
                {outlet}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {phase !== 'done' && (
          <div className="absolute inset-x-0 -bottom-10 z-30 flex justify-center">
            <Button variant="ghost" size="sm" onClick={() => setPhase('done')}>
              Skip intro
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
