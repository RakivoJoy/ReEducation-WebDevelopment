import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, expect, test } from 'vitest'

const script = new URL('../../scripts/new-project.mjs', import.meta.url)
let root

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'reeducation-scaffold-'))
  mkdirSync(join(root, 'practice'))
  mkdirSync(join(root, 'exercises'))
})

afterEach(() => rmSync(root, { recursive: true, force: true }))

function scaffold(...args) {
  return execFileSync(process.execPath, [fileURLToPath(script), ...args], {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}

test('previews generated paths without writing files', () => {
  const output = scaffold('--dry-run', 'practice', 'new-demo', 'react')
  expect(output).toContain('practice/new-demo/main.jsx')
  expect(existsSync(join(root, 'practice', 'new-demo'))).toBe(false)
})

test('creates an exercise and refuses to overwrite it', () => {
  scaffold('exercise', 'new-demo', 'javascript')
  const page = join(root, 'exercises', 'new-demo', 'index.html')
  const rendered = readFileSync(page, 'utf8')
  expect(rendered).toContain('src="./main.js"')
  expect(() => scaffold('exercise', 'new-demo', 'static')).toThrow(/already exists/)
  expect(readFileSync(page, 'utf8')).toBe(rendered)
})

test('rejects invalid names, paths and technologies', () => {
  for (const slug of ['../elsewhere', 'two words', 'con']) {
    expect(() => scaffold('practice', slug, 'react')).toThrow(/slug/)
  }
  expect(() => scaffold('practice', 'new-demo', 'unknown')).toThrow(/technology/)
})
