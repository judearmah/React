import DataGate from '../components/DataGate'
import NoteList from '../components/NoteList'

function PinnedPage({ notes, status, error, onRetry, onDelete, onTogglePin }) {
  const pinnedNotes = notes.filter((note) => note.pinned)

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight text-slate-900">Pinned notes</h1>
      <DataGate status={status} error={error} onRetry={onRetry}>
        <NoteList
          notes={pinnedNotes}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
          emptyMessage="No pinned notes yet"
        />
      </DataGate>
    </div>
  )
}

export default PinnedPage
