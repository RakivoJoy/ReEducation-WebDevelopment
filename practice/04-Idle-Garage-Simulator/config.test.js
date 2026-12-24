import { test, expect } from 'vitest'
import { validate, economy, traffic, settings } from './config.js'
test('a single editable value changes tuning and invalid fields identify their source', () => {
  const edit = { ...economy, reservePercent: 30 }
  expect(validate(edit, traffic, settings).reservePercent).toBe(30)
  expect(() => validate({ ...edit, reservePercent: 101 }, traffic, settings)).toThrow(
    'economy.json reservePercent',
  )
  expect(() => validate(edit, { ...traffic, profiles: [] }, settings)).toThrow(
    'traffic.json profiles',
  )
  expect(() => validate(edit, { ...traffic, rarePercent: 99 }, settings)).toThrow('traffic.json')
})
