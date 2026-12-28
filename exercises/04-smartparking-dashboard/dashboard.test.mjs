import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(new URL('../../practice/package.json', import.meta.url))
const { JSDOM } = require('jsdom')
const { getByRole, getAllByRole } = require('@testing-library/dom')

for (const version of ['plain', 'tailwind']) {
  test(version + ' dashboard', () => {
    const html = readFileSync(new URL(version + '.html', import.meta.url), 'utf8')
    const { document } = new JSDOM(html).window
    const nav = getByRole(document, 'navigation', { name: 'Primary' })
    const main = getByRole(document, 'main', { name: 'Garage level A — Status' })
    const heading = getByRole(main, 'heading', { level: 1 })
    assert.equal(getByRole(nav, 'link', { name: 'Overview' }).hash, '#' + heading.id)
    assert.deepEqual(
      [...document.querySelectorAll('link[rel=stylesheet]')].map((link) => link.href),
      [version === 'plain' ? 'plain.css' : 'generated/tailwind.css'],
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
