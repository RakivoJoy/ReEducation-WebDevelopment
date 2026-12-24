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
