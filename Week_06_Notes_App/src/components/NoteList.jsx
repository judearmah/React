import NoteCard from './NoteCard'

function NoteList({ notes, onDelete, onTogglePin }) {
  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-lg font-medium text-slate-700">No notes yet</p>
      </div>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {notes.map((note) => (
        <li key={note.id}>
          <NoteCard
            id={note.id}
            title={note.title}
            body={note.body}
            pinned={note.pinned}
            onDelete={onDelete}
            onTogglePin={onTogglePin}
          />
        </li>
      ))}
    </ul>
  )
}

export default NoteList
