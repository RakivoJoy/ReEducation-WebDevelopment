import { test, expect } from 'vitest'
import { stream, relative, sector } from './world.js'
test('subunit parallax survives a large sector offset', () => {
  expect(relative(1e8, 0.25, 16, 16e8 + 0.125)).toBe(3.875)
})
test('stream size stays bounded during simulated long travel', () => {
  const scan = stream()
  for (let t = 0; t <= 900; t += 10)
    expect(scan(7, [0, t * 3, -t * 100], 16, 1, () => {})).toBe(343)
})
test('visiting in another order does not change a sector', () => {
  const first = sector(5, -1, 0, 2)
  expect(sector(6, -1, 0, 2)).not.toEqual(first)
  expect(sector(5, -1, 0, 2)).toEqual(first)
})
