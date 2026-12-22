import { mkdirSync, mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test, expect } from 'vitest'
import { assemble } from '../publishing/pages.js'

/** Create a disposable repository with only the files needed for a garage build. */
function garageFixture(onTestFinished) {
  const root = mkdtempSync(join(tmpdir(), 'garage-'))
  onTestFinished(() => rmSync(root, { recursive: true, force: true }))
  const docs = join(root, 'docs')
  const name = '01-garage-flexbox'
  const source = join(root, 'exercises', name)
  const site = join(root, 'dist', 'pages')
  mkdirSync(docs)
  mkdirSync(source, { recursive: true })
  writeFileSync(join(docs, 'index.html'), '<article>Docs</article>')
  writeFileSync(join(source, 'övning1.html'), '<link rel="stylesheet" href="garage-flex.css">')
  writeFileSync(join(source, 'garage-flex.css'), '.garage {}')
  for (const file of ['README.md', 'assignment.pdf', 'render.png']) {
    writeFileSync(join(source, file), 'private')
  }
  return { root, docs, source, site, config: { exercises: { [name]: true } } }
}

test('copies only the registered garage files', async ({ onTestFinished }) => {
  const { docs, root, site, config } = garageFixture(onTestFinished)
  await assemble(docs, root, config)
  const output = join(site, 'exercises', '01-garage-flexbox')
  expect(existsSync(join(output, 'index.html'))).toBe(true)
  expect(readdirSync(output).sort()).toEqual(['garage-flex.css', 'index.html'])
})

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
