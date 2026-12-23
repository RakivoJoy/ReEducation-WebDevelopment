import { test, expect } from 'vitest'
import { buy } from './shop.js'
import { rate } from './income.js'
import { create } from './model.js'
import { fit } from './bays.js'
test('VIP bonuses apply once', () => {
  const g = create(),
    f = g.floors[0],
    v = { vip: true, bays: [1, 3], rate: 2 }
  g.coins = 3000000
  expect(rate(f, v)).toBe(6)
  expect(buy(g, 'vip', 0, 1)).toBe(true)
  expect(fit(f, 2, true)).toEqual(v.bays)
  expect(buy(g, 'vip', 0, 1)).toBe(false)
  buy(g, 'vip', 0, 3)
  expect(rate(f, v)).toBe(12)
  expect(rate(f, { ...v, vip: false })).toBe(4)
})
