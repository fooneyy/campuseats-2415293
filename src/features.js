export function toggleFavourite(favourites, itemId) {
  if (favourites.includes(itemId)) {
    return favourites.filter((id) => id !== itemId)
  }

  return [...favourites, itemId]
}
