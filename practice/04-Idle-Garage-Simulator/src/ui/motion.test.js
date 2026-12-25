// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { motion } from './motion.js'
test('skip collapsed floors and clear interrupted effects', () => {
  const g = create(),
    root = document.body
  root.innerHTML = '<details data-floor="0"></details>'
  const fx = motion(root, g)
  fx.event('arrival', g.floors[0], { glyph: 'X' })
  expect(root.querySelector('.fx')).toBeNull()
  root.firstChild.open = true
  fx.event('lost', g.floors[0], { glyph: 'X' })
  expect(root.textContent).toContain('😤')
  fx.dispose()
  expect(root.querySelector('.fx')).toBeNull()
})
