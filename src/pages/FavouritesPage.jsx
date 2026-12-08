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
  const {
    favourites,
    favouritesError,
    addToCart,
    toggleFavourite,
  } = useCart()
  const { user } = useAuth()
  const [menuSubscription, setMenuSubscription] = useState({
    key: null,
    items: [],
    loading: true,
    error: '',
  })
  const vendorIds = vendors.map((vendor) => [vendor.id, vendor.name])
  const subscriptionKey = JSON.stringify([user?.uid, vendorIds])
  const currentSubscription = menuSubscription.key === subscriptionKey
  const menuItems = currentSubscription ? menuSubscription.items : []
  const menuError = currentSubscription ? menuSubscription.error : ''
  const menusLoading =
    Boolean(user) &&
    !vendorsLoading &&
    vendors.length > 0 &&
    (!currentSubscription || menuSubscription.loading)

  useEffect(() => {
    if (!user || vendorsLoading) return

    if (vendors.length === 0) return

    let active = true
    const key = JSON.stringify([
      user.uid,
      vendors.map((vendor) => [vendor.id, vendor.name]),
    ])
    const loadedVendors = new Set()
    const errors = new Map()
    const itemsByVendor = new Map()
    const unsubscribers = vendors.map((vendor) =>
      subscribeToMenu(
        vendor.id,
        (items) => {
          if (!active) return
          errors.delete(vendor.id)
          loadedVendors.add(vendor.id)
          const itemsWithVendor = items.map((item) => ({
            ...item,
            vendorName: vendor.name,
            vendorOpen: vendor.isOpen === true,
          }))
          itemsByVendor.set(vendor.id, itemsWithVendor)
          setMenuSubscription({
            key,
            items: [...itemsByVendor.values()].flat(),
            loading:
              loadedVendors.size < vendors.length && errors.size === 0,
            error: errors.values().next().value ?? '',
          })
        },
        (err) => {
          if (!active) return
          errors.set(vendor.id, err.message)
          setMenuSubscription({
            key,
            items: [...itemsByVendor.values()].flat(),
            loading: false,
            error: errors.values().next().value ?? '',
          })
        },
      ),
    )

    return () => {
      active = false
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
            isFavourite
            favouritesError={favouritesError}
            toggleFavourite={toggleFavourite}
          />
        ))}
      </div>
    </section>
  )
}

export default FavouritesPage