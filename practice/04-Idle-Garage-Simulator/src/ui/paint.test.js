// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { paint } from './paint.js'
import { floors } from './floors.js'
import { advance } from '../game/simulation.js'
test('one spanning glyph and live queue', () => {
  const g = create(),
    draw = floors(document.body, g, paint(g))
  advance(g, 3000)
  draw()
  expect(document.querySelectorAll('.vehicle')).toHaveLength(1)
  advance(g, 60000)
  draw()
  expect(document.querySelectorAll('.vehicle')).toHaveLength(g.floors[0].parked.length)
  expect(document.querySelector('.queue').textContent).toContain('Waiting')
})
test.each([1, 2, 3, 4])('place labels around a %i-bay icon', (size) => {
  const g = create()
  const f = g.floors[0]
  f.capacity = 8
  f.parked = [
    {
      key: 1,
      name: 'Test',
      glyph: 'X',
      size,
      rate: 1,
      bays: Array.from({ length: size }, (_, i) => 2 * i),
    },
  ]
  const root = document.createElement('div')
  floors(root, g, paint(g))()
  expect(root.querySelector('.vehicle').classList.contains('wide')).toBe(size % 2 === 0)
  expect(root.querySelectorAll('.tail')).toHaveLength(Math.floor(size / 2))
})
test('collapsed floors show each parked vehicle once and update the waiting line', () => {
  const g = create()
  const f = g.floors[0]
  const root = document.createElement('div')
  const draw = floors(root, g, paint(g))
  f.collapsed = true
  f.parked = [{ name: 'Bus', glyph: '🚌', bays: [0, 2], size: 2, rate: 2 }]
  f.queue = [
    { name: 'Car', glyph: '🚗' },
    { name: 'Taxi', glyph: '🚕' },
  ]
  draw()
  const summary = root.querySelector('summary')
  expect(summary.textContent).toContain('Parked 1 · 🚌')
  expect(summary.textContent.match(/🚌/gu)).toHaveLength(1)
  expect(summary.textContent).toContain('Waiting 2/8 · 🚗 🚕')
  f.parked = []
  f.queue.shift()
  draw()
  expect(summary.textContent).toContain('Parked 0')
  expect(summary.textContent).toContain('Waiting 1/8 · 🚕')
  expect(summary.textContent).not.toContain('🚗')
})
