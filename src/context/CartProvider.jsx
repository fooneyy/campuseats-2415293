import { useEffect, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import {
  addFavourite,
  removeFavourite,
  subscribeToMyFavourites,
} from '../services/favourites.js'

export function CartProvider({ children }) {
  const { user } = useAuth()

  return (
    <CartState key={user?.uid ?? 'guest'} user={user}>
      {children}
    </CartState>
  )
}

function CartState({ children, user }) {
  const cartKey = `campuseats-cart-${user?.uid ?? 'guest'}`
  const [cart, setCart] = useLocalStorage(cartKey, [])
  const [favourites, setFavourites] = useState([])
  const [favouritesError, setFavouritesError] = useState('')

  useEffect(() => {
    if (!user) return

    const unsubscribe = subscribeToMyFavourites(
      user.uid,
      (items) => {
        setFavourites(items)
        setFavouritesError('')
      },
      (err) => setFavouritesError(err.message),
    )

    return unsubscribe
  }, [user])

  const count = cart.reduce((total, line) => total + line.qty, 0)

  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0,
  )

  function addToCart(item) {
    setCart((prevCart) => {
      const existing = prevCart.find(
        (line) => line.item.id === item.id,
      )

      if (existing) {
        return prevCart.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line,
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
            : line,
        )
        .filter((line) => line.qty > 0),
    )
  }

  function removeFromCart(itemId) {
    setCart((prevCart) =>
      prevCart.filter((line) => line.item.id !== itemId),
    )
  }

  function clearCart() {
    setCart([])
  }

  function toggleFavourite(item) {
    if (!user) {
      setFavouritesError('Log in to save favourites.')
      return
    }

    setFavouritesError('')
    const isFavourite = favourites.includes(item.id)
    const update = isFavourite
      ? removeFavourite(user.uid, item.id)
      : addFavourite(user.uid, item.id)

    update.catch((err) => setFavouritesError(err.message))
  }

  const value = {
    cart,
    favourites,
    favouritesError,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    toggleFavourite,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}