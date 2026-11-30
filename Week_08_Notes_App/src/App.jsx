import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import NotesPage from './pages/NotesPage'
import PinnedPage from './pages/PinnedPage'
import NoteDetail from './pages/NoteDetail'
import EditNotePage from './pages/EditNotePage'
import NotFound from './pages/NotFound'
import { fetchNotes } from './utils/api'
import { loadSavedNotes, saveNotes } from './utils/storage'

function App() {
  // Load saved notes first. Only fetch public/notes.json when nothing is saved.
  const [saved] = useState(loadSavedNotes)
  const [notes, setNotes] = useState(saved ?? [])
  const [status, setStatus] = useState(saved ? 'ready' : 'loading') // 'loading' | 'error' | 'ready'
  const [error, setError] = useState('')

  // Fetch the starter notes. Runs on start, and again when status goes back to 'loading' (Try again).
  useEffect(() => {
    if (status !== 'loading') return undefined

    const controller = new AbortController()

    fetchNotes(controller.signal)
      .then((fetched) => {
        setNotes(fetched)
        setStatus('ready')
      })
      .catch((caught) => {
        if (caught.name === 'AbortError') return
        setError(
          caught instanceof TypeError
            ? 'Could not reach the server. Check your connection.'
            : caught.message,
        )
        setStatus('error')
      })

    return () => controller.abort()
  }, [status])

  // Save the notes whenever they change, but only once they have been loaded.
  useEffect(() => {
    if (status === 'ready') saveNotes(notes)
  }, [notes, status])

  function retry() {
    setStatus('loading')
  }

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

  const data = {
    notes,
    status,
    error,
    onRetry: retry,
    onDelete: deleteNote,
    onTogglePin: togglePin,
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header count={status === 'ready' ? notes.length : null} />
      <main className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-10">
        <Routes>
          <Route path="/" element={<NotesPage {...data} onAddNote={addNote} onClearAll={clearAll} />} />
          <Route path="/pinned" element={<PinnedPage {...data} />} />
          <Route path="/note/:id" element={<NoteDetail {...data} />} />
          <Route path="/note/:id/edit" element={<EditNotePage {...data} onUpdateNote={updateNote} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
