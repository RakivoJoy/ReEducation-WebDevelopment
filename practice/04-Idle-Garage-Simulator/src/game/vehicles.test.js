import { test, expect } from 'vitest'
import { fleet, pick } from './vehicles.js'
test('unique vehicles and tier boundaries', () => {
  expect(new Set(fleet.map((v) => v.id)).size).toBe(fleet.length)
  expect(fleet.every((v) => v.name && v.size >= 1 && v.size <= 4 && v.rate > 0)).toBe(true)
  expect([0, 0.84999, 0.85, 0.99499, 0.995].map((x) => pick(x, 0).tier)).toEqual([0, 0, 1, 1, 2])
})
