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
  g.floors.length = 100
  expect(price(g, 'floor')).toBe(Infinity)
})
test('round once after scaling each floor and reject unsafe quotes', () => {
  const g = create()
  g.floors = Array(60).fill(g.floors[0])
  expect(Array.from({ length: 7 }, (_, i) => price(g, 'space', i) / 1000)).toEqual([
    100, 100, 100, 150, 225, 350, 600,
  ])
  expect(price(g, 'vip', 3)).toBe(1200000)
  g.coins = 1199999
  expect(buy(g, 'vip', 3)).toBe(false)
  g.coins++
  expect(buy(g, 'vip', 3)).toBe(true)
  expect(g.coins).toBe(0)
  g.floors[0].capacity = 23
  expect(Number.isSafeInteger(price(g, 'space', 59))).toBe(true)
})
test('access purchases are manual, affordable and limited per floor', () => {
  const g = create()
  for (const type of ['signs', 'cover']) {
    g.coins = price(g, type) - 1
    expect(buy(g, type)).toBe(false)
    g.coins++
    expect(buy(g, type)).toBe(true)
    expect(g.floors[0][type]).toBe(1)
    expect(price(g, type)).toBeGreaterThan(0)
  }
})
