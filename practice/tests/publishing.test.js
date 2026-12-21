import { expect, test } from 'vitest'
import { selectedPages } from '../publishing/selection.js'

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
