import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { useCallback, useEffect, useState } from 'react'
import { db } from '../firebase.js'

// Notes collection: shudhu "notes". Field: title, content, userId, createdAt.
const NOTES = 'notes'

export function useNotes(uid) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!db || !uid) return
    // Shudhu nijer note: userId == uid. (Firestore rules o eta-i check kore)
    const q = query(collection(db, NOTES), where('userId', '==', uid))
    return onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => {
          const data = d.data({ serverTimestamps: 'estimate' })
          return { id: d.id, ...data, createdAt: data.createdAt?.toDate?.() ?? null }
        })
        // Composite index na lagar jonno client e newest-first sort kori
        list.sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0))
        setNotes(list)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(err)
        setLoading(false)
      },
    )
  }, [uid])

  const addNote = useCallback(
    ({ title, content }) =>
      addDoc(collection(db, NOTES), {
        title: title.trim(),
        content: content.trim(),
        userId: uid,
        createdAt: serverTimestamp(),
      }),
    [uid],
  )

  // Edit korle shudhu title ar content change hoy; userId ar createdAt same thake
  const updateNote = useCallback(
    (id, { title, content }) =>
      updateDoc(doc(db, NOTES, id), { title: title.trim(), content: content.trim() }),
    [],
  )

  const deleteNote = useCallback((id) => deleteDoc(doc(db, NOTES, id)), [])

  return { notes, loading, error, addNote, updateNote, deleteNote }
}
