import { test, expect } from 'vitest'
import { stress } from './stress.js'
test('bounded stress sample', () => {
  expect(stress(60000, 3).events).toBeGreaterThan(0)
})
