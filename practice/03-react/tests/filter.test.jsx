// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CourseFilter } from '../CourseFilter'

// Unmount each tree to isolate state between tests.
afterEach(cleanup)

test('the parent controls the displayed query', async () => {
  const edit = vi.fn()
  const view = render(<CourseFilter query="x" onQueryChange={edit} />)
  const field = screen.getByRole('searchbox')
  await userEvent.setup().type(field, ' ')
  expect(edit).toHaveBeenCalledWith('x ')
  expect(field.value).toBe('x')
  view.rerender(<CourseFilter query="css" onQueryChange={edit} />)
  expect(field.value).toBe('css')
})
