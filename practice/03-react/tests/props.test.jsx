// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CoursePage } from '../CoursePage'
import { courses } from '../courses'

// Unmount each tree to isolate state between tests.
afterEach(cleanup)

test('updated courses are filtered with the existing query', async () => {
  const view = render(<CoursePage courses={courses} />)
  await userEvent.setup().type(screen.getByRole('searchbox'), 're')
  const redux = { id: 'redux', title: 'Redux', summary: 'Extra fixture' }
  view.rerender(<CoursePage courses={[...courses, redux]} />)
  expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
    'React',
    'Redux',
  ])
  view.rerender(<CoursePage courses={courses} />)
  expect(screen.queryByText('Redux')).toBeNull()
})
