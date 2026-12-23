import { test, expect } from 'vitest'
import { arrive, admit } from './traffic.js'
import { create, floor } from './model.js'
test('overflow, expiry and oldest fitting first', () => {
  const g = create(),
    f = g.floors[0],
    other = floor(g),
    log = []
  for (let i = 0; i < 9; i++) arrive(g, f, (k) => log.push(k))
  expect(log.at(-1)).toBe('lost')
  expect(other.queue).toHaveLength(0)
  f.queue.forEach((v, i) => {
    v.size = i === 1 ? 3 : 1
  })
  f.queue[0].expiry = 0
  admit(g, f, (k) => log.push(k))
  expect(f.parked.map((v) => v.key)).toEqual([3, 4, 5, 6])
  expect(f.queue.map((v) => v.key)).toEqual([2, 7, 8])
})
