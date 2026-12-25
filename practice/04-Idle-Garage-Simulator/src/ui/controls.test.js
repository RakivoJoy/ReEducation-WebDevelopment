// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { controls } from './controls.js'
test('repeat purchase cannot overspend', () => {
  const g = create()
  g.coins = 100000
  let saves = 0
  const draw = controls(document.body, g, () => saves++)
  draw()
  const button = document.querySelector('button')
  button.click()
  button.click()
  expect(g.coins).toBe(0)
  expect(saves).toBe(1)
  expect(button.disabled).toBe(true)
})
