import { test, expect } from 'vitest'
import { create } from './model.js'
import { buy, price } from './shop.js'
test('exact funds, bounds and rejected transactions', () => {
  const g = create()
  g.coins = 100000
  expect(buy(g, 'space')).toBe(true)
  expect(g.coins).toBe(0)
  const copy = structuredClone(g)
  expect(buy(g, 'space')).toBe(false)
  expect(g).toEqual(copy)
  g.floors[0].capacity = 24
  expect(price(g, 'space')).toBe(Infinity)
  g.coins = 5000000
  expect(buy(g, 'floor')).toBe(true)
  expect(g.floors[1].capacity).toBe(4)
  g.floors.length = 50
  expect(price(g, 'floor')).toBe(Infinity)
})
