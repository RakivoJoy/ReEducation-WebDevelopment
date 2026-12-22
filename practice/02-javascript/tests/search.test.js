// Named imports bring two Vitest tools into this file. test registers a case
// and expect starts a check against the actual value produced by our code.
import { test, expect } from 'vitest'
// Use the same course data and search functions as the browser catalogue.
import { courses } from '../courses.js'
import { matches, normalize } from '../search.js'
// Each row pairs the text someone types with an array of expected course titles.
import { cases } from '../../tests/cases.js'

// The string names the test in the report. The second argument is a function
// with no parameters, like a C# () => { ... } lambda. Vitest calls it later.
test('only outer whitespace is removed', () => {
  // Read from the inside out. The quoted input is our setup (Arrange).
  // normalize runs immediately (Act). It trims the ends and lowercases the text.
  // expect receives that result. toBe checks it against the exact string (Assert).
  // The space between the words must survive, so 'react' would fail this check.
  expect(normalize(' Re Act ')).toBe('re act')

  // Two spaces leave no characters after trimming. '' is a string of length 0.
  // This checks the search key, without needing a search box or a browser.
  expect(normalize('  ')).toBe('')
})

// Like an xUnit [Theory], test.each runs the same test separately for every row.
// %s puts the first value in the report. Both values become callback arguments.
test.each(cases)('title search for "%s"', (query, expected) => {
  // Arrange a snapshot before searching. A simple assignment would share the
  // same array, so an edit to a course title would also change our evidence.
  const before = structuredClone(courses)

  // Act by calling matches. It returns course objects, but each expected row
  // lists titles. map extracts one title per match, like LINQ Select(...).ToArray().
  // Assert with toEqual to compare the strings in order. With arrays, toBe
  // would ask whether both variables refer to the very same array.
  expect(matches(courses, query).map((course) => course.title)).toEqual(expected)

  // Check the source separately. A search could return the right titles while
  // silently changing the courses available for the next search.
  expect(courses).toEqual(before)
})
