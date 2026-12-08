import { describe, expect, it } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
  it('adds an item that is not already a favourite', () => {
    expect(toggleFavourite([], 'x1')).toEqual(['x1'])
  })

  it('removes an existing favourite', () => {
    expect(toggleFavourite(['x1', 'x2'], 'x1')).toEqual(['x2'])
  })

  it('returns to the original list when toggled twice', () => {
    const favourites = ['x1']
    const toggledOnce = toggleFavourite(favourites, 'x2')
    const toggledTwice = toggleFavourite(toggledOnce, 'x2')

    expect(toggledTwice).toEqual(favourites)
  })
})
