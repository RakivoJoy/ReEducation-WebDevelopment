import { expect, test } from 'vitest'
import { selectedExercises, selectedPages } from '../publishing/selection.js'

test('selects the Flexbox garage independently of practice pages', () => {
  const config = { practice: { '01-html-css': true }, exercises: { '01-garage-flexbox': true } }
  expect(selectedPages(config)).toEqual(['01-html-css'])
  expect(selectedExercises(config)).toEqual(['01-garage-flexbox'])
})

test('only explicit true flags add a supported route', () => {
  expect(selectedPages({})).toEqual([])
  expect(selectedPages({ practice: { '01-html-css': true, '03-react': false } })).toEqual([
    '01-html-css',
  ])
})

test.each([
  null,
  [],
  { practice: null },
  { practice: { '03-react': 'false' } },
  { practice: { '../docs': true } },
  { practice: { constructor: true } },
  { apps: { missing: true } },
  { pratice: {} },
])('rejects invalid publication choices %j', (config) => {
  expect(() => selectedPages(config)).toThrow(/publish.json/)
})
