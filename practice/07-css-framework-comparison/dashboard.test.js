import { readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'
import { expect, test } from 'vitest'

const pages = ['index', 'bootstrap', 'tailwind']
for (const name of pages) {
  test(name + ' presents the workshop dashboard', () => {
    const html = readFileSync(new URL('./' + name + '.html', import.meta.url), 'utf8')
    const { document } = new JSDOM(html).window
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
