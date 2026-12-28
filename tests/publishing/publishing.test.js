import { expect, test } from 'vitest'
import { selectedExercises, selectedPages } from '../../scripts/publishing/selection.js'
import config from '../../publish.json' with { type: 'json' }

test('selects the dashboard only when enabled', () => {
  const name = '07-css-framework-comparison'
  expect(selectedPages({ practice: { [name]: true } })).toEqual([name])
  expect(selectedPages({ practice: { [name]: false } })).toEqual([])
})

test('the checked-in publication settings only enable registered routes', () => {
  expect(() => selectedPages(config)).not.toThrow()
})

test('selects the Flexbox garage independently of practice pages', () => {
  const subset = {
    practice: { '01-html-css': true },
    exercises: { '01-garage-flexbox': { ...config.exercises['01-garage-flexbox'], enabled: true } },
  }
  expect(selectedPages(subset)).toEqual(['01-html-css'])
  expect(selectedExercises(subset)).toEqual(['01-garage-flexbox'])
})

test('selects Web Quality independently of the earlier garages', () => {
  expect(
    selectedExercises({
      exercises: { '03-web-quality': { ...config.exercises['03-web-quality'], enabled: true } },
    }),
  ).toEqual(['03-web-quality'])
})

test('only explicit true flags add a supported route', () => {
  expect(selectedPages({})).toEqual([])
  expect(selectedPages({ practice: { '01-html-css': true, '03-react': false } })).toEqual([
    '01-html-css',
  ])
})

test('omitted and disabled exercises stay out of the site', () => {
  expect(selectedExercises({})).toEqual([])
  expect(
    selectedExercises({
      exercises: {
        '01-garage-flexbox': { ...config.exercises['01-garage-flexbox'], enabled: false },
        '02-garage-grid': { ...config.exercises['02-garage-grid'], enabled: false },
      },
    }),
  ).toEqual([])
})

test.each([
  { exercises: { unknown: true } },
  { exercises: { '01-garage-flexbox': true } },
  { exercises: { '../docs': true } },
  { exercises: { '01-garage-flexbox': 'true' } },
  { apps: { '01-garage-flexbox': { ...config.exercises['01-garage-flexbox'], enabled: true } } },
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
