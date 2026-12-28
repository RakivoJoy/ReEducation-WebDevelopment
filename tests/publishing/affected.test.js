import { test, expect } from 'vitest'
import { select, changed } from '../../scripts/affected.mjs'

test('unions both sides of renames and transitive dependents once', () => {
  const paths = changed(
    (...args) => (args[0] === 'diff' ? 'practice/01-html-css/a\0practice/03-react/b\0' : ''),
    'base',
  )
  expect(select(paths, { html: ['basic'], basic: ['react'] }).projects.sort()).toEqual([
    'basic',
    'html',
    'react',
  ])
})
test('includes local changes and untracked paths', () => {
  expect(changed((cmd) => (cmd === 'diff' ? 'a\0' : 'b\0'))).toEqual(['a', 'b'])
})
test('falls back on unknown paths, shared tooling or bad history', () => {
  for (const path of ['unknown', 'practice/package-lock.json', '.github/workflows/verify.yml'])
    expect(select([path]).full).toBe(true)
  expect(() =>
    changed(() => {
      throw Error('missing')
    }),
  ).toThrow()
})
test('documentation runs link checks and garage stays isolated', () => {
  expect(select(['docs/guides/test.md']).projects).toEqual(['publishing'])
  expect(select(['practice/04-Idle-Garage-Simulator/index.html']).projects).toEqual(['garage'])
})
