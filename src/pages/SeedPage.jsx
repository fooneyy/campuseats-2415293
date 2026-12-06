import { useState } from 'react'
import { seedDemoData } from '../services/vendors.js'

function SeedPage() {
  const [message, setMessage] = useState('')

  async function handleSeed() {
    setMessage('Seeding…')

    try {
      const response = await fetch('/api/vendors.json')
      if (!response.ok) throw new Error(`Could not load vendors (${response.status})`)

      const vendors = await response.json()
      await seedDemoData(vendors)
      setMessage(`Done: ${vendors.length} vendors written to Firestore.`)
    } catch (err) {
      setMessage(`Failed: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  return (
    <section className="card">
      <h2 className="section-title">Seed Firestore</h2>
      <button className="btn" onClick={handleSeed}>Load demo data</button>
      {message && <p>{message}</p>}
    </section>
  )
}

export default SeedPage