export function validateCheckout(values) {
  const errors = {}

  if (values.name.trim().length < 3) {
    errors.name = 'Enter your name (at least 3 characters).'
  }

  if (!values.mahallah) {
    errors.mahallah = 'Please select a mahallah.'
  }

  if (!values.pickupTime) {
    errors.pickupTime = 'Pickup time must be between 07:00 and 22:00.'
  } else if (values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    errors.pickupTime = 'Pickup time must be between 07:00 and 22:00.'
  }

  return errors
}
