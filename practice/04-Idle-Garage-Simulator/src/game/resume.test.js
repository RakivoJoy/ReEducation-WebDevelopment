import { test, expect } from 'vitest'
import { resume } from './resume.js'
import { create } from './model.js'
test.each([-1, 0, 5, 10, 11, 86400, 90000])('away %i', (s) => {
  const g = create(42, () => 0)
  g.floors[0].next = 20000
  g.floors[0].parked = [{ rate: 2, exit: 20000, bays: [0] }]
  const r = resume(g, s * 1000)
  expect(r.amount).toBe(2000 * Math.max(0, Math.min(s, 86400)))
  expect(resume(g, s * 1000).amount).toBe(0)
})
test('zero yield and fractional sample', () => {
  const g = create(42, () => 0)
  expect(resume(g, 50).amount).toBe(0)
  expect(resume(g, 4001).amount).toBe((4001 - 2757) * 2)
})
