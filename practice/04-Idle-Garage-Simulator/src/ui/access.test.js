// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { paint } from './paint.js'
import { floors } from './floors.js'
import { advance } from '../game/simulation.js'
test('keep label clear on spanning vehicle and name queue', () => {
  const g = create()
  advance(g, 3000)
  floors(document.body, g, paint(g))()
  expect(document.querySelectorAll('button')[2].classList.contains('tail')).toBe(true)
  expect(document.querySelector('.queue').hasAttribute('aria-label')).toBe(true)
})
