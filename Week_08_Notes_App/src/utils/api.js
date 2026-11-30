import { isValidNotes, normaliseNotes } from './storage'

export async function fetchNotes(signal) {
  const response = await fetch(`${import.meta.env.BASE_URL}notes.json`, { signal })
  if (!response.ok) {
    throw new Error(`The server answered with status ${response.status}.`)
  }

  const data = await response.json()
  if (!isValidNotes(data)) {
    throw new Error('The notes file is not in the expected format.')
  }
  return normaliseNotes(data)
}
