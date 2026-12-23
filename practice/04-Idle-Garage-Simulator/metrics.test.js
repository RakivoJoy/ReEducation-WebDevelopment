// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from './model.js'
import { metrics } from './metrics.js'
test('large balance and occupancy', () => {
  document.body.innerHTML = '<div id="metrics"></div><div id="stats"></div>'
  const g = create()
  g.coins = 1200000000
  metrics(document, g)
  expect(document.body.textContent).toContain('1,200,000')
  expect(document.body.textContent).toContain('0/4')
})
