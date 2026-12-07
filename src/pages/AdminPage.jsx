import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  approveVendorApplication,
  subscribeToPendingVendorApplications,
} from '../services/vendors.js'

function AdminPage() {
  const {
    data: applications,
    loading,
    error,
  } = useSubscription(subscribeToPendingVendorApplications, [], [])
  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState('')
  const [message, setMessage] = useState('')

  async function handleApprove(application) {
    setBusyId(application.id)
    setActionError('')
    setMessage('')

    try {
      await approveVendorApplication(application)
      setMessage(`${application.name} approved. Their account now has the vendor role.`)
    } catch (err) {
      setActionError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <section>
      <h2 className="section-title">Vendor applications</h2>

      {actionError && <p className="field-error" role="alert">{actionError}</p>}
      {message && <p role="status">{message}</p>}

      {loading && <p className="muted" role="status">Loading applications…</p>}
      {error && <p className="field-error" role="alert">Could not load applications: {error}</p>}

      {!loading && !error && applications.length === 0 && (
        <p className="muted">There are no pending vendor applications.</p>
      )}

      <div className="grid">
        {applications.map((application) => (
          <article className="card" key={application.id}>
            <h3>{application.name}</h3>
            <p className="muted">{application.location}</p>
            <p className="muted">{application.openHours}</p>
            <button
              type="button"
              className="btn"
              onClick={() => handleApprove(application)}
              disabled={busyId !== null}
            >
              {busyId === application.id ? 'Approving…' : 'Approve vendor'}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AdminPage
