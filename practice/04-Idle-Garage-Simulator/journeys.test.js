import { advance } from './simulation.js'
import { resume } from './resume.js'
// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { create } from './model.js'
import { load, store } from './save.js'

const q = (s) => document.querySelector(s)
const saved = () => load(localStorage)
const click = (s) => q(s).click()
const wait = (ms) => vi.advanceTimersByTime(ms)
const garage = () => create(42, () => Date.now())
let dispose
function visibility(hidden) {
  Object.defineProperty(document, 'hidden', { value: hidden, configurable: true })
  document.dispatchEvent(new Event('visibilitychange'))
}
async function launch(prepare = () => {}) {
  vi.useFakeTimers()
  vi.resetModules()
  document.body.innerHTML = readFileSync('04-Idle-Garage-Simulator/index.html', 'utf8')
  const g = garage()
  prepare(g)
  store(localStorage, g)
  vi.stubGlobal('navigator', { locks: { request: (_, enter) => enter() } })
  const app = await import('./main.js')
  dispose = app.stopGarage
  expect(dispose).toBeTypeOf('function')
}
afterEach(() => {
  dispose?.()
  delete document.hidden
  vi.unstubAllGlobals()
  vi.useRealTimers()
  localStorage.clear()
  document.body.replaceChildren()
})

test('Basic | learn, earn and buy the first space', async () => {
  await launch()
  click('[aria-controls="about"]')
  expect(q('#garage').hidden).toBe(true)
  click('#about .back')
  expect(q('#shop button').disabled).toBe(true)
  wait(60000)
  visibility(true)
  const before = saved()
  expect(before.coins).toBeGreaterThanOrEqual(100000)
  visibility(false)
  click('#shop button')
  expect(saved().coins).toBe(before.coins - 100000)
  visibility(true)
  visibility(false)
  expect(q('#floors .lot').querySelectorAll('button')).toHaveLength(5)
})
test('Mid | convert an occupied bay, expand, sort and restore compact views', async () => {
  await launch((g) => advance(g, 1800000))
  const occupied = saved().floors[0].parked[0].bays[0]
  const bay = q('#shop label:nth-child(2) select')
  bay.value = String(occupied)
  bay.dispatchEvent(new Event('change'))
  const buttons = document.querySelectorAll('#shop button')
  buttons[1].click()
  expect(saved().floors[0].vip).toContain(occupied)
  buttons[2].click()
  expect(saved().floors).toHaveLength(2)
  wait(60000)
  click('#order')
  click('#allFloors')
  click('#pinMetrics')
  const balance = saved().coins
  expect(q('#floors summary').textContent).toContain('Floor 2')
  expect(q('#floors .parked').textContent).toMatch(/Parked [1-9]/)
  expect(q('#floors .waiting').textContent).toMatch(/Waiting [1-8]/)
  visibility(true)
  visibility(false)
  expect(saved().coins).toBe(balance)
  expect(q('#pinMetrics').getAttribute('aria-pressed')).toBe('true')
  expect(q('#floors summary').textContent).toContain('Floor 2')
  expect(q('#allFloors').textContent).toBe('Expand all')
  click('#allFloors')
  expect(document.querySelectorAll('#floors details[open]')).toHaveLength(2)
})

test('Advanced | expand from cash, rotate investments and credit absence once', async () => {
  await launch((g) => {
    g.total = g.coins = 25000000
  })
  click('#order')
  click('aside > button:last-of-type')
  wait(2000)
  expect(saved().floors).toHaveLength(2)
  const investments = (g) => g.floors.map((f) => f.capacity + f.vip.length)
  wait(4000)
  expect(investments(saved())).toEqual([5, 5])
  visibility(true)
  const expected = saved()
  wait(7200000)
  resume(expected, Date.now())
  visibility(false)
  expect(saved().coins).toBe(expected.coins)
  expect(investments(saved())).toEqual([5, 5])
  expect(q('.return')).toBeTruthy()
  click('.return button')
  visibility(true)
  visibility(false)
  expect(saved().coins).toBe(expected.coins)
  expect(saved().layout.highestFirst).toBe(true)
  expect(saved().auto.enabled).toBe(true)
  wait(1750)
  expect(saved().floors).toHaveLength(2)
  wait(250)
  expect(saved().floors).toHaveLength(3)
})
test('Settings | restart with saved display preferences and no stale progress', async () => {
  await launch((g) => {
    g.total = g.coins = 25000000
  })
  click('[aria-controls="settings"]')
  click('#preferences label:nth-child(3) input')
  click('#reset')
  click('#confirmReset')
  expect(saved().coins).toBe(0)
  expect(q('#pinMetrics').getAttribute('aria-pressed')).toBe('true')
  expect(q('#garage').hidden).toBe(false)
  wait(2000)
  visibility(true)
  visibility(false)
  expect(saved().total).toBe(0)
  expect(saved().floors).toHaveLength(1)
})
test('inspection targets the purchased floor after sorting', async () => {
  await launch((g) => {
    g.coins = g.total = 10000000
  })
  click('#shop > button:last-of-type')
  wait(250)
  click('#order')
  const button = q('#floors .lot button:nth-of-type(3)')
  button.focus()
  button.click()
  expect(document.activeElement).toBe(button)
  expect(q('#shop select').value).toBe('1')
  expect(q('#shop label:nth-child(2) select').value).toBe('2')
  click('#shop > button:nth-of-type(2)')
  expect(saved().floors[1].vip).toEqual([2])
})
