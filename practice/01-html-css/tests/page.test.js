import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { expect, test } from 'vitest'
import { within } from '@testing-library/dom'

// Read the actual document so a test fixture cannot conceal missing markup.
const doc = new JSDOM(readFileSync('practice/01-html-css/index.html', 'utf8')).window.document
const page = within(doc.body)

test('the catalogue has a visible heading', () => {
  expect(page.getByRole('heading', { level: 1 }).textContent).toBe('Course catalogue')
})
