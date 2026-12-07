import { subscribeToMyOrders } from '../services/orders.js'
import { useAuth } from './useAuth.js'
import { useSubscription } from './useSubscription.js'

export function useMyOrders() {
  const { user } = useAuth()
  const { data: orders, loading, error } = useSubscription(
    subscribeToMyOrders,
    [user?.uid],
    [],
  )

  return { orders, loading, error }
}