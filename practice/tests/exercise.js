import { screen } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { expect } from 'vitest'
import { cases } from './cases.js'

/** Exercise a mounted page through accessible controls, independent of framework. */
export async function exercise() {
  const user = userEvent.setup()
  const input = screen.getByRole('searchbox', { name: 'Filter courses' })
  const titles = () => screen.queryAllByRole('heading', { level: 3 }).map((h) => h.textContent)
  const all = ['HTML', 'CSS', 'React']
  expect(titles()).toEqual(all)
  expect(screen.getByRole('main').textContent).toContain('AI Product Engineering')
  expect(screen.getByRole('link', { name: 'Skip to courses' }).hash).toBe('#courses')
  await user.click(input)
  // Await each edit before observing the UI. Repetition catches stale state.
  for (const [query, expected] of [
    ...cases,
    ['re', ['React']],
    ['css', ['CSS']],
    ...Array(2)
      .fill([
        ['re', ['React']],
        ['xyz', []],
        ['', all],
      ])
      .flat(),
  ]) {
    await user.clear(input)
    if (query) await user.type(input, query)
    expect(input.value).toBe(query)
    expect(titles()).toEqual(expected)
    expect(screen.getByRole('status').textContent).toBe(expected.length ? '' : 'No courses found')
    if (!expected.length) {
      expect(screen.queryAllByRole('article')).toHaveLength(0)
      expect(document.querySelector('section').textContent).not.toContain('0')
    }
    expect(document.activeElement).toBe(input)
  }
}
