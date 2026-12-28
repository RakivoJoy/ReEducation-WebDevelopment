import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { expect, test } from 'vitest'

const pages = ['plain', 'bootstrap', 'tailwind']

test('all four pages describe their purpose and expose the style switch in a landmark', () => {
  const descriptions = new Set()
  const titles = new Set()
  for (const name of ['index', ...pages]) {
    const html = readFileSync(new URL('./' + name + '.html', import.meta.url), 'utf8')
    const { document } = new JSDOM(html).window
    const description = document.querySelector('meta[name="description"]')?.content
    expect(description).toBeTruthy()
    descriptions.add(description)
    titles.add(document.title)
    expect(document.querySelectorAll('main h1')).toHaveLength(1)
    expect(document.querySelector('#defaults').closest('main,header,aside')).not.toBeNull()
  }
  expect(descriptions.size).toBe(4)
  expect(titles.size).toBe(4)
})

test.each(['index', ...pages])('%s can switch styling without leaving the page', async (name) => {
  const html = readFileSync(new URL('./' + name + '.html', import.meta.url), 'utf8')
  const { window } = new JSDOM(html, { url: 'https://example.test/practice/' + name + '.html' })
  const doc = window.document
  const toggle = doc.querySelector('#defaults')
  expect(toggle).not.toBeNull()
  const { setupMode } = await import('./mode.js')
  setupMode(window)
  toggle.click()
  expect(window.location.search).toBe('?style=defaults')
  expect(doc.querySelector('a[href*="bootstrap.html"]').search).toBe('?style=defaults')
  if (name === 'index') expect(doc.querySelectorAll('iframe')).toHaveLength(3)
  if (name === 'tailwind') {
    expect(doc.querySelector('article').parentElement.classList.contains('flex')).toBe(true)
    expect(doc.querySelector('button').classList.contains('bg-indigo-700')).toBe(true)
  }
  if (name === 'bootstrap') {
    expect(doc.querySelector('article').classList.contains('flex-fill')).toBe(true)
  }
  toggle.click()
  expect(window.location.search).toBe('')
  expect(doc.querySelectorAll('iframe')).toHaveLength(0)
  window.close()
})

test.each(['bootstrap', 'tailwind'])('%s loads browser-ready styles on Live Server', (name) => {
  const html = readFileSync(new URL('./' + name + '.html', import.meta.url), 'utf8')
  const { document } = new JSDOM(html).window
  const href = document.querySelector('link[rel="stylesheet"]').getAttribute('href')
  const css = readFileSync(new URL(href, import.meta.url), 'utf8')
  expect(css).not.toMatch(/@import|@theme|@source/)
  expect(css).toContain(name === 'bootstrap' ? '.d-flex{' : '.flex{')
  if (name === 'tailwind') {
    expect(css).toContain('.bg-indigo-700{')
    expect(css).toContain('.matched\\:bg-teal{')
  }
})

test('the README and comparison link the same dashboard previews', () => {
  const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8')
  const { document } = new JSDOM(read('./index.html')).window
  for (const page of pages) {
    const src = './screenshots/' + page + '.png'
    const preview = document.querySelector('article a[href="./' + page + '.html"] img')
    expect(preview?.getAttribute('src')).toBe(src)
    expect(preview.alt).toBeTruthy()
    expect(read('./README.md')).toContain('](' + src + ')')
    const png = readFileSync(new URL(src, import.meta.url))
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1440, 1000])
  }
})

test('the project index links to each live dashboard', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
  const { document } = new JSDOM(html).window
  expect(
    [...document.querySelectorAll('main article h2 a')].map((a) => a.getAttribute('href')),
  ).toEqual(pages.map((page) => './' + page + '.html'))
})
for (const name of pages) {
  test(name + ' presents the workshop dashboard', () => {
    const html = readFileSync(new URL('./' + name + '.html', import.meta.url), 'utf8')
    const { document } = new JSDOM(html).window
    expect(document.querySelector('header a[href="./index.html"]').textContent).toContain('Compare')
    expect(document.querySelector('nav [aria-current=page]').getAttribute('href')).toBe(
      './' + name + '.html',
    )
    expect([...document.querySelectorAll('nav a')].map((a) => a.getAttribute('href'))).toEqual(
      pages.map((page) => './' + page + '.html'),
    )
    expect(document.querySelector('h1').textContent).toBe('Workshop overview')
    expect([...document.querySelectorAll('article h3')].map((h) => h.textContent.trim())).toEqual([
      'Flexbox essentials',
      'Accessible navigation patterns',
      'Design tokens',
    ])
    expect(document.querySelectorAll('details summary')).toHaveLength(3)
    for (const card of document.querySelectorAll('article')) {
      const title = card.querySelector('h3').textContent.trim()
      expect(card.querySelector('summary').getAttribute('aria-label')).toContain(title)
    }
    expect([...document.querySelectorAll('progress')].map((p) => p.value)).toEqual([18, 24, 12])
    const email = document.querySelector('input[type=email]')
    expect(email.labels[0].textContent).toContain('Email')
    expect(email.checkValidity()).toBe(false)
    email.value = 'alex'
    expect(email.checkValidity()).toBe(false)
    email.value = 'alex@example.test'
    expect(email.checkValidity()).toBe(true)
  })
}
