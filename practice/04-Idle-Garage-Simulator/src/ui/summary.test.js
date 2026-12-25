// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { summary } from './summary.js'
import { resume } from '../game/resume.js'
test('dismiss returns focus and same time cannot pay twice', () => {
  document.body.innerHTML = '<details><summary>Floor</summary></details>'
  const g = create(42, () => 0)
  summary(document.body, resume(g, 90000000))
  expect(document.body.textContent).toContain('86400')
  document.querySelector('button').click()
  expect(document.activeElement.tagName).toBe('SUMMARY')
  expect(resume(g, 90000000).amount).toBe(0)
})
