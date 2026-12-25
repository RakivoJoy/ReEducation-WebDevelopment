import { test, expect } from 'vitest'
import { record, reward } from './stats.js'
import { create } from './model.js'
import { advance } from './simulation.js'
test('milestones only once', () => {
  const g = create(),
    events = []
  record(g, 'arrival', { tier: 2, vip: true })
  expect(g.stats.rare).toBe(1)
  g.total = 1000000
  for (let i = 0; i < 2; i++) reward(g, (k) => events.push(k))
  expect(events).toEqual(['milestone', 'milestone'])
  expect(g.coins).toBe(0)
  advance(g, 120000)
  expect(g.stats.admitted + g.stats.lost + g.floors[0].queue.length).toBe(g.serial)
})
