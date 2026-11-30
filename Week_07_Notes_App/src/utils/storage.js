const STORAGE_KEY = 'notes-app-notes'

export function isValidNote(note) {
  return (
    note !== null &&
    typeof note === 'object' &&
    typeof note.id === 'number' &&
    typeof note.title === 'string' &&
    typeof note.body === 'string' &&
    typeof note.pinned === 'boolean'
  )
}

export function isValidNotes(data) {
  return Array.isArray(data) && data.every(isValidNote)
}

// Returns the saved notes (an empty list counts), or null when nothing usable has been saved.
export function loadSavedNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return null
    const parsed = JSON.parse(saved)
    return isValidNotes(parsed) ? parsed : null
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
