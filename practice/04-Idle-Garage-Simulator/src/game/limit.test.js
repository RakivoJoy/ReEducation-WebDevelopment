// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from './model.js'
import { motion } from '../ui/motion.js'
test('bounded effects and saved preference', () => {
  const g = create(),
    root = document.body,
    fx = motion(root, g)
  for (let i = 0; i < 30; i++) fx.pop('x')
  expect(root.children.length).toBe(8)
  fx.dispose()
  g.effects = false
  fx.pop('x')
  expect(root.children.length).toBe(0)
})
