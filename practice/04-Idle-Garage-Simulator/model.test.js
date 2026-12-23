import { test, expect } from 'vitest'
import { create, random } from './model.js'
test('independent replay', () => {
  const a = create(42, () => 10),
    b = create(42, () => 10)
  expect(a).toEqual(b)
  expect(a.coins).toBe(0)
  expect(a.floors[0].capacity).toBe(4)
  expect(random(a)).toBe(random(b))
  a.floors[0].capacity++
  expect(a).not.toEqual(b)
})
