// @vitest-environment jsdom
import { test, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { pages } from './pages.js'
test('About returns keyboard focus without replacing the garage', () => {
  document.body.innerHTML = readFileSync('practice/04-Idle-Garage-Simulator/index.html', 'utf8')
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
test('settings require a separate confirmation and cancel on navigation', () => {
  document.body.innerHTML = readFileSync('practice/04-Idle-Garage-Simulator/index.html', 'utf8')
  let resets = 0
  pages(document, {
    reset: () => {
      resets++
      return false
    },
    preferences: [],
  })
  const click = (s) => document.querySelector(s).click()
  click('[aria-controls="settings"]')
  click('#reset')
  click('#cancelReset')
  expect(resets).toBe(0)
  click('#reset')
  click('#settings .back')
  expect(document.querySelector('#confirmation').hidden).toBe(true)
  click('[aria-controls="settings"]')
  click('#reset')
  click('#confirmReset')
  expect(resets).toBe(1)
  expect(document.querySelector('#settings').textContent).toContain('Could not reset')
})
