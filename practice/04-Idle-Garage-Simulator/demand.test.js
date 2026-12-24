import { test, expect } from 'vitest'
import { sample } from './demand.js'
test('count occupied bay time and waiting time', () => {
  const f = { capacity: 4, parked: [{ size: 2 }], queue: [{}] }
  expect(sample(f, 500)).toEqual([1000, 2000, 500])
})
import { measure } from './demand.js'
test('expanded Gala keeps traffic without linear overload', () => {
  const run = (m) => measure({ name: 'Premium' }, 'Gala', 24, 42, m)
  const a = run('adaptive'),
    l = run('linear')
  expect(a.occupancy).toBeGreaterThan(0.93)
  expect(a.waiting).toBeGreaterThan(0.75)
  expect(a.overflow + a.expired).toBeLessThan(l.overflow + l.expired)
})
