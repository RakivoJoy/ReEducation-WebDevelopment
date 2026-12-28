import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { expect, test } from 'vitest'

const pages = ['plain', 'bootstrap', 'tailwind']

test.each(['bootstrap', 'tailwind'])('%s loads browser-ready styles on Live Server', (name) => {
  const html = readFileSync(new URL('./' + name + '.html', import.meta.url), 'utf8')
  const { document } = new JSDOM(html).window
  const href = document.querySelector('link[rel="stylesheet"]').getAttribute('href')
  const css = readFileSync(new URL(href, import.meta.url), 'utf8')
  expect(css).not.toMatch(/@import|@theme|@source/)
  expect(css).toContain(name === 'bootstrap' ? '.d-flex{' : '.flex{')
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
