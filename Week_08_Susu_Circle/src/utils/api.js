import { isValidGroups, normaliseGroups } from './storage'

export async function fetchGroups(signal) {
  const response = await fetch(`${import.meta.env.BASE_URL}groups.json`, { signal })
  if (!response.ok) {
    throw new Error(`The server answered with status ${response.status}.`)
  }

  const data = await response.json()
  if (!isValidGroups(data)) {
    throw new Error('The groups file is not in the expected format.')
  }
  return normaliseGroups(data)
}
