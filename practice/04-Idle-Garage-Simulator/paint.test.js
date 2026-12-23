// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from './model.js'
import { paint } from './paint.js'
import { floors } from './floors.js'
import { advance } from './simulation.js'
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
