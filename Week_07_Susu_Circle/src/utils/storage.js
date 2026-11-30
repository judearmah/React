const STORAGE_KEY = 'susu-circle-groups'

function isValidMember(member) {
  return (
    member !== null &&
    typeof member === 'object' &&
    typeof member.name === 'string' &&
    typeof member.paid === 'boolean' &&
    member.id !== undefined
  )
}

export function isValidGroup(group) {
  return (
    group !== null &&
    typeof group === 'object' &&
    group.id !== undefined &&
    typeof group.name === 'string' &&
    typeof group.amount === 'number' &&
    typeof group.frequency === 'string' &&
    Array.isArray(group.members) &&
    group.members.every(isValidMember)
  )
}

export function isValidGroups(data) {
  return Array.isArray(data) && data.every(isValidGroup)
}

// Returns the saved groups, or null when nothing usable has been saved.
export function loadSavedGroups() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return null
    const parsed = JSON.parse(saved)
    return isValidGroups(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveGroups(groups) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(groups))
  } catch {
    // Storage is full or blocked: the app keeps working, changes just won't survive a refresh.
  }
}

export function clearSavedGroups() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to clear if storage is blocked.
  }
}
