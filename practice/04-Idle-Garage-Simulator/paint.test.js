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
