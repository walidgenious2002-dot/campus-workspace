import { motion } from 'motion/react'

// Auth state load howar somoy ei loader dekhay
export default function Splash() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading">
      <motion.div
        className="size-12 rounded-2xl border-2 border-neon-violet/60"
        animate={{ rotate: 360, borderRadius: ['30%', '50%', '30%'] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        style={{ boxShadow: '0 0 30px -4px var(--neon-violet)' }}
      />
    </div>
  )
}
