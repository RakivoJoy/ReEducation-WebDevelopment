import settings from '../../publish.json' with { type: 'json' }
import { mkdirSync, mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { renameSync, symlinkSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, expect, onTestFinished as cleanup } from 'vitest'
import { assemble } from '../../scripts/publishing/pages.js'
import { practiceEntries } from '../../scripts/publishing/selection.js'

const exercise = (name, enabled = true) => ({ ...settings.exercises[name], enabled })

const deployed = 'https://rakivojoy.github.io/ReEducation-WebDevelopment/'
const links = `<a href="${deployed}practice/">Practice</a> <a href="${deployed}exercises/">Exercises</a>`
const originalHome = `<article>${links}</article>`

test('README links use the published catalogue titles', () => {
  const sections = readFileSync('README.md', 'utf8').split(/^## /m).slice(1)
  function catalogue(path) {
    const url = `${deployed}${path}/`
    const section = sections.find((text) => text.split('\n')[0].trimEnd().endsWith(`](${url})`))
    expect(section, `Missing README heading linking to ${url}`).toBeDefined()
    return section
  }
  const practice = catalogue('practice')
  const exercises = catalogue('exercises')
  for (const [name, enabled] of Object.entries(settings.practice)) {
    if (enabled)
      expect(practice).toContain(`[${practiceEntries[name].title}](${deployed}practice/${name}/)`)
  }
  for (const [name, { enabled, title }] of Object.entries(settings.exercises)) {
    if (enabled)
      expect(exercises).toContain(
        `[${name.split('-')[0]} — ${title}](${deployed}exercises/${name}/)`,
      )
  }
})

test('the preview links only to demos included in this build', async () => {
  const { docs, root, site, config } = garageFixture(cleanup)
  const article = `<article><a href="${deployed}exercises/01-garage-flexbox/">Garage</a><a href="${deployed}practice/02-javascript/">Search</a></article>`
  writeFileSync(join(docs, 'index.html'), article)
  await assemble(docs, root, config)
  expect(readFileSync(join(site, 'index.html'), 'utf8')).toContain(
    '<article><a href="exercises/01-garage-flexbox/">Garage</a>Search</article>',
  )
})

test('publishes the three dashboard pages together with relative styles', async () => {
  const { docs, root, site } = garageFixture(cleanup)
  const name = '07-css-framework-comparison'
  const folder = join(site, 'practice', name)
  await assemble(docs, root, { practice: { [name]: true } })
  const catalogue = readFileSync(join(site, 'practice/index.html'), 'utf8')
  expect(catalogue).toContain('<h1>Practice Experiments</h1>')
  expect(catalogue).toContain('<p>Compare the same workshop layout')
  expect(catalogue).not.toContain('03-react')
  for (const page of ['index', 'plain', 'bootstrap', 'tailwind']) {
    const html = readFileSync(join(folder, page + '.html'), 'utf8')
    const styles = [...html.matchAll(/href="(\.\/assets\/[^"]+\.css)"/g)]
    expect(styles.length).toBeGreaterThan(0)
    for (const [, path] of styles) expect(existsSync(join(folder, path))).toBe(true)
  }
  await assemble(docs, root, { practice: { [name]: false } })
  expect(existsSync(folder)).toBe(false)
  expect(existsSync(join(site, 'practice/index.html'))).toBe(false)
})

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
  writeFileSync(join(docs, 'index.html'), originalHome)
  writeFileSync(join(source, 'övning1.html'), '<link rel="stylesheet" href="garage-flex.css">')
  writeFileSync(join(source, 'garage-flex.css'), '.garage {}')
  for (const file of ['README.md', 'assignment.pdf', 'render.png']) {
    writeFileSync(join(source, file), 'private')
  }
  return { root, docs, source, site, config: { exercises: { [name]: exercise(name) } } }
}

test.each([
  `<p>${links}</p>`,
  `<ul><li><strong><a href="${deployed}practice/">Practice</a></strong> — Learn</li><li><a href="${deployed}exercises/"><em>Exercises</em></a></li></ul>`,
  `<table><tbody><tr><td>${links}</td></tr></tbody></table>`,
])('preserves catalogue markup and unrelated links in %s', async (markup) => {
  const { docs, root, site, config } = garageFixture(cleanup)
  const article = `<article>${markup}<a href="https://example.org/">Other</a></article>`
  writeFileSync(join(docs, 'index.html'), article)
  await assemble(docs, root, config)
  const home = readFileSync(join(site, 'index.html'), 'utf8')
  const expected = article.replace(`<a href="${deployed}practice/">Practice</a>`, 'Practice')
  expect(home).toContain(expected.replace(deployed, ''))
  expect(home).not.toContain('01-garage-flexbox')
  expect(readFileSync(join(docs, 'index.html'), 'utf8')).toBe(article)
})

test('links the garage under a project subpath with or without practice', async ({
  onTestFinished,
}) => {
  const { docs, root, site, config } = garageFixture(onTestFinished)
  for (const enabled of [true, false]) {
    await assemble(docs, root, { ...config, practice: { '02-javascript-basic': enabled } })
    const home = readFileSync(join(site, 'index.html'), 'utf8')
    expect(home).toContain('href="exercises/">Exercises</a>')
    expect(home.includes('href="practice/"')).toBe(enabled)
    const route = 'exercises/01-garage-flexbox/'
    expect(home).not.toContain(route)
    const page = new URL(route, 'https://example.org/course/')
    const html = readFileSync(join(site, route, 'index.html'), 'utf8')
    const css = new URL(html.match(/href="([^"]+)"/)[1], page)
    expect(css.pathname).toBe('/course/exercises/01-garage-flexbox/garage-flex.css')
  }
})

for (const file of ['övning1.html', 'garage-flex.css']) {
  test(`reports a missing ${file}`, async ({ onTestFinished }) => {
    const { docs, root, source, config } = garageFixture(onTestFinished)
    rmSync(join(source, file))
    await expect(assemble(docs, root, config)).rejects.toThrow(file)
  })
}

test('ships both SmartParking views and only their runtime files', async ({ onTestFinished }) => {
  const { docs, root, site } = garageFixture(onTestFinished)
  const name = '04-smartparking-dashboard'
  const source = join(root, 'exercises', name)
  const output = join(site, 'exercises', name)
  const files = [
    'index.html',
    'plain.html',
    'parking.svg',
    'plain.css',
    'mode.css',
    'mode.mjs',
    'repair.mjs',
    'generated/tailwind.css',
    'generated/tailwind.LICENSE',
  ]
  mkdirSync(join(source, 'generated'), { recursive: true })
  for (const file of [...files, 'README.md', 'generated/debug.map']) {
    writeFileSync(join(source, file), file)
  }

  await assemble(docs, root, { exercises: { [name]: exercise(name) } })

  expect(readFileSync(join(site, 'exercises', 'index.html'), 'utf8')).toContain(
    `href="./${name}/">04 — SmartParking dashboard</a>`,
  )
  for (const file of files) expect(readFileSync(join(output, file), 'utf8')).toBe(file)
  expect(existsSync(join(output, 'README.md'))).toBe(false)
  expect(existsSync(join(output, 'generated/debug.map'))).toBe(false)
})

test('lists Web Quality and ships only its page and stylesheet', async ({ onTestFinished }) => {
  const { docs, root, site } = garageFixture(onTestFinished)
  const route = 'exercises/03-web-quality'
  const source = join(root, route)
  mkdirSync(join(source, 'reports'), { recursive: true })
  writeFileSync(join(source, 'reports', 'audit.json'), '{}')
  writeFileSync(join(source, 'övning3.html'), '<link href="övning3.css">')
  writeFileSync(join(source, 'övning3.css'), '.garage {}')

  await assemble(docs, root, { exercises: { '03-web-quality': exercise('03-web-quality', true) } })

  const catalogue = readFileSync(join(site, 'exercises', 'index.html'), 'utf8')
  expect(catalogue).toContain('href="./03-web-quality/">03 — Web Quality Garage</a>')
  expect(readdirSync(join(site, route)).sort()).toEqual(['index.html', 'övning3.css'])
})

test('Grid can ship alone beside its stylesheet', async ({ onTestFinished }) => {
  const { docs, root, site } = garageFixture(onTestFinished)
  const route = 'exercises/02-garage-grid'
  mkdirSync(join(root, route))
  writeFileSync(join(root, route, 'övning2.html'), '<link href="garage-grid.css">')
  writeFileSync(join(root, route, 'garage-grid.css'), '.grid {}')
  await assemble(docs, root, { exercises: { '02-garage-grid': exercise('02-garage-grid', true) } })
  expect(readdirSync(join(site, 'exercises'))).toEqual([
    '02-garage-grid',
    'index.html',
    'styles.css',
  ])
  expect(readdirSync(join(site, route)).sort()).toEqual(['garage-grid.css', 'index.html'])
  expect(readFileSync(join(site, 'exercises', 'index.html'), 'utf8')).toContain(
    'href="./02-garage-grid/">02 — CSS Grid Garage</a>',
  )
})

test('copies only the registered garage files', async ({ onTestFinished }) => {
  const { docs, root, site, config } = garageFixture(onTestFinished)
  await assemble(docs, root, config)
  const output = join(site, 'exercises', '01-garage-flexbox')
  expect(existsSync(join(output, 'index.html'))).toBe(true)
  expect(readdirSync(output).sort()).toEqual(['garage-flex.css', 'index.html'])
  expect(readFileSync(join(docs, 'index.html'), 'utf8')).toBe(originalHome)
  await assemble(docs, root, {
    exercises: { '01-garage-flexbox': exercise('01-garage-flexbox', false) },
  })
  expect(readdirSync(site)).toEqual(['index.html'])
  expect(readFileSync(join(site, 'index.html'), 'utf8')).toContain(
    '<article>Practice Exercises</article>',
  )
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
  const names = [
    '01-html-css',
    '02-javascript-basic',
    '02-javascript',
    '03-react',
    '04-Idle-Garage-Simulator',
  ]
  await assemble(docs, temp, { practice: Object.fromEntries(names.map((name) => [name, true])) })
  expect(readFileSync(join(site, 'practice', 'index.html'), 'utf8')).toContain(
    'href="./04-Idle-Garage-Simulator/">Idle Garage Simulator</a>',
  )
  for (const name of names) {
    const folder = join(site, 'practice', name)
    expect(readFileSync(join(site, 'practice', 'index.html'), 'utf8')).toContain(
      `href="./${name}/"`,
    )
    const html = readFileSync(join(folder, 'index.html'), 'utf8')
    const assets = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)]
    expect(assets.length).toBeGreaterThan(0)
    for (const [, path] of assets) {
      // Inline SVG icons have no separate file to resolve under the Pages subpath.
      if (path.startsWith('data:image/svg+xml,')) {
        const svg = decodeURIComponent(path.slice(path.indexOf(',') + 1))
        expect(svg).toMatch(/^<svg\b[^>]*>.+<\/svg>$/s)
        continue
      }
      expect(path).toMatch(/^\.\//)
      expect(existsSync(join(folder, path))).toBe(true)
    }
    expect(existsSync(join(folder, 'tests'))).toBe(false)
  }
  await assemble(docs, temp, {
    practice: {
      '01-html-css': true,
      '03-react': false,
    },
  })
  expect(home()).not.toContain('03-react')
  expect(home()).not.toContain('04-Idle-Garage-Simulator')
  expect(existsSync(join(site, 'practice', '04-Idle-Garage-Simulator'))).toBe(false)
  const launcher = readFileSync(join(site, 'practice', 'index.html'), 'utf8')
  expect(launcher).toContain('href="./01-html-css/"')
  expect(launcher).not.toContain('03-react')
  expect(existsSync(join(site, 'practice', '03-react'))).toBe(false)
  expect(home()).toBe(original)
  await assemble(docs, temp, {})
  expect(home()).toBe(original)
  expect(existsSync(join(site, 'practice'))).toBe(false)
}, 20000)

