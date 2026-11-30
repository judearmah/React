import { useState } from 'react'

const fieldClasses =
  'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 hover:border-indigo-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500'

function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (trimmedTitle === '') return
    onAddNote(trimmedTitle, body.trim())
    setTitle('')
    setBody('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-900">New note</h2>
      <div>
        <label htmlFor="note-title" className="mb-1 block text-sm font-medium text-slate-700">
          Title
        </label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={80}
          placeholder="e.g. Read chapter 4"
          className={fieldClasses}
        />
      </div>
      <div>
        <label htmlFor="note-body" className="mb-1 block text-sm font-medium text-slate-700">
          Note
        </label>
        <textarea
          id="note-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          rows={3}
          maxLength={500}
          placeholder="Write something..."
          className={fieldClasses}
        />
      </div>
      <button
        type="submit"
        className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        Add note
      </button>
    </form>
  )
}

export default NoteForm
