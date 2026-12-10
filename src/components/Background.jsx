import { motion } from 'motion/react'

// Fixed background: dhire dhire nore aurora blob + grid. Content er pichone thake.
const blobs = [
  { className: 'left-[-10%] top-[-10%] h-[28rem] w-[28rem] bg-neon-violet/25', x: [0, 60, 0], y: [0, 40, 0], d: 18 },
  { className: 'right-[-8%] top-[10%] h-[24rem] w-[24rem] bg-neon-cyan/15', x: [0, -50, 0], y: [0, 60, 0], d: 22 },
  { className: 'bottom-[-12%] left-[30%] h-[26rem] w-[26rem] bg-neon-pink/10', x: [0, 40, 0], y: [0, -40, 0], d: 26 },
]

export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[110px] ${b.className}`}
          animate={{ x: b.x, y: b.y }}
          transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="bg-grid absolute inset-0" />
    </div>
  )
}
