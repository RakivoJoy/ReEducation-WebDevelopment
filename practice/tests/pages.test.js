import { mkdirSync, mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, expect } from 'vitest'
import { assemble } from '../publishing/pages.js'

test('rebuilding replaces public routes and their links, including the last one', async ({
  onTestFinished,
}) => {
  const temp = mkdtempSync(join(tmpdir(), 'catalogue-'))
  onTestFinished(() => rmSync(temp, { recursive: true, force: true }))
  const docs = join(temp, 'docs')
  const site = join(temp, 'dist', 'pages')
  const home = () => readFileSync(join(site, 'index.html'), 'utf8')
  const original = '<article>Documentation</article>'
  mkdirSync(docs)
  writeFileSync(join(docs, 'index.html'), original)
  const names = ['01-html-css', '02-javascript-basic', '02-javascript', '03-react']
  await assemble(docs, temp, { practice: Object.fromEntries(names.map((name) => [name, true])) })
  for (const name of names) {
    const folder = join(site, 'practice', name)
    expect(home()).toContain(`href="practice/${name}/"`)
    const html = readFileSync(join(folder, 'index.html'), 'utf8')
    const assets = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)]
    expect(assets.length).toBeGreaterThan(0)
    for (const [, path] of assets) {
      expect(path).toMatch(/^\.\//)
      expect(existsSync(join(folder, path))).toBe(true)
    }
    expect(existsSync(join(folder, 'tests'))).toBe(false)
  }
  await assemble(docs, temp, { practice: { '01-html-css': true, '03-react': false } })
  expect(home()).not.toContain('03-react')
  const launcher = readFileSync(join(site, 'practice', 'index.html'), 'utf8')
  expect(launcher).toContain('href="./01-html-css/"')
  expect(launcher).not.toContain('03-react')
  expect(existsSync(join(site, 'practice', '03-react'))).toBe(false)
  expect(home()).toContain('01-html-css')
  await assemble(docs, temp, {})
  expect(home()).toBe(original)
  expect(existsSync(join(site, 'practice'))).toBe(false)
}, 20000)
