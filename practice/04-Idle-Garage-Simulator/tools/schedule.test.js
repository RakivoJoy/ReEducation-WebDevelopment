import { test, expect } from 'vitest'
import { shouldRun } from './schedule.js'
test('manual, merged benchmark label and changed inputs only', () => {
  const pr = { merged: true, labels: [{ name: 'benchmark' }] }
  expect(shouldRun('workflow_dispatch', null, 'a', 'a')).toBe(true)
  expect(shouldRun('schedule', null, 'a', 'a')).toBe(false)
  expect(shouldRun('schedule', null, 'a', undefined)).toBe(true)
  expect(shouldRun('schedule', null, 'a', 'b')).toBe(true)
  expect(shouldRun('pull_request', pr, 'a', 'b')).toBe(true)
  expect(shouldRun('pull_request', { ...pr, merged: false }, 'a', 'b')).toBe(false)
  expect(shouldRun('pull_request', { ...pr, labels: [] }, 'a', 'b')).toBe(false)
})
