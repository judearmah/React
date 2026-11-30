import { useState } from 'react'

// Reads and checks a saved value. Returns undefined when nothing usable is saved.
function readStored(key, isValid) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return undefined
    const parsed = JSON.parse(raw)
    return isValid(parsed) ? parsed : undefined
  } catch {
    return undefined
  }
}

// Like useState, but the value is also saved in localStorage.
//   key          where to save it
//   initialValue used when nothing (valid) is saved yet
//   isValid      checks saved data, so damaged data is ignored
//   transform    tidies saved data after it is read, for example filling in missing fields
// Returns [value, save, remove]. save(newValue) updates state and storage together.
function useLocalStorage(key, initialValue, { isValid = () => true, transform = (value) => value } = {}) {
  const [value, setValue] = useState(() => {
    const stored = readStored(key, isValid)
    return stored === undefined ? initialValue : transform(stored)
  })

  function save(newValue) {
    setValue(newValue)
    try {
      localStorage.setItem(key, JSON.stringify(newValue))
    } catch {
      // Storage is full or blocked: the app keeps working, changes just won't survive a refresh.
    }
  }

  function remove() {
    setValue(initialValue)
    try {
      localStorage.removeItem(key)
    } catch {
      // Nothing to remove if storage is blocked.
    }
  }

  return [value, save, remove]
}

export default useLocalStorage
