import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'
import { useSubscription } from './useSubscription.js'

export function useVendor(vendorId) {
  const vendorSubscription = useSubscription(
    subscribeToVendor,
    [vendorId],
  )
  const approvedVendorId =
    vendorSubscription.data?.approved === true ? vendorId : null
  const menuSubscription = useSubscription(
    subscribeToMenu,
    [approvedVendorId],
    [],
  )

  return {
    vendor: vendorSubscription.data,
    menu: menuSubscription.data,
    loading:
      vendorSubscription.loading ||
      (vendorSubscription.data?.approved === true && menuSubscription.loading),
    error:
      vendorSubscription.error ??
      (vendorSubscription.data?.approved === true
        ? menuSubscription.error
        : null),
  }
}