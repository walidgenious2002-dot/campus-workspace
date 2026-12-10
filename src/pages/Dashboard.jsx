import { CalendarDays, FileText, NotebookPen, Plus, Type } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import NoteItem from '../components/NoteItem.jsx'
import PageHeading from '../components/PageHeading.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useNotes } from '../hooks/useNotes.js'
import { getAuthError } from '../utils/authErrors.js'
import { wordCount } from '../utils/format.js'

const WEEK = 7 * 24 * 60 * 60 * 1000

export default function Dashboard() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  const [now] = useState(() => Date.now())

  const thisWeek = notes.filter((n) => n.createdAt && now - n.createdAt.getTime() < WEEK).length
  const words = notes.reduce((sum, n) => sum + wordCount(n.content), 0)
  const latest = notes[0]
  const firstName = (user.name || user.email.split('@')[0]).split(' ')[0]

  return (
    <div>
      <PageHeading
        eyebrow="Dashboard"
        title={`Hello, ${firstName}`}
        description="A quick look at your private workspace."
        action={
          <Button asChild>
            <Link to="/notes">
              <Plus /> New note
            </Link>
          </Button>
        }
      />

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{getAuthError(error)}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard index={0} icon={FileText} label="Total notes" value={loading ? 0 : notes.length} hint="Stored in Firestore" tone="violet" />
        <SummaryCard index={1} icon={CalendarDays} label="This week" value={loading ? 0 : thisWeek} hint="Created in the last 7 days" tone="cyan" />
        <SummaryCard index={2} icon={Type} label="Words written" value={loading ? 0 : words} hint="Across all notes" tone="pink" />
        <SummaryCard index={3} icon={NotebookPen} label="Latest note" value={latest ? latest.title : 'None yet'} hint={latest ? 'Most recent' : 'Create your first note'} tone="violet" />
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent notes</h2>
          {notes.length > 0 && (
            <Button asChild variant="ghost" size="sm">
              <Link to="/notes">View all</Link>
            </Button>
          )}
        </div>

        {!loading && notes.length === 0 ? (
          <Card className="glass border-dashed">
            <CardHeader className="items-center text-center">
              <CardTitle>No notes yet</CardTitle>
              <CardDescription>Your first note will appear here.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Button asChild>
                <Link to="/notes">
                  <Plus /> Write a note
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {notes.slice(0, 3).map((note, i) => (
                <NoteItem key={note.id} note={note} index={i} readOnly />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>
    </div>
  )
}
