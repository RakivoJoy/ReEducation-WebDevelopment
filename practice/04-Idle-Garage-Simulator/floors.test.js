// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from './model.js'
import { floors } from './floors.js'
test('retain manual collapse and focus', () => {
  const g = create(),
    root = document.body,
    draw = floors(root, g)
  draw()
  const el = root.querySelector('summary')
  expect(el.textContent).toContain('Mixed')
  expect(root.textContent).toContain('Standard arrivals')
  el.focus()
  el.click()
  draw()
  expect(document.activeElement).toBe(el)
  expect(el.parentElement.open).toBe(false)
  expect(root.querySelectorAll('button')[1].style.gridColumn).toBe('3')
})
