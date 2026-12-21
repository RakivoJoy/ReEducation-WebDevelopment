import { test, expect } from 'vitest'
import { courses } from '../courses.js'
import { matches, normalize } from '../search.js'
import { cases } from '../../tests/cases.js'

test('only outer whitespace is removed', () => {
  expect(normalize(' Re Act ')).toBe('re act')
  expect(normalize('  ')).toBe('')
})

test.each(cases)('title search for "%s"', (query, expected) => {
  const before = structuredClone(courses)
  expect(matches(courses, query).map((course) => course.title)).toEqual(expected)
  expect(courses).toEqual(before)
})
