// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { CourseCard } from '../CourseCard'
import { courses } from '../courses'

// Unmount each tree to isolate state between tests.
afterEach(cleanup)

test('a title remains text', () => {
  render(<CourseCard course={{ ...courses[0], title: '<em>HTML</em>' }} />)
  expect(screen.getByRole('heading', { name: '<em>HTML</em>' })).toBeTruthy()
  expect(screen.getByText(courses[0].summary)).toBeTruthy()
})