test('rebuilds the catalogue under a project path as garages are disabled', async ({
  onTestFinished,
}) => {
  const { docs, root, site } = garageFixture(onTestFinished)
  const grid = join(root, 'exercises', '02-garage-grid')
  mkdirSync(grid)
  writeFileSync(join(grid, 'övning2.html'), '<link href="garage-grid.css">')
  writeFileSync(join(grid, 'garage-grid.css'), '.grid {}')
  const folder = join(site, 'exercises')
  const base = new URL('https://example.org/course/exercises/')
  for (const [flex, gridEnabled] of [
    [true, true],
    [false, true],
    [true, false],
    [false, false],
  ]) {
    await assemble(docs, root, {
      practice: { '02-javascript-basic': true },
      exercises: {
        '01-garage-flexbox': exercise('01-garage-flexbox', flex),
        '02-garage-grid': exercise('02-garage-grid', gridEnabled),
      },
    })
    const home = readFileSync(join(site, 'index.html'), 'utf8')
    expect(home).toContain('href="practice/"')
    expect(home.includes('href="exercises/"')).toBe(flex || gridEnabled)
    expect(existsSync(folder)).toBe(flex || gridEnabled)
    const page = flex || gridEnabled ? readFileSync(join(folder, 'index.html'), 'utf8') : ''
    if (page) {
      expect(page).toContain('href="../"')
      expect(page).toContain('href="./styles.css"')
      expect(existsSync(join(folder, 'styles.css'))).toBe(true)
      for (const [, href] of page.matchAll(/href="([^"]+)"/g)) {
        expect(new URL(href, base).pathname.startsWith('/course/')).toBe(true)
      }
    }
    for (const [name, enabled, label, concept] of [
      ['01-garage-flexbox', flex, '01 — Flexbox Garage', 'wrap'],
      ['02-garage-grid', gridEnabled, '02 — CSS Grid Garage', 'span'],
    ]) {
      expect(home).not.toContain('exercises/' + name + '/')
      expect(page.includes('href="./' + name + '/"')).toBe(enabled)
      expect(page.includes(label)).toBe(enabled)
      expect(page.includes(concept)).toBe(enabled)
      expect(existsSync(join(folder, name))).toBe(enabled)
    }
  }
})

