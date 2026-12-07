import { useState } from 'react'
import OrderStatus from './OrderStatus.jsx'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  STATUSES,
  subscribeToVendorOrders,
  updateOrderStatus,
} from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const {
    data: orders,
    loading,
    error,
  } = useSubscription(subscribeToVendorOrders, [ownerUid], [])
  const [busyOrderId, setBusyOrderId] = useState(null)
  const [actionError, setActionError] = useState('')
  const active = orders.filter((order) => order.status !== 'Collected')

  async function handleAdvance(order, nextStatus) {
    setBusyOrderId(order.id)
    setActionError('')

    try {
      await updateOrderStatus(order.id, nextStatus)
    } catch (err) {
      setActionError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusyOrderId(null)
    }
  }

  if (loading) {
    return <p className="muted" role="status">Loading orders…</p>
  }

  if (error) {
    return (
      <div className="card error" role="alert">
        <p>Could not load vendor orders: {error}</p>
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

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>
      {actionError && <p className="field-error" role="alert">{actionError}</p>}

      {active.length === 0 ? (
        <p className="muted">No incoming orders.</p>
      ) : (
        <ul className="cart-list">
          {active.map((order) => {
            const currentIndex = STATUSES.indexOf(order.status)
            const nextStatus =
              currentIndex >= 0 && currentIndex < STATUSES.length - 1
                ? STATUSES[currentIndex + 1]
                : null

            return (
              <li key={order.id} className="cart-line">
                <div>
                  <p className="cart-name">
                    {order.studentName} · {order.pickupTime}
                  </p>
                  <p className="muted">
                    {order.items.map((item) => `${item.qty}× ${item.name}`).join(', ')}
                  </p>
                  <OrderStatus status={order.status} />
                </div>
                {nextStatus && (
                  <button
                    type="button"
                    className="btn btn-small"
                    onClick={() => handleAdvance(order, nextStatus)}
                    disabled={busyOrderId !== null}
                  >
                    {busyOrderId === order.id
                      ? 'Updating…'
                      : `Mark ${nextStatus}`}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default VendorOrders
