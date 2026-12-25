import { test, expect } from 'vitest'
import { relative, sector } from './world.js'
test('subunit parallax survives a large sector offset', () => {
  expect(relative(1e8, 0.25, 16, 16e8 + 0.125)).toBe(3.875)
})
test('visiting in another order does not change a sector', () => {
  const first = sector(5, -1, 0, 2)
  expect(sector(6, -1, 0, 2)).not.toEqual(first)
  expect(sector(5, -1, 0, 2)).toEqual(first)
})
