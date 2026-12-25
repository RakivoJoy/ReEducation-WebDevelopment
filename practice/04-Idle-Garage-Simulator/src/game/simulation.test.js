import { test, expect } from 'vitest'
import { create } from './model.js'
import { advance } from './simulation.js'
test('partition invariant', () => {
  const a = create(),
    b = structuredClone(a)
  advance(a, 120000)
  for (let i = 0; i < 1200; i++) advance(b, 100)
  expect(a).toEqual(b)
  expect(a.total).toBeGreaterThan(0)
  expect(() => advance(b, -1)).toThrow()
  advance(b, 0)
  expect(a).toEqual(b)
})
test('depart before arrival', () => {
  const g = create(),
    f = g.floors[0],
    events = []
  f.parked.push({ exit: f.next, rate: 1 })
  advance(g, f.next, (k) => events.push(k))
  expect(events.slice(0, 2)).toEqual(['exit', 'arrival'])
})
