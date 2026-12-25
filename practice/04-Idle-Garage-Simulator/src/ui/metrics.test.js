// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { metrics, coins } from './metrics.js'
test('large balance and occupancy', () => {
  document.body.innerHTML = '<div id="metrics"></div><div id="stats"></div>'
  const g = create()
  g.coins = 1200000000
  metrics(document, g)
  expect(document.body.textContent).toContain('1,200,000')
  expect(document.body.textContent).toContain('0/4')
})
test('stable decimals truncate without rounding up', () => {
  expect([0, 12300, 1234000, 99999].map(coins)).toEqual(['0.00', '12.30', '1,234.00', '99.99'])
})
