import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(new URL('../../practice/package.json', import.meta.url))
const { JSDOM } = require('jsdom')
const { getByRole, getAllByRole } = require('@testing-library/dom')

for (const version of ['plain', 'tailwind']) {
  const entry = version === 'plain' ? 'plain.html' : 'index.html'
  const source = readFileSync(new URL(entry, import.meta.url), 'utf8')
  const url = 'https://example.test/garage/' + entry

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
      ['/garage/plain.html', '/garage/index.html'],
    )
    assert.equal(getByRole(nav, 'link', { current: 'page' }).href, url)
    assert.equal(document.documentElement.hasAttribute('data-midnight'), true)
    assert.equal(document.querySelector('select').value, 'midnight')
    assert.equal(document.querySelector('select').closest('label').hidden, true)
  })

  test(version + ' exposes one appearance selector and restores URL choices', async () => {
    const { setupMode } = await import('./mode.mjs')
    for (const [query, expected] of [
      ['', 'midnight'],
      ['?palette=classic', 'classic'],
      ['?style=unknown&palette=invalid', 'midnight'],
      ['?palette=midnight', 'midnight'],
      ['?style=defaults', 'defaults'],
      ['?style=defaults&palette=midnight', 'defaults'],
    ]) {
      const { window } = new JSDOM(source, { url: url + query })
      setupMode(window)
      const doc = window.document
      const select = getByRole(doc, 'combobox', { name: 'Appearance' })
      assert.equal(doc.querySelector('input[type=checkbox]'), null)
      assert.deepEqual(
        getAllByRole(select, 'option').map((option) => option.textContent),
        ['Classic', 'Midnight', 'Framework defaults'],
      )
      assert.equal(select.value, expected)
      assert.equal(select.disabled, false)
      assert.equal(doc.documentElement.hasAttribute('data-midnight'), expected === 'midnight')
      assert.equal(doc.documentElement.hasAttribute('data-defaults'), expected === 'defaults')
      window.close()
    }
  })

  test(version + ' switches appearance without losing Overview or unrelated parameters', async () => {
    const { setupMode } = await import('./mode.mjs')
    const { window } = new JSDOM(source, { url: url + '?level=A#overview' })
    setupMode(window)
    const doc = window.document
    const select = getByRole(doc, 'combobox', { name: 'Appearance' })
    for (const [choice, query] of [
      ['classic', 'palette=classic'],
      ['defaults', 'style=defaults'],
      ['classic', 'palette=classic'],
      ['midnight', ''],
    ]) {
      select.value = choice
      select.dispatchEvent(new window.Event('change'))

      assert.equal(window.location.href, url + '?level=A' + (query ? '&' + query : '') + '#overview')
      assert.equal(doc.documentElement.hasAttribute('data-midnight'), choice === 'midnight')
      assert.equal(doc.documentElement.hasAttribute('data-defaults'), choice === 'defaults')
      assert.equal(
        Boolean(doc.querySelector('link[rel=stylesheet]').disabled),
        choice === 'defaults' && version === 'plain',
      )
      for (const link of doc.querySelectorAll('.comparison a')) {
        assert.equal(link.search, query ? '?' + query : '')
      }
    }
    window.close()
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
