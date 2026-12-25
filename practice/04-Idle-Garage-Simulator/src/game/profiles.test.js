import { store, load } from '../platform/save.js'
import { test, expect } from 'vitest'
import { create, floor, profile } from './model.js'
import { advance } from './simulation.js'
import { income } from './income.js'
test('specialties repeat independently of frame size', () => {
  const g = create()
  while (g.floors.length < 5) g.floors.push(floor(g))
  expect(g.floors.map((_, i) => profile(i).name)).toEqual([
    'Mixed',
    'Express',
    'Premium',
    'Freight',
    'Commuter',
  ])
  const copy = structuredClone(g)
  advance(g, 60000)
  for (let i = 0; i < 60; i++) advance(copy, 1000)
  expect(copy).toEqual(g)
  expect(income(g)).toBeGreaterThan(0)
})
test('seeded variants differ across floors and games and survive reload', () => {
  function build(seed) {
    const g = create(seed, () => 0)
    while (g.floors.length < 16) g.floors.push(floor(g))
    return g
  }
  const games = Array.from({ length: 12 }, (_, i) => build(i + 1))
  const odds = (g) =>
    g.floors.filter((f) => f.specialty === 'Premium').map((f) => profile(2, f).vipPercent)
  expect(new Set(games.flatMap(odds)).size).toBeGreaterThan(1)
  expect(games.some((g) => new Set(odds(g)).size > 1)).toBe(true)
  expect(build(1)).toEqual(games[0])
  const db = new Map(),
    storage = { getItem: (k) => db.get(k), setItem: (k, v) => db.set(k, v) }
  store(storage, games[0])
  expect(load(storage)).toEqual(games[0])
  delete games[0].floors[4].specialty
  store(storage, games[0])
  expect(profile(4, load(storage).floors[4]).name).toBe('Express')
})
