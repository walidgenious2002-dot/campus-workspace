import { ArrowRight, BadgeCheck, Cloud, LockKeyhole, MailCheck, NotebookPen } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '../hooks/useAuth.js'

const FEATURES = [
  { icon: MailCheck, title: 'Verified emails only', text: 'Register with an @ac.bd address and confirm it through a verification link before you can enter.' },
  { icon: Cloud, title: 'Cloud notes', text: 'Create, edit and delete notes. They are stored in Firestore and follow you to any device.' },
  { icon: LockKeyhole, title: 'Private by rules', text: 'Firestore Security Rules let you read and change only the notes you own. Nobody else can.' },
]

const STEPS = ['Register with your @ac.bd email', 'Open the link we email you', 'Write notes from anywhere']

const fade = (i) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.1 + i * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
})

export default function Home() {
  const { user } = useAuth()
  const signedIn = user?.emailVerified

  return (
    <div className="space-y-20 pb-10">
      <section className="relative mx-auto max-w-3xl pt-6 text-center sm:pt-14">
        <motion.div {...fade(0)}>
          <Badge variant="cyan" className="mb-5 px-3 py-1">
            <BadgeCheck /> Built for verified @ac.bd students
          </Badge>
        </motion.div>
        <motion.h1 {...fade(1)} className="text-gradient text-4xl leading-[1.05] font-bold sm:text-6xl">
          Your campus notes, safe in the cloud.
        </motion.h1>
        <motion.p {...fade(2)} className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
          Campus Workspace is a private notebook for university students. Sign in with your institutional email
          and keep every lecture, idea and to-do in one place.
        </motion.p>
        <motion.div {...fade(3)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {signedIn ? (
            <Button asChild size="lg">
              <Link to="/dashboard">
                Open dashboard <ArrowRight />
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link to="/register">
                  Get started <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">I have an account</Link>
              </Button>
            </>
          )}
        </motion.div>

        {/* floating decorative note cards */}
        <motion.div
          aria-hidden="true"
          className="glass pointer-events-none absolute top-16 -left-44 hidden w-44 rotate-[-8deg] rounded-2xl border border-white/10 p-4 text-left xl:block"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <NotebookPen className="mb-2 size-4 text-neon-cyan" />
          <p className="text-sm font-medium">Database Lab</p>
          <p className="mt-1 text-xs text-muted-foreground">Normalize to 3NF before the quiz...</p>
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="glass pointer-events-none absolute top-36 -right-44 hidden w-44 rotate-[7deg] rounded-2xl border border-white/10 p-4 text-left xl:block"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <NotebookPen className="mb-2 size-4 text-neon-pink" />
          <p className="text-sm font-medium">React project</p>
          <p className="mt-1 text-xs text-muted-foreground">Deploy on Vercel, add domain...</p>
        </motion.div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -6 }}
          >
            <Card className="glass h-full transition-colors hover:border-neon-violet/40">
              <CardHeader>
                <span className="mb-2 grid size-11 place-items-center rounded-xl bg-neon-violet/15 text-violet-300 shadow-[0_0_30px_-6px_var(--neon-violet)]">
                  <Icon className="size-5" />
                </span>
                <CardTitle className="text-lg">{title}</CardTitle>
                <CardDescription className="leading-relaxed">{text}</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </section>

      <section className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">How it works</h2>
        <ol className="space-y-4">
          {STEPS.map((step, i) => (
            <motion.li
              key={step}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="glass flex items-center gap-4 rounded-2xl border border-white/10 p-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-neon-violet to-neon-cyan font-display font-bold text-white">
                {i + 1}
              </span>
              <span className="text-sm sm:text-base">{step}</span>
            </motion.li>
          ))}
        </ol>
      </section>
    </div>
  )
}
