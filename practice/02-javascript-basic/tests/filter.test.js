// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { test, expect } from 'vitest'
import { exercise } from '../../tests/exercise.js'

test('filter the existing cards and restore them without rebuilding the list', async () => {
  const html = readFileSync('practice/02-javascript-basic/index.html', 'utf8')
  const page = new DOMParser().parseFromString(html, 'text/html')
  expect(page.querySelector('script[defer][src="./filter.js"]').type).toBe('')
  document.body.innerHTML = page.body.innerHTML
  const original = [...document.querySelectorAll('li')]
  try {
    // The test runner loads the script after the fixture, just like defer.
    await import('../filter.js')
    await exercise()
    original.forEach((card, index) => expect(document.querySelectorAll('li')[index]).toBe(card))
  } finally {
    document.body.replaceChildren()
  }
})
