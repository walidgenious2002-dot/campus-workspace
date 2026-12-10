import { AnimatePresence, motion } from 'motion/react'
import { Outlet, useLocation } from 'react-router-dom'
import Background from './Background.jsx'
import Navbar from './Navbar.jsx'

// Shob page er shared layout: background + navbar + page transition
export default function AppLayout() {
  const location = useLocation()
  return (
    <div className="relative min-h-screen pb-28 md:pb-10">
      <Background />
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname.startsWith('/login') || location.pathname.startsWith('/register') ? 'auth' : location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
