import { test, expect } from 'vitest'
import { earn, depart } from './income.js'
import { create } from './model.js'
test('fractional parked income, simultaneous exits', () => {
  const g = create(),
    f = g.floors[0]
  f.queue = [{ rate: 10 }]
  f.parked = [1, 2].map((rate) => ({ rate, exit: 333 }))
  earn(g, 333)
  expect(g.coins).toBe(999)
  g.time = 333
  depart(g, f, () => {})
  earn(g, 1)
  expect(g.total).toBe(999)
  expect(f.parked).toHaveLength(0)
})
