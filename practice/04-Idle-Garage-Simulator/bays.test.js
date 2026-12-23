import { test, expect } from 'vitest'
import { fit, release } from './bays.js'
test('alternating lanes cannot bridge gaps', () => {
  const f = { capacity: 6, parked: [{ bays: [2, 4] }, { bays: [3] }] }
  expect(fit(f, 2)).toBeUndefined()
  release(f, f.parked[0])
  expect(fit(f, 3)).toEqual([0, 2, 4])
  expect(fit(f, 4)).toBeUndefined()
})
