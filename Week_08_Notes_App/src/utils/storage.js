const STORAGE_KEY = 'notes-app-notes'

export function isValidNote(note) {
  return (
    note !== null &&
    typeof note === 'object' &&
    typeof note.id === 'number' &&
    typeof note.title === 'string' &&
    typeof note.body === 'string' &&
    typeof note.pinned === 'boolean' &&
    (note.category === undefined || typeof note.category === 'string')
  )
}

export function isValidNotes(data) {
  return Array.isArray(data) && data.every(isValidNote)
}

// category is optional, so notes saved by earlier versions still load.
export function normaliseNotes(notes) {
  return notes.map((note) => ({ ...note, category: note.category ?? 'general' }))
}

// Returns the saved notes (an empty list counts), or null when nothing usable has been saved.
export function loadSavedNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return null
    const parsed = JSON.parse(saved)
    return isValidNotes(parsed) ? normaliseNotes(parsed) : null
  } catch {
    return null
  }
}

export function saveNotes(notes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch {
    // Storage is full or blocked: the app keeps working, notes just won't survive a refresh.
  }
}
