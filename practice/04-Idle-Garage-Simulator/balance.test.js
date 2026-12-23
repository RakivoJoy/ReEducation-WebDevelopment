import { test, expect } from 'vitest'
import { range, experiment, settings } from './balance.js'
test('median and missing goals', () => {
  expect(range([1, 3, null])).toEqual({ p10: 1, median: 2, p90: 3, missing: 1 })
  expect(() => settings(['--runs', '0'])).toThrow()
  const opts = settings(['--hours', '0.001', '--runs', '1'])
  expect(experiment(opts).offline.find((x) => x.kind === 'zero').zero).toBe(true)
  expect(experiment(opts)).toEqual(experiment(opts))
})