const example = {
  enabled: true,
  title: 'A <b> & "B"',
  description: '<img src=x>',
  html: 'övning1.html',
  assets: ['garage-flex.css'],
}
const manifest = (entry) => ({ exercises: { '05-demo': entry } })

test('renders manifest text literally and skips disabled entries', async () => {
  const { root, docs, site, source } = garageFixture(cleanup)
  renameSync(source, join(root, 'exercises', '05-demo'))
  await assemble(docs, root, manifest(example))
  const list = readFileSync(join(site, 'exercises/index.html'), 'utf8')
  expect(list).toContain('A &lt;b&gt; &amp;')
  expect(list).toContain('&lt;img src=x&gt;')
  await assemble(docs, root, manifest({ ...example, enabled: false }))
  expect(existsSync(join(site, 'exercises'))).toBe(false)
})

test('rejects invalid registrations before replacing the site', async () => {
  const { root, docs, site, source } = garageFixture(cleanup)
  mkdirSync(site, { recursive: true })
  writeFileSync(join(site, 'keep'), 'ok')
  renameSync(source, join(root, 'exercises', '05-demo'))
  for (const change of [
    { enabled: 1 },
    { enabled: undefined },
    { title: [] },
    { description: '' },
    { html: 'x.css' },
    { assets: 'css' },
    ...['../x', '/x', 'C:/x', 'a\\b', 'index.html', 'övning1.html', './x', 'file:stream'].map(
      (file) => ({ assets: [file] }),
    ),
    { assets: ['A', 'a'] },
    { assets: ['a/b', 'a'] },
  ]) {
    await expect(assemble(docs, root, manifest({ ...example, ...change }))).rejects.toThrow(
      /publish.json/,
    )
  }
  for (const name of ['../05-demo', '/05-demo', '05-demo.', 'index.html', '05-demo/x']) {
    await expect(assemble(docs, root, { exercises: { [name]: example } })).rejects.toThrow(
      /publish.json/,
    )
  }
  symlinkSync(docs, join(root, 'exercises', '05-demo', 'outside'), 'junction')
  await expect(
    assemble(docs, root, manifest({ ...example, assets: ['outside/index.html'] })),
  ).rejects.toThrow(/publish.json/)
  expect(readFileSync(join(site, 'keep'), 'utf8')).toBe('ok')
})

