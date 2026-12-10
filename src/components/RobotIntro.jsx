import { AnimatePresence, motion } from 'motion/react'

// ---- Login intro: robot chabi niye ashe, locked card khule dey ----
// phase: enter -> unlock -> open -> leave -> done  (AuthLayout timer diye chalay)

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const dist = 90 + (i % 3) * 38
  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    color: ['#8b5cf6', '#22d3ee', '#f472b6'][i % 3],
    size: 5 + (i % 3) * 2,
  }
})

function RobotSvg({ turning }) {
  return (
    <svg viewBox="-50 0 200 160" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="rb-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2f4d" />
          <stop offset="1" stopColor="#12142a" />
        </linearGradient>
        <linearGradient id="rb-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="rb-key" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
        <filter id="rb-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* thruster flame */}
      <motion.ellipse
        cx="70" cy="132" rx="11" fill="url(#rb-flame)"
        animate={{ ry: [10, 22, 12, 20, 10], opacity: [0.9, 1, 0.8, 1, 0.9] }}
        transition={{ duration: 0.5, repeat: Infinity }}
      />

      {/* antenna */}
      <line x1="70" y1="22" x2="70" y2="9" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
      <motion.circle
        cx="70" cy="6" r="4.5" fill="#f472b6" filter="url(#rb-glow)"
        animate={{ opacity: [1, 0.35, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />

      {/* body */}
      <rect x="42" y="78" width="56" height="48" rx="16" fill="url(#rb-body)" stroke="rgb(255 255 255 / .18)" />
      <circle cx="70" cy="102" r="6" fill="#22d3ee" filter="url(#rb-glow)" />
      <rect x="54" y="116" width="32" height="3" rx="1.5" fill="rgb(255 255 255 / .12)" />

      {/* right arm */}
      <rect x="96" y="86" width="20" height="10" rx="5" fill="#1b1f3a" stroke="rgb(255 255 255 / .15)" />
      <circle cx="118" cy="91" r="6" fill="#2a2f4d" />

      {/* head */}
      <rect x="36" y="22" width="68" height="54" rx="21" fill="url(#rb-body)" stroke="rgb(255 255 255 / .2)" />
      <rect x="45" y="34" width="50" height="30" rx="13" fill="#060813" />
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
      >
        <rect x="55" y="42" width="9" height="13" rx="4.5" fill="#67e8f9" filter="url(#rb-glow)" />
        <rect x="76" y="42" width="9" height="13" rx="4.5" fill="#67e8f9" filter="url(#rb-glow)" />
      </motion.g>

      {/* left arm holding the key */}
      <rect x="26" y="86" width="20" height="10" rx="5" fill="#1b1f3a" stroke="rgb(255 255 255 / .15)" />
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={turning ? 'turn' : 'idle'}
        variants={{ idle: { scaleY: 1 }, turn: { scaleY: [1, -1, 1, -1], transition: { duration: 0.6, ease: 'easeInOut' } } }}
      >
        {/* key: ring, shaft, teeth (tip left e) */}
        <circle cx="16" cy="91" r="8" fill="none" stroke="url(#rb-key)" strokeWidth="3.5" filter="url(#rb-glow)" />
        <rect x="-38" y="89" width="46" height="4.5" rx="2" fill="url(#rb-key)" filter="url(#rb-glow)" />
        <rect x="-38" y="93" width="5" height="8" rx="1.5" fill="#67e8f9" filter="url(#rb-glow)" />
        <rect x="-28" y="93" width="5" height="6" rx="1.5" fill="#67e8f9" filter="url(#rb-glow)" />
      </motion.g>
      <circle cx="24" cy="91" r="6.5" fill="#2a2f4d" stroke="rgb(255 255 255 / .2)" />
    </svg>
  )
}

function LockSvg({ open }) {
  return (
    <svg viewBox="0 0 64 76" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <filter id="lk-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.path
        d="M18 36 V24 a14 14 0 0 1 28 0 V36"
        fill="none" stroke="#67e8f9" strokeWidth="6" strokeLinecap="round" filter="url(#lk-glow)"
        style={{ transformBox: 'fill-box', transformOrigin: '0% 100%' }}
        animate={open ? { y: -10, rotate: -32 } : { y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 16 }}
      />
      <rect x="8" y="34" width="48" height="38" rx="11" fill="#0d1022" stroke="#8b5cf6" strokeWidth="2.5" filter="url(#lk-glow)" />
      <circle cx="32" cy="50" r="5.5" fill="#22d3ee" />
      <rect x="30" y="52" width="4" height="11" rx="2" fill="#22d3ee" />
    </svg>
  )
}

export default function RobotIntro({ phase, k = 1 }) {
  const dockX = 123.5 * k
  const dockY = -10.5 * k
  const unlocked = phase === 'open' || phase === 'leave'
  const showLock = phase === 'enter' || phase === 'unlock'
  const W = 190 * k
  const H = 152 * k
  const L = 76 * k

  const robot = {
    enter: { x: dockX, y: dockY, rotate: 0, opacity: 1, transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] } },
    unlock: { x: dockX - 7 * k, y: dockY, rotate: 0, opacity: 1, transition: { duration: 0.35 } },
    open: { x: dockX, y: [dockY, dockY - 22 * k, dockY], rotate: 0, opacity: 1, transition: { duration: 0.7 } },
    leave: { x: 640 * k, y: -340 * k, rotate: 16, opacity: 0, transition: { duration: 1, ease: [0.5, 0, 0.9, 0.4] } },
  }

  const bubble =
    phase === 'enter' || phase === 'unlock' ? 'Unlocking your workspace...' : phase === 'open' ? 'Access granted ✨' : null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {/* Lock */}
      <AnimatePresence>
        {showLock && (
          <motion.div
            key="lock"
            className="absolute top-1/2 left-1/2"
            style={{ width: L, height: L * 1.19, marginLeft: -L / 2, marginTop: -(L * 1.19) / 2 }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              phase === 'unlock'
                ? { opacity: 1, scale: 1, x: [0, -3, 3, -3, 3, 0], transition: { duration: 0.5 } }
                : { opacity: 1, scale: 1, transition: { delay: 0.2, duration: 0.5 } }
            }
            exit={{ opacity: 0, scale: 1.7, filter: 'blur(6px)', transition: { duration: 0.45 } }}
          >
            <LockSvg open={phase === 'unlock'} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Burst (open hole) */}
      {unlocked && (
        <div className="absolute top-1/2 left-1/2">
          <motion.span
            className="absolute -top-14 -left-14 size-28 rounded-full border-2 border-neon-cyan"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 3.2, opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{ width: p.size * k, height: p.size * k, background: p.color, boxShadow: `0 0 12px ${p.color}` }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: p.x * k, y: p.y * k, opacity: 0, scale: 0.2 }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
            />
          ))}
        </div>
      )}

      {/* Robot */}
      {phase !== 'done' && (
        <motion.div
          className="absolute top-1/2 left-1/2"
          style={{ width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2 }}
          initial={{ x: 520 * k, y: -320 * k, rotate: 14, opacity: 0 }}
          animate={robot[phase]}
        >
          <motion.div
            className="relative h-full w-full"
            animate={{ y: [0, -6 * k, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <RobotSvg turning={phase === 'unlock'} />
            <AnimatePresence mode="wait">
              {bubble && (
                <motion.span
                  key={bubble}
                  className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-2xl border border-white/15 bg-slate-900/95 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white shadow-[0_0_24px_-6px_var(--neon-cyan)]"
                  initial={{ opacity: 0, y: 8, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                >
                  {bubble}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
