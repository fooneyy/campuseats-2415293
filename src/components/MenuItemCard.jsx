
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { Link } from 'react-router'

function MenuItemCard({ item, onAdd }) {
  const { favourites, favouritesError, toggleFavourite } = useCart()
  const { user } = useAuth()
  const isFavourite = favourites.includes(item.id)
  const vendorClosed = item.vendorOpen === false

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>

      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>

      {user ? (
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => toggleFavourite(item)}
        >
          {isFavourite ? '♥ Remove Favourite' : '♡ Add to Favourite'}
        </button>
      ) : (
        <p className="muted">
          <Link to="/login">Log in to save favourites</Link>
        </p>
      )}

      {favouritesError && (
        <p className="field-error" role="alert">{favouritesError}</p>
      )}

      <button
        className="btn"
        disabled={!item.available || vendorClosed}
        onClick={() => onAdd(item)}
      >
        {vendorClosed ? 'Vendor closed' : item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default MenuItemCard
