import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { subscribeToMenu } from '../services/vendors.js'

function FavouritesPage({
  vendors,
  loading: vendorsLoading,
  error: vendorsError,
  reload,
}) {
  const { favourites, addToCart } = useCart()
  const { user } = useAuth()
  const [menuItems, setMenuItems] = useState([])
  const [menusLoading, setMenusLoading] = useState(true)
  const [menuError, setMenuError] = useState('')

  useEffect(() => {
    if (!user || vendorsLoading) return

    if (vendors.length === 0) {
      setMenuItems([])
      setMenusLoading(false)
      return
    }

    setMenusLoading(true)
    setMenuError('')
    setMenuItems([])

    const loadedVendors = new Set()
    const unsubscribers = vendors.map((vendor) =>
      subscribeToMenu(
        vendor.id,
        (items) => {
          const itemsWithVendor = items.map((item) => ({
            ...item,
            vendorName: vendor.name,
          }))

          setMenuItems((current) => [
            ...current.filter((item) => item.vendorId !== vendor.id),
            ...itemsWithVendor,
          ])

          loadedVendors.add(vendor.id)
          if (loadedVendors.size === vendors.length) {
            setMenusLoading(false)
          }
        },
        (err) => {
          setMenuError(err.message)
          setMenusLoading(false)
        },
      ),
    )

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe())
    }
  }, [user, vendors, vendorsLoading])

  if (!user) {
    return (
      <section>
        <h2 className="section-title">My Favourites</h2>
        <p className="muted">
          <Link to="/login">Log in to save favourites</Link>
        </p>
      </section>
    )
  }

  if (vendorsError) {
    return (
      <div className="card error" role="alert">
        <p>Could not load vendors: {vendorsError}</p>
        <button className="btn" onClick={reload}>Try again</button>
      </div>
    )
  }

  if (vendorsLoading || menusLoading) {
    return <p className="muted" role="status">Loading favourites…</p>
  }

  if (menuError) {
    return (
      <div className="card error" role="alert">
        <p>Could not load menu items: {menuError}</p>
        <button className="btn" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    )
  }

  const favouriteItems = menuItems.filter((item) =>
    favourites.includes(item.id),
  )

  if (favouriteItems.length === 0) {
    return (
      <section>
        <h2 className="section-title">My Favourites</h2>
        <p className="muted">You haven’t added any favourite items yet.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My Favourites</h2>
      <div className="grid">
        {favouriteItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onAdd={addToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default FavouritesPage