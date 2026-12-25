// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { payout } from './payout.js'
test('group actual earnings without affecting balance', () => {
  const g = create(),
    log = [],
    draw = payout(g, (x) => log.push(x))
  g.total = 1234
  draw()
  g.time = 3000
  draw()
  draw()
  expect(log).toEqual(['🪙 +1.23'])
  expect(g.coins).toBe(0)
})
