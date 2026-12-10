import { Link } from 'react-router-dom'

// Campus Workspace logo (gradient ring + dot)
export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Campus Workspace home">
      <span className="relative grid size-9 place-items-center rounded-xl bg-white/[0.06] ring-1 ring-white/10 transition group-hover:ring-neon-violet/60">
        <span className="size-4 rounded-md border-2 border-neon-cyan shadow-[0_0_14px_var(--neon-cyan)] transition-transform duration-500 group-hover:rotate-90" />
        <span className="absolute size-1.5 rounded-full bg-neon-violet shadow-[0_0_10px_var(--neon-violet)]" />
      </span>
      {!compact && (
        <span className="font-display text-[15px] font-semibold tracking-tight">
          Campus<span className="text-muted-foreground">Workspace</span>
        </span>
      )}
    </Link>
  )
}
