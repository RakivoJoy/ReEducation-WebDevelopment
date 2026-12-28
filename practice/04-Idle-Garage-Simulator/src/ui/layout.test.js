// @vitest-environment jsdom
import { test, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { create, floor } from '../game/model.js'
import { store, load } from '../platform/save.js'
import { layout } from './layout.js'
import { floors } from './floors.js'
test('pin, collapse and reverse floors across reloads without changing simulation order', async () => {
  let g = create()
  g.layout = { pinTraffic: 42 }
  g.floors.push(floor(g))
  const mount = () => {
    document.body.innerHTML = readFileSync('practice/04-Idle-Garage-Simulator/index.html', 'utf8')
    const save = () => store(localStorage, g)
    layout(document, g, save)
    floors(document.querySelector('#floors'), g, undefined, save)()
  }
  mount()
  const q = (s) => document.querySelector(s)
  expect(q('#pinned').children.length).toBe(0)
  q('#pinUpgrades').click()
  q('#traffic summary').click()
  q('#floors summary').click()
  const order = q('button#order')
  expect(order?.textContent).toBe('Floor ↑')
  order.focus()
  order.click()
  expect(document.activeElement).toBe(order)
  expect(order.textContent).toBe('Floor ↓')
  await new Promise((resolve) => setTimeout(resolve, 10))
  expect(g.floors[0].collapsed).toBe(true)
  g = load(localStorage)
  mount()
  expect(q('#dock #metrics')).toBeNull()
  expect(q('#order').nextElementSibling).toBe(q('#allFloors'))
  expect(q('#order').parentElement.className).toBe('floorActions')
  expect(q('#dock #metrics')).toBeNull()
  expect(q('#pinned #upgrades')).toBeTruthy()
  expect(q('#traffic').open).toBe(false)
  expect(q('#floors summary').textContent).toContain('Floor 2')
  expect(q('#floors details:last-child').open).toBe(false)
  expect(q('#order').textContent).toBe('Floor ↓')
  q('#order').click()
  expect(q('#floors summary').textContent).toContain('Floor 1')
})
test('bulk toggle saves once and respects mixed floors', async () => {
  document.body.innerHTML = readFileSync('practice/04-Idle-Garage-Simulator/index.html', 'utf8')
  const g = create()
  g.floors.push(floor(g))
  let saves = 0
  const save = () => saves++
  layout(document, g, save)
  const draw = floors(document.querySelector('#floors'), g, undefined, save)
  draw()
  const button = document.querySelector('#allFloors')
  expect(button?.textContent).toBe('Collapse all')
  button.click()
  await new Promise((r) => setTimeout(r, 5))
  expect(saves).toBe(1)
  expect(g.floors.every((f) => f.collapsed)).toBe(true)
  expect(button.textContent).toBe('Expand all')
  g.floors.push(floor(g))
  draw()
  expect(button.textContent).toBe('Collapse all')
  button.click()
  button.click()
  expect(document.querySelectorAll('#floors details[open]')).toHaveLength(3)
})

test('dock depends on scroll even for old unpinned saves', () => {
  document.body.innerHTML = readFileSync('practice/04-Idle-Garage-Simulator/index.html', 'utf8')
  const home = document.querySelector('#metricsHome')
  const g = create()
  g.layout = { pinMetrics: false }
  home.getBoundingClientRect = () => ({ top: -2 })
  layout(document, g, () => {})
  expect(document.querySelector('#dock #metrics')).toBeTruthy()
  expect(document.querySelector('#pinMetrics')).toBeNull()
})
