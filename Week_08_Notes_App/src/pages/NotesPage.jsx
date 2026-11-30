import { useState } from 'react'
import { Link } from 'react-router-dom'
import DataGate from '../components/DataGate'
import NoteForm from '../components/NoteForm'
import NoteList from '../components/NoteList'

function NotesPage({ notes, status, error, onRetry, onAddNote, onDelete, onTogglePin, onClearAll }) {
  const [lastAddedId, setLastAddedId] = useState(null)
  const lastAdded = notes.find((note) => note.id === lastAddedId)

  function addNote(values) {
    setLastAddedId(onAddNote(values))
  }

  return (
    <DataGate status={status} error={error} onRetry={onRetry}>
      <div className="space-y-6">
        <h1 className="sr-only">All notes</h1>
        <NoteForm onSubmit={addNote} />

        {lastAdded && (
          <p role="status" className="rounded-md bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
            Added &ldquo;{lastAdded.title}&rdquo; to your notes.{' '}
            <Link
              to={`/note/${lastAdded.id}`}
              className="font-medium underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              View note
            </Link>
          </p>
        )}

        {notes.length > 0 && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClearAll}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-red-400 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Clear all
            </button>
          </div>
        )}

        <NoteList notes={notes} onDelete={onDelete} onTogglePin={onTogglePin} />
      </div>
    </DataGate>
  )
}

export default NotesPage
