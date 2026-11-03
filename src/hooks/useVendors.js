
import { useState, useEffect } from 'react'

export function useVendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchVendors() {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch('/api/vendors.json', {
          signal: controller.signal,
        })

        if (!res.ok) {
          throw new Error('Failed to load vendors')
        }

        const data = await res.json()
        setVendors(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchVendors()

    return () => controller.abort()
  }, [reloadKey])

  function reload() {
    setReloadKey((key) => key + 1)
  }

  return { vendors, loading, error, reload }
}
