import { STATUSES } from '../services/orders.js'

function OrderStatus({ status }) {
  const index = STATUSES.indexOf(status)

  return (
    <ol className="status-steps" aria-label={`Status: ${status}`}>
      {STATUSES.map((step, i) => (
        <li key={step} className={i <= index ? 'done' : ''}>
          {step}
        </li>
      ))}
    </ol>
  )
}

export default OrderStatus