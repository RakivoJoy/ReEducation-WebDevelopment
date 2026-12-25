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
  vi.unstubAllGlobals()
})
