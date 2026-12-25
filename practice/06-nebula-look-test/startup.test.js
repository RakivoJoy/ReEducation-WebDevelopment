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
  document.body.innerHTML = readFileSync('06-nebula-look-test/index.html', 'utf8')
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
  vi.unstubAllGlobals()
})
