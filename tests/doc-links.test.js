// From the repository root: npm run test:links
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, posix, resolve, relative } from 'node:path'
import GithubSlugger from 'github-slugger'
import { JSDOM } from 'jsdom'
import { marked } from 'marked'
import { expect, test } from 'vitest'

const root = resolve(import.meta.dirname, '..')
const site = join(root, 'docs/_site')
const read = (dir, file) => readFileSync(join(dir, file), 'utf8').replace(/^\uFEFF/, '')

test.each([
  ['../Moved.md', false],
  ['../moved.md#old', false],
  ['../moved.md?view=1#new', true],
  ['../%C3%B6.html', true],
  ['../../moved.md', false],
])('resolves %s relative to the source', (link, expected) => {
  const files = new Map([
    ['moved.md', new Set(['new'])],
    ['ö.html', new Set()],
  ])
  expect(exists(files, 'notes/index.md', link)).toBe(expected)
})

function exists(files, source, link) {
  const [url, fragment] = link.split('#')
  const path = decodeURIComponent(url.split('?')[0])
  const target = !path
    ? source
    : posix.join(path.startsWith('/') ? '.' : posix.dirname(source), path).replace(/\/$/, '')
  if (!files.has(target)) {
    return (
      !fragment &&
      (target === '.' || [...files.keys()].some((file) => file.startsWith(target + '/')))
    )
  }
  return !fragment || files.get(target).has(decodeURIComponent(fragment))
}

function parse(raw, markdown) {
  const doc = JSDOM.fragment(markdown ? marked.parse(raw) : raw)
  if (markdown) {
    const slugger = new GithubSlugger()
    for (const heading of doc.querySelectorAll('h1,h2,h3,h4,h5,h6')) {
      heading.id ||= slugger.slug(heading.textContent)
    }
  }
  return {
    ids: new Set([...doc.querySelectorAll('[id]')].map((node) => node.id)),
    links: ['href', 'src'].flatMap((attr) =>
      [...doc.querySelectorAll('[' + attr + ']')].map((node) => node.getAttribute(attr)),
    ),
  }
}

test('Markdown supports repeated headings and reference links but ignores code examples', () => {
  const page = parse(
    '## A!\n## A!\n\n[guide][g] and `[example](missing.md)`\n\n[g]: guide.md',
    true,
  )
  expect([...page.ids]).toEqual(['a', 'a-1'])
  expect(page.links).toEqual(['guide.md'])
})

function navigation({ items = [] }) {
  return items.flatMap((item) =>
    [item.href, item.topicHref, item.tocHref, ...navigation(item)].filter(Boolean),
  )
}

test('nested DocFX navigation targets an actual HTML heading', () => {
  const page = parse('<h2 id="moved">New title</h2><img src="diagram.svg">', false)
  const files = new Map([['guide.html', page.ids]])
  const links = navigation({
    items: [{ items: [{ topicHref: '../guide.html#moved', tocHref: 'old.json' }] }],
  })
  expect(links.map((link) => exists(files, 'docs/toc.json', link))).toEqual([true, false])
  expect(page.links).toEqual(['diagram.svg'])
})

function siteFiles(dir) {
  // Ignore stale HTML left on disk after a page moves.
  const manifest = JSON.parse(read(dir, 'manifest.json'))
  const pages = manifest.files.flatMap((entry) =>
    Object.values(entry.output).map((output) => output.relative_path),
  )
  const assets = readdirSync(join(dir, 'public'), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
  return [...pages, ...assets, 'favicon.ico', 'logo.svg']
}

async function verify(dir, paths, generated) {
  const files = new Map()
  const references = []
  for (const file of paths) {
    expect(existsSync(join(dir, file)), file).toBe(true)
    files.set(file, new Set())
    if (generated && posix.basename(file) === 'toc.json') {
      references.push([file, navigation(JSON.parse(read(dir, file)))])
    }
    const markdown = /\.md$/i.test(file)
    if (!markdown && !/\.html$/i.test(file)) continue
    const { ids, links } = parse(read(dir, file), markdown)
    files.set(file, ids)
    if (generated || markdown) references.push([file, links])
  }
  expect(references.length).toBeGreaterThan(0)
  const errors = []
  const checked = new Map()
  for (const [source, links] of references) {
    for (const link of new Set(links)) {
      try {
        if (/^(https?:)?\/\//i.test(link)) {
          const url = new URL(link, 'https://example.org')
          const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
          if (process.env[local ? 'CHECK_PREVIEWS' : 'CHECK_EXTERNAL'] !== '1') continue
          if (!checked.has(link)) {
            const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
            await response.body?.cancel()
            checked.set(link, response.status)
          }
          if (checked.get(link) >= 400) errors.push([source, link, checked.get(link)])
        } else if (!/^[a-z][a-z0-9+.-]*:/i.test(link) && !exists(files, source, link)) {
          errors.push([source, link])
        }
      } catch (error) {
        errors.push([source, link, error.message])
      }
    }
  }
  expect(errors).toEqual([])
}

test('repository Markdown links resolve with exact case', async () => {
  const paths = execFileSync('git', ['ls-files', '-co', '-z', '--exclude-standard'], {
    cwd: root,
    encoding: 'utf8',
  })
    .split('\0')
    .filter((file) => file && existsSync(join(root, file)))
  await verify(root, paths, false)
}, 240000)

// The ordinary Vitest job has no .NET build. The DocFX job must never skip missing output.
test.runIf(import.meta.env.MODE === 'docfx' || existsSync(join(site, 'manifest.json')))(
  'generated DocFX links resolve',
  async () => {
    await verify(site, siteFiles(site), true)
    const manifest = JSON.parse(read(site, 'manifest.json'))
    const titles = new Set()
    for (const page of manifest.files.filter((entry) => entry.type === 'Conceptual')) {
      const file = page.output['.html'].relative_path
      const { document } = new JSDOM(read(site, file)).window
      expect(document.documentElement.lang, file).toBe('en')
      expect(document.title, file).toMatch(/\S/)
      expect(titles.has(document.title), file).toBe(false)
      titles.add(document.title)
      expect(document.querySelector('meta[name="description"]')?.content, file).toMatch(/\S/)
    }
    const home = new JSDOM(read(site, 'index.html'))
    const doc = home.window.document
    const headings = doc.querySelectorAll('article :is(h1,h2,h3,h4,h5,h6)')
    let previous = 0
    for (const heading of headings) {
      const level = Number(heading.tagName.slice(1))
      expect(level, heading.textContent).toBeLessThanOrEqual(previous + 1)
      previous = level
    }
    for (const [icon, href] of [
      ['bi-github', 'https://github.com/RakivoJoy/ReEducation-WebDevelopment'],
      ['bi-book', 'https://rakivojoy.github.io/ReEducation-WebDevelopment/'],
      ['bi-linkedin', 'https://www.linkedin.com/in/rakiv-joy/'],
    ]) {
      const link = doc.querySelector(`article a.repository-link[href="${href}"]`)
      expect(link, href).toBeTruthy()
      expect(link.textContent, href).toMatch(/\S/)
      expect(link.querySelector(`.${icon}[aria-hidden="true"]`), href).toBeTruthy()
    }
    expect(doc.querySelector('footer a')?.href).toBe('https://github.com/RakivoJoy')
    home.window.close()
  },
  240000,
)
