import { Plus, Search, StickyNote, Trash2 } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import NoteForm from '../components/NoteForm.jsx'
import NoteItem from '../components/NoteItem.jsx'
import PageHeading from '../components/PageHeading.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useNotes } from '../hooks/useNotes.js'
import { getAuthError } from '../utils/authErrors.js'

export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, error, addNote, updateNote, deleteNote } = useNotes(user.uid)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null) // edit kora note
  const [deleting, setDeleting] = useState(null) // delete confirm er note
  const [deleteError, setDeleteError] = useState('')
  const [deleteBusy, setDeleteBusy] = useState(false)

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return notes
    return notes.filter((n) => `${n.title} ${n.content}`.toLowerCase().includes(term))
  }, [notes, search])

  const confirmDelete = async () => {
    setDeleteBusy(true)
    setDeleteError('')
    try {
      await deleteNote(deleting.id)
      setDeleting(null)
    } catch (err) {
      setDeleteError(getAuthError(err))
    } finally {
      setDeleteBusy(false)
    }
  }

  return (
    <div>
      <PageHeading eyebrow="Notes" title="Your notes" description="Create, edit and delete notes. Only you can see them." />

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{getAuthError(error)}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-8 lg:grid-cols-[22rem_1fr]">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="lg:sticky lg:top-24 lg:self-start">
          <Card className="glass">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Plus className="size-4 text-neon-cyan" /> New note
              </CardTitle>
              <CardDescription>Saved instantly to your cloud workspace.</CardDescription>
            </CardHeader>
            <CardContent>
              <NoteForm onSubmit={addNote} submitLabel="Save note" resetOnSuccess />
            </CardContent>
          </Card>
        </motion.div>

        <section aria-label="Your notes" className="min-w-0">
          <div className="relative mb-5">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your notes..."
              aria-label="Search notes"
              className="pl-10"
            />
          </div>

          {loading ? (
            <p className="text-sm text-muted-foreground" role="status">
              Loading your notes...
            </p>
          ) : visible.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass items-center border-dashed py-12 text-center">
                <StickyNote className="size-10 text-muted-foreground" />
                <CardTitle className="text-lg">{notes.length === 0 ? 'No notes yet' : 'No matching notes'}</CardTitle>
                <CardDescription>
                  {notes.length === 0 ? 'Write your first note using the form.' : 'Try a different search word.'}
                </CardDescription>
              </Card>
            </motion.div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visible.map((note, i) => (
                  <NoteItem key={note.id} note={note} index={i} onEdit={setEditing} onDelete={(n) => { setDeleteError(''); setDeleting(n) }} />
                ))}
              </AnimatePresence>
            </ul>
          )}
        </section>
      </div>

      {/* Edit dialog */}
      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit note</DialogTitle>
            <DialogDescription>Change the title or content, then save.</DialogDescription>
          </DialogHeader>
          {editing && (
            <NoteForm
              key={editing.id}
              initialValues={{ title: editing.title, content: editing.content }}
              submitLabel="Save changes"
              onCancel={() => setEditing(null)}
              onSubmit={async (values) => {
                await updateNote(editing.id, values)
                setEditing(null)
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete confirm dialog */}
      <Dialog open={Boolean(deleting)} onOpenChange={(open) => !open && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription>
              &quot;{deleting?.title}&quot; will be removed permanently. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <Alert variant="destructive">
              <AlertDescription>{deleteError}</AlertDescription>
            </Alert>
          )}
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleteBusy}>
              <Trash2 />
              {deleteBusy ? 'Deleting...' : 'Delete note'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
