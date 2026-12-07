import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const [subscription, setSubscription] = useState(() => ({
    deps: [...deps],
    data: initial,
    loading: true,
    error: null,
  }))
  const current = areDepsEqual(subscription.deps, deps)

  useEffect(() => {
    if (deps.some((dep) => dep == null)) return

    let active = true
    const activeDeps = [...deps]
    const unsubscribe = subscribe(
      ...activeDeps,
      (value) => {
        if (!active) return
        setSubscription({
          deps: activeDeps,
          data: value,
          loading: false,
          error: null,
        })
      },
      (err) => {
        if (!active) return
        setSubscription({
          deps: activeDeps,
          data: initial,
          loading: false,
          error: err.message,
        })
      },
    )

    return () => {
      active = false
      unsubscribe()
    }
    // The calling hook supplies a fixed list of subscription arguments.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return {
    data: current ? subscription.data : initial,
    loading: !current || subscription.loading,
    error: current ? subscription.error : null,
  }
}

function areDepsEqual(left, right) {
  return (
    left.length === right.length &&
    left.every((dep, index) => Object.is(dep, right[index]))
  )
}
