// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { CourseList } from '../CourseList'
import { courses } from '../courses'

// Unmount each tree to isolate state between tests.
afterEach(cleanup)

test('the list follows the supplied order', () => {
  const view = render(<CourseList courses={courses} />)
  view.rerender(<CourseList courses={[courses[2], courses[0]]} />)
  expect(screen.getAllByRole('heading').map((h) => h.textContent)).toEqual(['React', 'HTML'])
})
