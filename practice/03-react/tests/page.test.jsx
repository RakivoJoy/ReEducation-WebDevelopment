// @vitest-environment jsdom
import { afterEach, test } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { CoursePage } from '../CoursePage'
import { courses } from '../courses'
import { exercise } from '../../tests/exercise.js'

// Unmount each tree to isolate state between tests.
afterEach(cleanup)

test('matches the browser module through two recovery cycles', async () => {
  render(<CoursePage courses={courses} />)
  await exercise()
})
