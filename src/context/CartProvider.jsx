
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

export function CartProvider({ children }) {
  const { user } = useAuth()

  return (
    <CartState key={user?.uid ?? 'guest'} user={user}>
      {children}
    </CartState>
  )
}

function CartState({ children, user }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])
  const [favourites, setFavourites] = useLocalStorage(
    user ? `ce-favs-${user.uid}` : null,
    []
  )

  const count = cart.reduce((total, line) => total + line.qty, 0)

  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  function addToCart(item) {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (line) => line.item.id === item.id
      )

      if (existing) {
        return prevCart.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...prevCart, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((prevCart) =>
      prevCart.filter((line) => line.item.id !== itemId)
    )
  }

  function toggleFavourite(item) {
    setFavourites((prevFavourites) => {
      const exists = prevFavourites.includes(item.id)

      if (exists) {
        return prevFavourites.filter((id) => id !== item.id)
      }

      return [...prevFavourites, item.id]
    })
  }

  function placeOrder(details) {
    const orderTotal = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    const newOrder = {
      ...details,
      items: cart,
      total: orderTotal,
      id: Date.now(),
    }

    setOrders((prevOrders) => [...prevOrders, newOrder])
    setCart([])
  }

  const value = {
    cart,
    orders,
    favourites,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    toggleFavourite,
    placeOrder,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
