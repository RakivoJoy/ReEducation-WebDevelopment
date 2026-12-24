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
test('reject invalid floor variation odds before playing', () => {
  const custom = structuredClone(traffic)
  custom.profiles[0].variants = [{ label: 'Local', vipPercent: 101, arrivalSeconds: [1, 3] }]
  expect(() => validate(economy, custom, settings)).toThrow('Mixed variants')
})
