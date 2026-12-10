import { LayoutDashboard, LogIn, LogOut, NotebookPen, Sparkles, UserPlus } from 'lucide-react'
import { LayoutGroup, motion } from 'motion/react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuth } from '../hooks/useAuth.js'
import { initialOf } from '../utils/format.js'
import Logo from './Logo.jsx'

const PUBLIC_LINKS = [
  { to: '/', label: 'Home', icon: Sparkles, end: true },
  { to: '/login', label: 'Login', icon: LogIn },
  { to: '/register', label: 'Register', icon: UserPlus },
]
const PRIVATE_LINKS = [
  { to: '/', label: 'Home', icon: Sparkles, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/notes', label: 'Notes', icon: NotebookPen },
]

// Nav pill: active tab er upor spotlight beam (layoutId diye ek tab theke arek tab e slide kore)
function NavPill({ id, links, className }) {
  return (
    <LayoutGroup id={id}>
      <nav
        aria-label="Main"
        className={cn('glass flex items-center gap-1 rounded-2xl border border-white/10 p-1.5', className)}
      >
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'relative flex min-w-[4.25rem] flex-col items-center gap-1 rounded-xl px-3 py-2 text-[11px] font-medium transition-colors sm:min-w-24 sm:flex-row sm:justify-center sm:gap-2 sm:px-4 sm:text-sm',
                isActive ? 'text-white' : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-spotlight"
                    className="pointer-events-none absolute inset-0 rounded-xl bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  >
                    <span className="absolute top-0 left-1/2 h-[2px] w-9 -translate-x-1/2 rounded-full bg-violet-200 shadow-[0_0_14px_3px_rgb(167_139_250/0.9)]" />
                    <span className="spotlight-beam absolute top-0 left-1/2 h-full w-20 -translate-x-1/2 opacity-60" />
                  </motion.span>
                )}
                <Icon className={cn('relative size-[18px] transition-colors', isActive && 'text-neon-cyan drop-shadow-[0_0_6px_var(--neon-cyan)]')} />
                <span className="relative">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </LayoutGroup>
  )
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = user?.emailVerified ? PRIVATE_LINKS : PUBLIC_LINKS

  const signOut = async () => {
    navigate('/') // age public page e jai, tahole guard redirect fight kore na
    await logout()
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="hidden sm:block">
            <Logo />
          </div>
          <div className="sm:hidden">
            <Logo compact />
          </div>

          <NavPill id="desktop" links={links} className="absolute left-1/2 hidden -translate-x-1/2 md:flex" />

          {user && (
            <div className="flex min-w-0 items-center gap-2">
              <div
                className="flex min-w-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pr-3 pl-1"
                title={user.email}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-neon-violet to-neon-cyan text-xs font-bold text-white">
                  {initialOf(user)}
                </span>
                <span data-testid="nav-email" className="max-w-[9.5rem] truncate text-xs text-foreground/90 sm:max-w-[16rem] sm:text-sm">
                  {user.email}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={signOut} aria-label="Sign out">
                <LogOut />
                <span className="hidden sm:inline">Sign out</span>
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile e nav pill niche fixed thake */}
      <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 md:hidden">
        <NavPill id="mobile" links={links} className="shadow-[0_10px_40px_-10px_rgb(0_0_0/0.9)]" />
      </div>
    </>
  )
}
