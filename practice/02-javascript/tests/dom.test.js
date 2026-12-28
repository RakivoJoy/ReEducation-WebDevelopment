// @vitest-environment jsdom
// The directive above gives this file a simulated browser document in Node.
// Node reads the HTML from disk. A visitor's browser would load the page itself.
import { readFileSync } from 'node:fs'
import { test, expect } from 'vitest'
import { within, fireEvent } from '@testing-library/dom'
import { mount } from '../mount.js'
import { card } from '../card.js'
import { render } from '../render.js'
import { courses } from '../courses.js'
import { exercise } from '../../tests/exercise.js'

test('card titles are literal', () => {
  const item = card({ title: '<em>HTML</em>', summary: 'Text' })
  expect(within(item).getByRole('heading').textContent).toBe('<em>HTML</em>')
  expect(within(item).getByRole('article').textContent).toContain('Text')
})

test('render replaces previous children', () => {
  const list = document.createElement('ul')
  for (const rows of [courses, courses.slice(1), courses, courses]) {
    render(list, rows)
    expect(list.children.length).toBe(rows.length)
  }
})

// An async callback returns a Promise, much like a C# test returning Task.
// Vitest waits for it to finish so a failure after an await still fails the test.
test('filter and recover', async () => {
  // Arrange with the real catalogue markup. 'utf8' gives us text instead of bytes.
  const source = readFileSync('practice/02-javascript/index.html', 'utf8')
  // DOMParser builds a separate document. Copy its body markup into the test page
  // so the code under test and the simulated user interact with the same elements.
  document.body.innerHTML = new DOMParser().parseFromString(source, 'text/html').body.innerHTML
  // Scripts inserted via innerHTML don't run. Do what main.js does in the browser.
  // mount draws the initial cards, subscribes to input and returns a cleanup function.
  const dispose = mount(document)
  try {
    // exercise finds the search box by its label, clicks it and tries several
    // searches. It checks headings, status text and focus after each query.
    // Wait for those simulated user actions to finish before the final edit.
    await exercise()

    // Here we send one input event directly. Testing Library sets the field's
    // value to 're' before dispatching it. mount's listener updates the list
    // synchronously, so we can inspect the document on the very next line.
    fireEvent.input(document.querySelector('input'), { target: { value: 're' } })
    // Count the article elements now in the page. A hidden article would still
    // count. The earlier heading checks in exercise also verify which titles appear.
    expect(document.querySelectorAll('article').length).toBe(1)
  } finally {
    // As in C#, finally runs even if an assertion throws. Call the function
    // returned by mount to unsubscribe the input listener.
    dispose()
    // Supplying no replacement nodes empties the body for the next test.
    document.body.replaceChildren()
  }
})
