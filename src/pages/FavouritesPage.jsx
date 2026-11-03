
import { useCart } from '../hooks/useCart.js'
import MenuItemCard from '../components/MenuItemCard.jsx'

function FavouritesPage() {
  const { favourites, addToCart } = useCart()

  if (favourites.length === 0) {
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
        {favourites.map((item) => (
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
