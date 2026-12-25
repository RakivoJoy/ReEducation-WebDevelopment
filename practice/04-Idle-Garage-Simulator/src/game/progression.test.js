import { test, expect } from 'vitest'
import { create, floor } from './model.js'
import { buy, price } from './shop.js'
import { rate } from './income.js'
import { load, store } from '../platform/save.js'
test('late expansion and upgrades stay reachable', () => {
  const g = create()
  while (g.floors.length < 100) {
    const i = g.floors.length
    expect(Number.isSafeInteger(price(g, 'floor'))).toBe(true)
    g.floors.push(floor(g))
    expect(price(g, 'signs', i)).toBeGreaterThan(price(g, 'signs', i - 1))
    expect(Number.isSafeInteger(price(g, 'space', i))).toBe(true)
  }
  expect(price(g, 'floor')).toBe(Infinity)
})
test('repeatable improvements apply only to the chosen floor and survive reload', () => {
  const g = create()
  g.floors.push(floor(g))
  const v = { rate: 4, bays: [0], tier: 1 }
  expect(rate(g.floors[1], v)).toBeGreaterThan(rate(g.floors[0], v))
  for (const key of ['signs', 'cover', 'special', 'meters', 'service']) {
    for (let level = 1; level <= 3; level++) {
      g.coins = price(g, key, 1) - 1
      expect(buy(g, key, 1)).toBe(false)
      g.total += ++g.coins
      expect(buy(g, key, 1)).toBe(true)
      expect(g.coins).toBe(0)
    }
    expect(price(g, key, 1)).toBe(Infinity)
  }
  let raw
  store({ setItem: (_, s) => (raw = s) }, g)
  expect(load({ getItem: () => raw }).floors).toEqual(g.floors)
  expect(rate(g.floors[0], v)).toBe(4)
})

test('six floors quote whole coins without floating point drift', () => {
  const g = create()
  while (g.floors.length < 6) g.floors.push(floor(g))
  expect(price(g, 'floor')).toBe(933120000)
})
test('legacy saves restore the floor type and first Access level', () => {
  const g = create()
  g.floors.push(floor(g))
  const f = g.floors[1]
  delete f.specialty
  delete f.index
  f.signs = true
  const restored = load({ getItem: () => JSON.stringify({ version: 1, g }) })
  expect(restored.floors[1]).toMatchObject({ index: 1, specialty: 'Express' })
  expect(price(restored, 'signs', 1)).toBe(3200000)
})

test.each([
  ['Mixed', {}, 2],
  ['Express', { size: 1 }, 5],
  ['Premium', { vip: true }, 15],
  ['Freight', { size: 2 }, 5],
  ['Commuter', { tier: 0 }, 5],
  ['Overnight', {}, 2],
  ['Festival', { tier: 2 }, 5],
])('%s rewards eligible visits once', (specialty, traits, bonus) => {
  const g = create()
  const f = g.floors[0]
  f.specialty = specialty
  const v = { rate: 3, bays: [0], ...traits }
  const before = rate(f, v)
  g.coins = price(g, 'special')
  expect(buy(g, 'special')).toBe(true)
  expect(rate(f, v) - before).toBe(bonus)
})
test('a regular car receives no concierge bonus', () => {
  const f = create().floors[0]
  Object.assign(f, { specialty: 'Premium', special: 3 })
  expect(rate(f, { rate: 3, bays: [0], vip: false })).toBe(3)
})
