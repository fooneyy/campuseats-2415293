import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import {
  addMenuItem,
  deleteMenuItem,
  setItemAvailable,
  subscribeToMenu,
} from '../services/vendors.js'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: '',
}

function MenuManager({ vendorId }) {
  const {
    data: menu,
    loading,
    error: menuError,
  } = useSubscription(subscribeToMenu, [vendorId], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  async function handleAdd(event) {
    event.preventDefault()
    const price = Number(values.price)

    if (!values.name.trim() || !(price > 0)) {
      setError('Name and a price above 0 are required.')
      return
    }

    setBusy(true)
    setError('')
    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
      })
      setValues({ ...EMPTY })
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  async function handleAvailability(item, available) {
    setError('')
    try {
      await setItemAvailable(vendorId, item.id, available)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  async function handleDelete(item) {
    setError('')
    try {
      await deleteMenuItem(vendorId, item.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    }
  }

  return (
    <div>
      <section className="card">
        <h3>Menu items</h3>
        {loading && <p className="muted" role="status">Loading menu…</p>}
        {menuError && (
          <p className="field-error" role="alert">Could not load menu: {menuError}</p>
        )}
        {!loading && !menuError && menu.length === 0 && (
          <p className="muted">No menu items yet.</p>
        )}
        <ul className="cart-list">
          {menu.map((item) => (
            <li key={item.id} className="cart-line">
              <p className="cart-name">
                {item.name} · RM {Number(item.price).toFixed(2)}
              </p>
              <label>
                <input
                  type="checkbox"
                  checked={item.available !== false}
                  onChange={(event) =>
                    handleAvailability(item, event.target.checked)
                  }
                />{' '}
                Available
              </label>
              <button
                type="button"
                className="link danger"
                onClick={() => handleDelete(item)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {['name', 'description', 'price', 'category', 'photoUrl'].map((field) => (
          <input
            key={field}
            name={field}
            type={field === 'price' ? 'number' : 'text'}
            min={field === 'price' ? '0.01' : undefined}
            step={field === 'price' ? '0.01' : undefined}
            value={values[field]}
            onChange={handleChange}
            placeholder={
              field === 'photoUrl' ? 'Photo link (optional)' : field
            }
            aria-label={field === 'photoUrl' ? 'Photo link (optional)' : field}
          />
        ))}
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn" disabled={busy}>
          {busy ? 'Adding…' : 'Add item'}
        </button>
      </form>
    </div>
  )
}

export default MenuManager
