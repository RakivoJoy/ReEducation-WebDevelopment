import { test, expect } from 'vitest'
import { store, load, key, due } from './save.js'
import { create } from '../game/model.js'
import { advance } from '../game/simulation.js'
test('round trip and damaged saves', () => {
  const db = new Map(),
    storage = { getItem: (k) => db.get(k), setItem: (k, v) => db.set(k, v) },
    g = create()
  advance(g, 30000)
  expect(due(g, g.saved + 15000)).toBe(true)
  store(storage, g)
  expect(load(storage)).toEqual(g)
  for (const raw of [
    '{',
    '{"version":2}',
    JSON.stringify({ version: 1, g: { ...g, coins: -1 } }),
  ]) {
    db.set(key, raw)
    expect(() => load(storage)).toThrow()
    expect(db.get(key)).toBe(raw)
  }
  expect(() => store(null, g)).toThrow()
})
