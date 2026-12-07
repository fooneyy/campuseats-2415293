import { useEffect, useState } from 'react'
import { subscribeToVendors } from '../services/vendors.js'

export function useVendors() {
  const [reloadKey, setReloadKey] = useState(0)
  const [subscription, setSubscription] = useState({
    reloadKey: 0,
    vendors: [],
    loading: true,
    error: null,
  })
  const current = subscription.reloadKey === reloadKey

  useEffect(() => {
    let active = true
    const activeReloadKey = reloadKey

    const unsubscribe = subscribeToVendors(
      (data) => {
        if (!active) return
        setSubscription({
          reloadKey: activeReloadKey,
          vendors: data,
          loading: false,
          error: null,
        })
      },
      (err) => {
        if (!active) return
        setSubscription({
          reloadKey: activeReloadKey,
          vendors: [],
          loading: false,
          error: err.message,
        })
      },
    )

    return () => {
      active = false
      unsubscribe()
    }
  }, [reloadKey])

  return {
    vendors: current ? subscription.vendors : [],
    loading: !current || subscription.loading,
    error: current ? subscription.error : null,
    reload: () => setReloadKey((key) => key + 1),
  }
}