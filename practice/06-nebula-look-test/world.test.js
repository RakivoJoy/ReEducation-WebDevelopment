import { test, expect } from 'vitest'
import { sector } from './world.js'
test('visiting in another order does not change a sector', () => {
  const first = sector(5, -1, 0, 2)
  expect(sector(6, -1, 0, 2)).not.toEqual(first)
  expect(sector(5, -1, 0, 2)).toEqual(first)
})
