import { Loader2, Save } from 'lucide-react'
import { useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useForm } from '../hooks/useForm.js'
import { getAuthError } from '../utils/authErrors.js'
import { NOTE_LIMITS, validateNote } from '../utils/validation.js'
import FormField from './FormField.jsx'

// Reusable note form: create ar edit dutor jonnei.
// Props: initialValues, onSubmit(values), submitLabel, onCancel (optional), resetOnSuccess
export default function NoteForm({
  initialValues = { title: '', content: '' },
  onSubmit,
  submitLabel = 'Save note',
  onCancel,
  resetOnSuccess = false,
}) {
  const [error, setError] = useState('')
  const { values, field, handleSubmit, submitting, reset } = useForm(initialValues, validateNote)
  const contentField = field('content')

  const submit = handleSubmit(async (formValues) => {
    setError('')
    try {
      await onSubmit(formValues)
      if (resetOnSuccess) reset()
    } catch (err) {
      setError(getAuthError(err))
    }
  })

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <FormField label="Title" placeholder="e.g. Database Lab - normalization" maxLength={NOTE_LIMITS.title + 20} {...field('title')} />

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="note-content">Content</Label>
          <span className="text-xs text-muted-foreground tabular-nums">
            {values.content.length}/{NOTE_LIMITS.content}
          </span>
        </div>
        <Textarea
          id="note-content"
          placeholder="Write your note..."
          aria-invalid={Boolean(contentField.error)}
          {...contentField}
        />
        {contentField.error && <p className="text-xs text-rose-400">{contentField.error}</p>}
      </div>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={submitting}>
          {submitting ? <Loader2 className="animate-spin" /> : <Save />}
          {submitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
