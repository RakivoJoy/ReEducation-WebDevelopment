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
    assert.equal(document.querySelector('label').hidden, true)
    assert.equal(document.querySelector('select').closest('label').hidden, true)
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

  test(version + ' remembers the palette independently of defaults', async () => {
    const { setupMode } = await import('./mode.mjs')
    for (const query of ['', '?palette=invalid', '?palette=midnight']) {
      const { window } = new JSDOM(source, { url: url + query + '#overview' })
      setupMode(window)
      const doc = window.document
      const palette = getByRole(doc, 'combobox', { name: 'Palette' })
      const toggle = getByRole(doc, 'checkbox', { name: 'Framework defaults' })
      assert.equal(palette.value, query === '?palette=midnight' ? 'midnight' : 'classic')
      for (const choice of ['midnight', 'classic']) {
        palette.value = choice
        palette.dispatchEvent(new window.Event('change'))
        for (const defaults of [true, false]) {
          toggle.click()
          assert.equal(palette.disabled, defaults)
          assert.equal(palette.value, choice)
          assert.equal(
            doc.documentElement.hasAttribute('data-midnight'),
            !defaults && choice === 'midnight',
          )
          assert.equal(Boolean(doc.querySelector('#palette-note').textContent), defaults)
          assert.equal(window.location.hash, '#overview')
          for (const link of doc.querySelectorAll('.comparison a')) {
            const params = new URL(link.href).searchParams
            assert.equal(params.get('palette'), choice === 'midnight' ? choice : null)
            assert.equal(params.get('style'), defaults ? 'defaults' : null)
          }
        }
      }
      window.close()
    }
  })

  test(version + ' reload restores Midnight after defaults are cleared', async () => {
    const { setupMode } = await import('./mode.mjs')
    const { window } = new JSDOM(source, {
      url: url + '?style=defaults&palette=midnight#overview',
    })
    setupMode(window)
    const doc = window.document
    const palette = getByRole(doc, 'combobox', { name: 'Palette' })
    assert.equal(palette.value, 'midnight')
    assert.equal(palette.disabled, true)
    assert.equal(doc.documentElement.hasAttribute('data-midnight'), false)

    getByRole(doc, 'checkbox', { name: 'Framework defaults' }).click()
    assert.equal(window.location.href, url + '?palette=midnight#overview')
    assert.equal(doc.documentElement.hasAttribute('data-midnight'), true)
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
