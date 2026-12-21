// @vitest-environment jsdom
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

test('filter and recover', async () => {
  const source = readFileSync('02-javascript/index.html', 'utf8')
  document.body.innerHTML = new DOMParser().parseFromString(source, 'text/html').body.innerHTML
  const dispose = mount(document)
  try {
    await exercise()
    fireEvent.input(document.querySelector('input'), { target: { value: 're' } })
    expect(document.querySelectorAll('article').length).toBe(1)
  } finally {
    // Drop listeners before discarding this test's fixture.
    dispose()
    document.body.replaceChildren()
  }
})