test('keeps sibling links and nested dependencies under the project prefix', async () => {
  const { root, docs, site, source } = garageFixture(cleanup)
  mkdirSync(join(source, 'sub'))
  const files = {
    'home.html': '<a href="sub/page.html">Next</a>',
    'sub/page.html':
      '<a href="../home.html#top">Home</a><script src="run.js"></script><link href="theme.css">',
    'sub/theme.css': '/* LICENSE */',
    'sub/run.js': 'void 0',
    'sub/LICENSE': 'license',
  }
  for (const [file, text] of Object.entries(files)) writeFileSync(join(source, file), text)
  renameSync(source, join(root, 'exercises', '05-demo'))
  const entry = { ...example, html: 'home.html', assets: Object.keys(files).slice(1) }
  await assemble(docs, root, manifest(entry))
  expect(readFileSync(join(site, 'exercises/index.html'), 'utf8')).toContain('href="./05-demo/">05')
  const base = new URL('https://example.org/course/exercises/05-demo/')
  const folder = join(site, base.pathname.slice(8))
  expect(readFileSync(join(folder, 'index.html'), 'utf8')).toBe(files['home.html'])
  for (const [file, text] of Object.entries(files)) {
    expect(readFileSync(join(folder, file), 'utf8')).toBe(text)
    for (const [, href] of text.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const url = new URL(href, new URL(file, base))
      expect(url.href.startsWith(base.href)).toBe(true)
      expect(existsSync(join(site, url.pathname.slice(8)))).toBe(true)
    }
  }
  expect(readdirSync(folder).sort()).toEqual(['home.html', 'index.html', 'sub'])
  await assemble(docs, root, manifest({ ...entry, enabled: false }))
  expect(existsSync(folder)).toBe(false)
  expect(existsSync(join(site, 'exercises/index.html'))).toBe(false)
})
