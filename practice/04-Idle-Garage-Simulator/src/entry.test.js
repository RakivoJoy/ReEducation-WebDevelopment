import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('launcher links to a standalone garage page', () => {
  const path = '04-Idle-Garage-Simulator/'
  expect(readFileSync('practice/index.html', 'utf8')).toContain('href="./' + path + '"')
  expect(readFileSync('practice/' + path + 'index.html', 'utf8')).toContain('Idle Garage Simulator')
})
