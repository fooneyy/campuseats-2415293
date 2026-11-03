
import { useCart } from '../hooks/useCart.js'

function MenuItemCard({ item, onAdd }) {
  const { favourites, toggleFavourite } = useCart()

  const isFavourite = favourites.some(
    (fav) => fav.id === item.id
  )

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>

      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>

      <button
        type="button"
        className="btn btn-outline"
        onClick={() => toggleFavourite(item)}
      >
        {isFavourite ? '♥ Remove Favourite' : '♡ Add to Favourite'}
      </button>

      <button
        className="btn"
        disabled={!item.available}
        onClick={() => onAdd(item)}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default MenuItemCard
