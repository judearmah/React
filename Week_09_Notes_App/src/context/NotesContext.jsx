import { useEffect, useState } from 'react'
import useFetch from '../hooks/useFetch'
import useLocalStorage from '../hooks/useLocalStorage'
import { NotesContext } from './NotesContextObject'
import { NOTES_STORAGE_KEY, hasSavedNotes, isValidNotes, normaliseNotes } from '../utils/noteData'

const STARTER_NOTES_URL = `${import.meta.env.BASE_URL}notes.json`

function parseStarterNotes(data) {
  if (!isValidNotes(data)) throw new Error('The notes file is not in the expected format.')
  return normaliseNotes(data)
}

// Holds the notes and every way of changing them, so pages and components can use them
// through useNotes() instead of props.
export function NotesProvider({ children }) {
  // Decided once, before anything is saved: only fetch the starter notes when nothing is saved.
  const [hadSavedNotes] = useState(hasSavedNotes)

  const [notes, setNotes] = useLocalStorage(NOTES_STORAGE_KEY, [], {
    isValid: isValidNotes,
    transform: normaliseNotes,
  })

  const {
    data: starterNotes,
    status: fetchStatus,
    error,
    retry,
  } = useFetch(STARTER_NOTES_URL, { skip: hadSavedNotes, transform: parseStarterNotes })

  useEffect(() => {
    if (starterNotes) setNotes(starterNotes)
  }, [starterNotes, setNotes])

  // Saved notes are ready straight away. Otherwise the status follows the fetch.
  const status = hadSavedNotes ? 'ready' : fetchStatus

  // Adds the note and returns its id so the page can point to it.
  function addNote(values) {
    const newNote = {
      id: Math.max(0, ...notes.map((note) => note.id)) + 1,
      title: values.title.trim(),
      body: values.body.trim(),
      pinned: values.pinned,
      category: values.category,
    }
    setNotes([...notes, newNote])
    return newNote.id
  }

  function updateNote(id, values) {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              title: values.title.trim(),
              body: values.body.trim(),
              pinned: values.pinned,
              category: values.category,
            }
          : note,
      ),
    )
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id))
  }

  function togglePin(id) {
    setNotes(notes.map((note) => (note.id === id ? { ...note, pinned: !note.pinned } : note)))
  }

  function clearAll() {
    setNotes([])
  }

  const value = { notes, status, error, retry, addNote, updateNote, deleteNote, togglePin, clearAll }

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}
