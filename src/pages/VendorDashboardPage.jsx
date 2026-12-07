import { useState } from 'react'
import { Link } from 'react-router'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  setVendorOpen,
  subscribeToOwnedVendors,
} from '../services/vendors.js'

function VendorDashboardPage() {
  const { user } = useAuth()
  const [selectedVendorId, setSelectedVendorId] = useState('')
  const [actionError, setActionError] = useState('')
  const [updatingOpen, setUpdatingOpen] = useState(false)
  const vendorSubscription = useSubscription(
    subscribeToOwnedVendors,
    [user?.uid],
    [],
  )
  const vendors = vendorSubscription.data
  const vendor =
    vendors.find((item) => item.id === selectedVendorId) ?? vendors[0] ?? null
  const loading = vendorSubscription.loading
  const error = vendorSubscription.error

  async function handleOpenChange(isOpen) {
    setUpdatingOpen(true)
    setActionError('')

    try {
      await setVendorOpen(vendor.id, isOpen)
    } catch (err) {
      setActionError(err instanceof Error ? err.message : String(err))
    } finally {
      setUpdatingOpen(false)
    }
  }

  if (loading) return <Loading />

  if (error) {
    return (
      <div className="card error" role="alert">
        <p>Could not load the vendor dashboard: {error}</p>
        <button
          type="button"
          className="btn"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </div>
    )
  }

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor dashboard</h2>
        <p className="muted">
          You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>

      {vendors.length > 1 && (
        <div className="form card">
          <label htmlFor="vendor-select">Stall</label>
          <select
            id="vendor-select"
            value={vendor.id}
            onChange={(event) => setSelectedVendorId(event.target.value)}
          >
            {vendors.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </div>
      )}

      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <label className="row">
        <span>Open</span>
        <input
          type="checkbox"
          checked={vendor.isOpen === true}
          disabled={updatingOpen}
          onChange={(event) => handleOpenChange(event.target.checked)}
        />
      </label>

      {actionError && <p className="field-error" role="alert">{actionError}</p>}

      <div className="dash-grid">
        <VendorOrders ownerUid={user.uid} />
        <MenuManager vendorId={vendor.id} />
      </div>
    </section>
  )
}

export default VendorDashboardPage
