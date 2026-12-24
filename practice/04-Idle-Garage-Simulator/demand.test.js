import { test, expect } from 'vitest'
import { sample } from './demand.js'
test('count occupied bay time and waiting time', () => {
  const f = { capacity: 4, parked: [{ size: 2 }], queue: [{}] }
  expect(sample(f, 500)).toEqual([1000, 2000, 500])
})
