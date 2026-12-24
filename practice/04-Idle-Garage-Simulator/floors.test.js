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
test('collapsed income follows multi-bay VIP payouts', () => {
  const root = document.createElement('div'),
    g = create(),
    draw = floors(root, g)
  draw()
  const el = root.querySelector('summary')
  expect(el.textContent).toContain('0 coins/s')
  el.click()
  const f = g.floors[0]
  f.parked.push({ bays: [0, 2], rate: 2, vip: true })
  draw()
  expect(el.textContent).toContain('6 coins/s')
  f.vip = [0, 2]
  draw()
  expect(el.textContent).toContain('12 coins/s')
  f.parked = []
  draw()
  expect(el.textContent).toContain('0 coins/s')
})
