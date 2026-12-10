import { Clock, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate, wordCount } from '../utils/format.js'

// Reusable note card. Props: note, onEdit(note), onDelete(note), index, readOnly (dashboard e buttons lukano).
// Animation: ashar somoy bhese uthe, hover e tilt + mouse follow glow, delete e blur hoye mile jay.
export default function NoteItem({ note, onEdit, onDelete, index = 0, readOnly = false }) {
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const glow = useMotionTemplate`radial-gradient(240px circle at ${mx}% ${my}%, rgb(139 92 246 / 0.28), transparent 70%)`

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    mx.set(px * 100)
    my.set(py * 100)
    rotY.set((px - 0.5) * 7)
    rotX.set((0.5 - py) * 7)
  }
  const onLeave = () => {
    rotX.set(0)
    rotY.set(0)
  }

  // Mount hoyar somoy note 5 second er moddhe toiri hole-i notun (highlight ring dekhay)
  const [isFresh] = useState(() => Boolean(note.createdAt && Date.now() - note.createdAt.getTime() < 5000))

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 28, scale: 0.94, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.8, filter: 'blur(8px)', x: -24, transition: { duration: 0.28 } }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, delay: Math.min(index, 8) * 0.05 }}
      style={{ perspective: 900 }}
      className="list-none"
      data-testid="note-item"
    >
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 p-5 transition-colors hover:border-neon-violet/50"
      >
        <motion.span style={{ background: glow }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {isFresh && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-neon-cyan"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
          />
        )}

        <div className="relative flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-lg leading-snug font-semibold break-words">{note.title}</h3>
          {!readOnly && (
            <div className="flex shrink-0 gap-1">
              <Button variant="ghost" size="icon" className="size-8" onClick={() => onEdit(note)} aria-label={`Edit ${note.title}`}>
                <Pencil />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 hover:bg-destructive/15 hover:text-rose-300"
                onClick={() => onDelete(note)}
                aria-label={`Delete ${note.title}`}
              >
                <Trash2 />
              </Button>
            </div>
          )}
        </div>

        <p className="relative mt-2 line-clamp-5 flex-1 text-sm leading-relaxed break-words whitespace-pre-wrap text-muted-foreground">
          {note.content}
        </p>

        <div className="relative mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            <Clock /> {formatDate(note.createdAt)}
          </Badge>
          <Badge variant="cyan">{wordCount(note.content)} words</Badge>
        </div>
      </motion.article>
    </motion.li>
  )
}
