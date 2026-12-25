import { test, expect } from 'vitest'
import { create, floor } from './model.js'
import { buy } from './shop.js'
import { resume } from './resume.js'
import { automation } from './autobuy.js'
test('reserve tracks enabled earnings, including fractions and manual spending', () => {
  const g = create()
  const tick = automation(g)
  g.coins = g.total = 400000
  tick(400000)
  expect(g.auto.enabled).toBe(false)
  g.auto.enabled = true
  g.coins = 399999
  tick(399999)
  g.coins++
  tick(1)
  expect(g.auto.reserve).toBe(100000)
  g.coins = 120000
  buy(g, 'space')
  expect(g.auto.reserve).toBe(20000)
  g.auto.enabled = false
  g.time = 5000
  expect(tick(1000)).toBeUndefined()
  expect(g.auto.reserve).toBe(20000)
})
test('rotate through floors, buy once after a long gap and expand from savings', () => {
  const g = create()
  g.floors.push(floor(g))
  const tick = automation(g, 30)
  g.auto.enabled = true
  g.coins = g.total = 1000000
  for (let i = 0; i < 2; i++) {
    g.time += 50000
    g.coins += 1000
    expect(tick(1000)).toBe('space')
    expect(tick(0)).toBeUndefined()
  }
  expect(g.floors.map((f) => f.capacity)).toEqual([5, 5])
  expect(g.auto.reserve).toBe(300600)
  g.time += 2000
  g.coins += 59000000
  expect(tick(59000000)).toBe('floor')
  expect(g.auto.reserve).toBe(0)
  expect(g.floors.length).toBe(3)
})
test('capped garage expands with available cash and resume skips purchases', () => {
  const g = create()
  const tick = automation(g)
  g.auto.enabled = true
  const f = g.floors[0]
  f.capacity = 24
  f.vip = Array.from({ length: 24 }, (_, i) => i)
  g.coins = g.total = 5000000
  resume(g, g.saved + 60000)
  expect(g.floors.length).toBe(1)
  expect(g.auto.reserve).toBe(0)
  expect(tick(0)).toBe('floor')
})
test('use existing cash for expansion on successive live decisions without double counting', () => {
  const g = create()
  while (g.floors.length < 4) g.floors.push(floor(g))
  g.coins = g.total = 3961734380
  g.auto = { enabled: true, reserve: 1237460 }
  const tick = automation(g)
  expect(tick(0)).toBeUndefined()
  expect(g.auto.reserve).toBe(990433595)
  g.time = 2000
  expect(tick(0)).toBe('floor')
  expect(g.coins).toBe(3723270380)
  expect(tick(0)).toBeUndefined()
  g.time += 2000
  expect(tick(0)).toBe('floor')
  expect(g.floors).toHaveLength(6)
  g.time += 2000
  expect(tick(0)).toBe('floor')
})

test.each(['signs', 'cover', 'meters', 'service', 'special'])(
  'buy the remaining %s level',
  (type) => {
    const g = create()
    g.floors.push(floor(g))
    const f = g.floors[0]
    Object.assign(f, { capacity: 24, signs: 3, cover: 3, meters: 3, service: 3, special: 3 })
    f.vip = Array.from({ length: 24 }, (_, i) => i)
    f[type] = 2
    g.floors.push(floor(g))
    g.coins = g.total = 52000000
    const tick = automation(g)
    g.auto.enabled = true

    g.time = 2000
    expect(tick(0)).toBe(type)
    expect(f[type]).toBe(3)
    expect(g.auto.cursor).toBe(1)
  },
)

test.each([
  [0, false, 'signs'],
  [1, false, 'space'],
  [0, true, 'vip'],
  [1, true, 'space'],
])('choose with %i queued and occupied=%s', (queued, occupied, expected) => {
  const g = create()
  const f = g.floors[0]
  f.capacity = 10
  if (queued) f.queue.push({})
  if (occupied) f.parked.push({ bays: [0] })
  g.coins = g.total = 2000000
  const tick = automation(g)
  g.auto.enabled = true

  g.time = 2000
  expect(tick(0)).toBe(expected)
})

test('only buy signs when the full quote fits outside savings', () => {
  const g = create()
  g.floors[0].capacity = 10
  g.coins = g.total = 599999
  g.auto = { enabled: true, reserve: 200000 }
  const tick = automation(g)

  g.time = 2000
  expect(tick(0)).toBeUndefined()
  g.coins++
  g.time += 2000
  expect(tick(1)).toBe('signs')
  expect(g.coins).toBe(200000)
  expect(g.auto.reserve).toBe(200000)
})
