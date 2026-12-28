import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { test, expect } from 'vitest'
import { within } from '@testing-library/dom'

const doc = new JSDOM(readFileSync('practice/01-html-css/index.html', 'utf8')).window.document
const page = within(doc.body)
test('document language and discovery', () => {
  expect(doc.documentElement.lang).toBe('en')
  expect(doc.title).toBe('Course catalogue')
  expect(doc.querySelector('meta[name=description]').content).toContain('React')
  expect(doc.querySelector('meta[name=viewport]').content).toContain('device-width')
  expect(page.getByRole('main').textContent).toContain('AI Product Engineering')
})
test('courses are present without scripts', () => {
  const region = page.getByRole('region', { name: 'Courses' })
  expect(
    within(region)
      .getAllByRole('article')
      .map((article) => within(article).getByRole('heading').textContent),
  ).toEqual(['HTML', 'CSS', 'React'])
  expect(doc.scripts.length).toBe(0)
  expect(page.queryByRole('searchbox')).toBeNull()
})
test('skip link points at the course region', () => {
  const link = page.getByRole('link', { name: 'Skip to courses' })
  expect(doc.querySelector(link.hash)).toBe(page.getByRole('region'))
})
