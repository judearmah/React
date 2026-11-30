import { useState } from 'react'
import initialNotes from './data/notes'
import Header from './components/Header'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

function App() {
  const [notes, setNotes] = useState(initialNotes)

  function addNote(title, body) {
    const newNote = {
      id: Math.max(0, ...notes.map((note) => note.id)) + 1,
      title,
      body,
      pinned: false,
    }
    setNotes([...notes, newNote])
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

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header count={notes.length} />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8 md:px-6 md:py-10">
        <NoteForm onAddNote={addNote} />

        {notes.length > 0 && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={clearAll}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-400 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Clear all
            </button>
          </div>
        )}

        <NoteList notes={notes} onDelete={deleteNote} onTogglePin={togglePin} />
      </main>
    </div>
  )
}

export default App
