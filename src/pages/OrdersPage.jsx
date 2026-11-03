
import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My Orders</h2>
        <p className="muted">You haven't placed any orders yet.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My Orders</h2>

      {orders.map((order) => (
        <div className="card" key={order.id}>
          <h3>Order #{order.id}</h3>

          {order.items.map((line) => (
            <p key={line.item.id}>
              {line.item.name} × {line.qty}
            </p>
          ))}

          <p className="cart-total">
            Total: RM {order.total.toFixed(2)}
          </p>
        </div>
      ))}
    </section>
  )
}

export default OrdersPage
