// @vitest-environment jsdom
import { test, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { pages } from './pages.js'
test('About returns keyboard focus without replacing the garage', () => {
  document.body.innerHTML = readFileSync('04-Idle-Garage-Simulator/index.html', 'utf8')
  pages(document)
  const open = document.querySelector('[aria-controls="about"]')
  const garage = document.querySelector('#garage')
  open.click()
  expect(garage.hidden).toBe(true)
  expect(document.activeElement.textContent).toBe('About the garage')
  document.querySelector('#about button').click()
  expect(document.activeElement).toBe(open)
  expect(garage.hidden).toBe(false)
})
