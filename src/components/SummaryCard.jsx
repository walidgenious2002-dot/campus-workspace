import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'

// Number ta 0 theke count-up hoye ashe
function Counter({ value }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString())
  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.1, ease: 'easeOut' })
    return () => controls.stop()
  }, [mv, value])
  return <motion.span>{rounded}</motion.span>
}

// Reusable summary card. Props: icon, label, value (number ba text), hint, index (stagger er jonno)
export default function SummaryCard({ icon: Icon, label, value, hint, index = 0, tone = 'violet' }) {
  const tones = {
    violet: 'text-violet-300 bg-neon-violet/15 shadow-[0_0_30px_-6px_var(--neon-violet)]',
    cyan: 'text-cyan-300 bg-neon-cyan/12 shadow-[0_0_30px_-6px_var(--neon-cyan)]',
    pink: 'text-pink-300 bg-neon-pink/12 shadow-[0_0_30px_-6px_var(--neon-pink)]',
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <Card className="glass gap-3 overflow-hidden py-5">
        <CardContent className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 truncate font-display text-3xl font-bold tracking-tight" data-testid={`summary-${label}`}>
              {typeof value === 'number' ? <Counter value={value} /> : value}
            </p>
            {hint && <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>}
          </div>
          <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
            <Icon className="size-5" />
          </span>
        </CardContent>
      </Card>
    </motion.div>
  )
}
