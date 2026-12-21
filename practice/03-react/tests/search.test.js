import { test, expect } from 'vitest'
import { courses } from '../courses'
import { courses as original } from '../../02-javascript/courses.js'
import { cases } from '../../tests/cases.js'
import { matches } from '../search'

test('typed course data matches the original with unique IDs', () => {
  expect(courses).toEqual(original)
  expect(new Set(courses.map((c) => c.id)).size).toBe(courses.length)
})

test.each(cases)('typed title search for "%s"', (query, expected) => {
  expect(matches(courses, query).map((c) => c.title)).toEqual(expected)
})
