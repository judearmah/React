import { useEffect, useState } from 'react'

function describeError(error) {
  if (error instanceof TypeError) return 'Could not reach the server. Check your connection.'
  if (error instanceof SyntaxError) return 'The data was not valid JSON.'
  return error.message
}

// Loads JSON from a url.
//   url     what to fetch
//   enabled when false nothing is fetched and the status is 'idle'
//   parse   checks and reshapes the JSON. Throw an Error to report bad data.
//           Pass a function defined outside the component so it stays the same between renders.
// Returns { data, status, error, refetch } where status is 'idle', 'loading', 'ready' or 'error'.
function useFetch(url, { enabled = true, parse = (data) => data } = {}) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: '' })
  const requestKey = `${url}#${attempt}`

  useEffect(() => {
    if (!enabled) return undefined

    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`The server answered with status ${response.status}.`)
        return response.json()
      })
      .then((json) => setResult({ key: requestKey, data: parse(json), error: '' }))
      .catch((caught) => {
        if (caught.name === 'AbortError') return
        setResult({ key: requestKey, data: null, error: describeError(caught) })
      })

    // If the component goes away (or the request changes) the old request is cancelled.
    return () => controller.abort()
  }, [url, enabled, requestKey, parse])

  // The result only counts if it belongs to the current request. Otherwise we are still waiting.
  const isCurrent = result.key === requestKey
  let status = 'idle'
  if (enabled) {
    if (!isCurrent) status = 'loading'
    else status = result.error ? 'error' : 'ready'
  }

  return {
    data: isCurrent ? result.data : null,
    status,
    error: isCurrent ? result.error : '',
    refetch: () => setAttempt((current) => current + 1),
  }
}

export default useFetch
