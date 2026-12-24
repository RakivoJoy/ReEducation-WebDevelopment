import { test, expect } from 'vitest'
import { compare } from './bench.js'
test('warn only on repeatable comparable slowdowns', () => {
  const report = {
    version: 1,
    environment: 'local',
    rows: [{ scenario: 'small', update: [1, 1, 1] }],
  }
  const slow = { ...report, rows: [{ scenario: 'small', update: [1, 2, 2] }] }
  const history = Array(5).fill(report)
  expect(compare(slow, history)[0]).toContain('Warning')
  expect(compare({ ...slow, environment: 'ci' }, history)[0]).toContain('Insufficient')
  expect(compare(report, history)).toEqual([])
})
