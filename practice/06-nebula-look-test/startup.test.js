// @vitest-environment jsdom
import { test, vi, expect } from 'vitest'
import { readFileSync } from 'node:fs'
vi.mock('three', async (importOriginal) => ({
  ...(await importOriginal()),
  WebGLRenderer: class {
    info = {}
    setAnimationLoop() {}
  },
}))
test('flight instruments and touch controls initialize together', async () => {
  document.body.innerHTML = readFileSync('practice/06-nebula-look-test/index.html', 'utf8')
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  await import('./main.js')
  expect(document.querySelector('#hud #pad').textContent).toContain('Mode')
  const { fpsBand } = await import('./engine.js')
  expect([60, 45, 29].map(fpsBand)).toEqual(['smooth', 'slow', 'low'])
  const { flight } = await import('./engine.js')
  const { g } = await import('./lab.js')
  flight.boost = true
  flight.sl = 45
  document.querySelector('#open').click()
  expect(flight.sl).toBe(0)
  expect(flight.boost).toBe(false)
  expect(flight.paused).toBe(false)
  document.querySelector('#close').click()
  expect(g.speed).toBe(0)
  const click = (label) =>
    [...document.querySelectorAll('button')].find((b) => b.textContent === label).click()
  g.bloom = 1.2
  click('Set 5')
  g.bloom = 0
  g.speed = 6
  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit5' }))
  expect(g.bloom).toBe(1.2)
  expect(g.speed).toBe(6)
  click('Save startup')
  expect(JSON.parse(localStorage.getItem('drifter.startup')).global.bloom).toBe(1.2)
  vi.stubGlobal('confirm', () => true)
  click('Hard reset')
  expect(localStorage.getItem('drifter.startup')).toBeNull()
  expect(g.bloom).toBe(0)
  const { areas } = await import('./lab.js')
  expect(areas).toHaveLength(5)
  click('Ultra')
  click('Load 3')
  expect(g.area).toBe('Deep void')
  expect(g.ultra).toBe(true)
  expect(g.bloom).toBe(0)
  click('Load 4')
  expect(g.area).toBe('Neon reef')
  click('Load 5')
  expect(g.bloom).toBe(1.2)
  click('Reset')
  const { defaults } = await import('./lab.js')
  const inside = defaults.areas['Inside a nebula']
  expect(inside.density).toBeGreaterThan(defaults.areas['Soft glow'].density)
  expect(inside.voidAmount).toBeLessThan(0.35)
  click('Ultra')
  const { ultraRatio } = await import('./engine.js')
  expect(ultraRatio(1280, 720, 8192)).toBe(3)
  expect(ultraRatio(1920, 1080, 2048)).toBeCloseTo(2048 / 1920)
  const { apply, state } = await import('./lab.js')
  const ultra = structuredClone(state)
  click('High')
  expect(g.ultra).toBe(false)
  apply(ultra)
  expect(g.ultra).toBe(true)
  expect(g.steps).toBe(48)
  click('High')
  const { targetLabel } = await import('./hud.js')
  const orb = { type: 'Orb', radius: 4, distance: 25 }
  expect(targetLabel(orb)).toBe('Orb · D: 21')
  expect(targetLabel({ ...orb, distance: 2 })).toBe('Orb · D: 0')
  expect(targetLabel()).toBe('')
  const press = (code) => window.dispatchEvent(new KeyboardEvent('keydown', { code }))
  press('KeyR')
  expect(g.range).toBe('Sprint')
  press('KeyH')
  expect(document.querySelector('#shortcuts').open).toBe(true)
  const hud = document.querySelector('#hud')
  expect(hud.hidden).toBe(false)
  press('KeyT')
  expect(document.querySelector('#panel').hidden).toBe(true)
  press('KeyG')
  expect(hud.hidden).toBe(true)
  press('KeyG')
  expect(hud.textContent).toContain('Sublight Speed')
  document.querySelector('#open').click()
  document.querySelector('#destination').value = 'Neon reef'
  click('Travel')
  expect(flight.route.name).toBe('Neon reef')
  expect(flight.route.point.z).toBeLessThan(0)
  click('Cancel flight')
  expect(flight.route).toBeNull()
  document.querySelector('#open').click()
  document.querySelector('#destination').value = 'Ember belt'
  click('Teleport')
  expect(flight.position.z).toBeLessThan(-400)
  expect(flight.sl).toBe(0)
  vi.unstubAllGlobals()
})
