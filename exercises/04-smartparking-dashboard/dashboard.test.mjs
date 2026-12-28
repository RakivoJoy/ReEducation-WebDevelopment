import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(new URL('../../practice/package.json', import.meta.url))
const { JSDOM } = require('jsdom')
const { getByRole, getAllByRole } = require('@testing-library/dom')

for (const version of ['plain', 'tailwind']) {
  const source = readFileSync(new URL(version + '.html', import.meta.url), 'utf8')
  const url = 'https://example.test/garage/' + version + '.html'

  test(version + ' comparison works without scripts', () => {
    const { document } = new JSDOM(source, { url }).window
    const nav = getByRole(document, 'navigation', { name: 'Dashboard versions' })
    const links = getAllByRole(nav, 'link')
    assert.deepEqual(
      links.map((link) => link.textContent),
      ['Plain CSS', 'Tailwind CSS'],
    )
    assert.deepEqual(
      links.map((link) => link.pathname),
      ['/garage/plain.html', '/garage/tailwind.html'],
    )
    assert.equal(getByRole(nav, 'link', { current: 'page' }).href, url)
    assert.equal(document.querySelector('label').hidden, true)
  })

  test(version + ' defaults survive navigation and reload', async () => {
    const { setupMode } = await import('./mode.mjs')
    for (const query of ['', '?style=unknown', '?style=defaults']) {
      const { window } = new JSDOM(source, { url: url + query + '#overview' })
      setupMode(window)
      const doc = window.document
      const toggle = getByRole(doc, 'checkbox', { name: 'Framework defaults' })
      function check(enabled) {
        const search = enabled ? '?style=defaults' : ''
        assert.equal(toggle.checked, enabled)
        assert.equal(doc.documentElement.hasAttribute('data-defaults'), enabled)
        assert.equal(
          Boolean(doc.querySelector('link[rel=stylesheet]').disabled),
          enabled && version === 'plain',
        )
        const nav = getByRole(doc, 'navigation', { name: 'Dashboard versions' })
        for (const link of getAllByRole(nav, 'link')) assert.equal(link.search, search)
        assert.equal(doc.querySelector('a[href="#overview"]').href, window.location.href)
      }
      const initial = query === '?style=defaults'
      check(initial)
      toggle.click()
      check(!initial)
      assert.equal(window.location.href, url + (initial ? '' : '?style=defaults') + '#overview')
      toggle.click()
      check(initial)
      window.close()
    }
  })

  test(version + ' dashboard', () => {
    const { document } = new JSDOM(source).window
    const nav = getByRole(document, 'navigation', { name: 'Primary' })
    const main = getByRole(document, 'main', { name: 'Garage level A — Status' })
    const heading = getByRole(main, 'heading', { level: 1 })
    assert.equal(getByRole(nav, 'link', { name: 'Overview' }).hash, '#' + heading.id)
    assert.deepEqual(
      [...document.querySelectorAll('link[rel=stylesheet]')].map((link) => link.href),
      [version === 'plain' ? 'plain.css' : 'generated/tailwind.css', 'mode.css'],
    )
    assert.deepEqual(
      [...main.querySelectorAll('dd')].map((dd) => dd.textContent.trim().replace(/\s+/g, ' ')),
      ['4,500 kr', '87%', '1 Action required'],
    )
    const table = getByRole(main, 'table', { name: 'Recent parking sessions' })
    assert.equal(getAllByRole(table, 'columnheader').length, 4)
    assert.deepEqual(
      [...table.tBodies[0].rows].map((row) =>
        [...row.cells].map((cell) => cell.textContent.trim()).join(' '),
      ),
      [
        'ABC-123 14:22 04 Active',
        'XYZ-987 14:05 19 Active',
        'KML-442 13:58 12 Completed',
        'LZX-757 11:23 11 Active',
        'ULL-147 10:57 01 Active',
      ],
    )
    assert.match(
      getByRole(main, 'region', { name: 'Current fault reports' }).textContent,
      /Space 14.*Charging station out of order \(short circuit\)/s,
    )
  })
}
