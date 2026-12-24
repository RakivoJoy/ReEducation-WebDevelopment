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
    'Express',
  ])
  const copy = structuredClone(g)
  advance(g, 60000)
  for (let i = 0; i < 60; i++) advance(copy, 1000)
  expect(copy).toEqual(g)
  expect(income(g)).toBeGreaterThan(0)
})
