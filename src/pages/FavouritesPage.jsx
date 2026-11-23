
import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import MenuItemCard from '../components/MenuItemCard.jsx'

function FavouritesPage({ vendors }) {
  const { favourites, addToCart } = useCart()
  const { user } = useAuth()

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

  const favouriteItems = vendors
    .flatMap((vendor) => vendor.menu)
    .filter((item) => favourites.includes(item.id))

  if (favouriteItems.length === 0) {
    return (
      <section>
        <h2 className="section-title">My Favourites</h2>
        <p className="muted">
          You haven't added any favourite items yet.
        </p>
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
