import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { submitVendorApplication } from '../services/vendors.js'

function BecomeVendorPage() {
  const { user } = useAuth()
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [openHours, setOpenHours] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!name.trim() || !location.trim() || !openHours.trim()) {
      setError('Complete all fields before submitting.')
      return
    }

    setBusy(true)
    try {
      await submitVendorApplication(user.uid, { name, location, openHours })
      setMessage('Application submitted. An admin must approve it before it appears.')
      setName('')
      setLocation('')
      setOpenHours('')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth-page">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Apply to become a vendor</h2>

        <label htmlFor="vendor-name">Stall name</label>
        <input
          id="vendor-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="vendor-location">Location</label>
        <input
          id="vendor-location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          required
        />

        <label htmlFor="vendor-hours">Opening hours</label>
        <input
          id="vendor-hours"
          value={openHours}
          onChange={(event) => setOpenHours(event.target.value)}
          placeholder="e.g. 7:00 am - 10:00 pm"
          required
        />

        {error && <p className="field-error" role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}

        <button type="submit" className="btn" disabled={busy}>
          {busy ? 'Submitting…' : 'Submit application'}
        </button>
      </form>
    </section>
  )
}

export default BecomeVendorPage
