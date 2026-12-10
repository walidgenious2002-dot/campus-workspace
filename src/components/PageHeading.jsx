import { motion } from 'motion/react'

// Reusable page heading: eyebrow + gradient title + description + optional action button
export default function PageHeading({ eyebrow, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-2 text-xs font-medium tracking-[0.18em] text-neon-cyan uppercase">{eyebrow}</p>
        )}
        <h1 className="text-gradient text-3xl font-bold sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">{description}</p>}
      </div>
      {action}
    </motion.div>
  )
}
