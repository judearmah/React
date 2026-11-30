import { useEffect, useState } from 'react'

// Loads JSON from `url`. status is 'idle' (skipped), 'loading', 'error' or 'ready'.
// `skip` stops the request. `transform` can check or reshape the data, and throw if it is wrong.
// retry() tries again after an error.
function useFetch(url, { skip = false, transform = (data) => data } = {}) {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState(skip ? 'idle' : 'loading')
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (skip) return undefined

    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`The server answered with status ${response.status}.`)
        return response.json()
      })
      .then((json) => {
        setData(transform(json))
        setStatus('ready')
      })
      .catch((caught) => {
        if (caught.name === 'AbortError') return
        setError(
          caught instanceof TypeError
            ? 'Could not reach the server. Check your connection.'
            : caught.message,
        )
        setStatus('error')
      })

    return () => controller.abort()
    // transform is a plain function that is not expected to change between renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, skip, attempt])

  function retry() {
    setStatus('loading')
    setAttempt((current) => current + 1)
  }

  return { data, status, error, retry }
}

export default useFetch
