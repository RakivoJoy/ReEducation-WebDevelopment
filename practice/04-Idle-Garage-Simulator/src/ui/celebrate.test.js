// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { celebrate, preview } from './celebrate.js'
test('isolated preview and first rare', () => {
  const g = create(),
    before = structuredClone(g),
    log = []
  preview(document.body, { dispose() {}, pop: (s) => log.push(s) })
  document.querySelector('button').click()
  expect(log).toHaveLength(5)
  expect(g).toEqual(before)
  g.stats.rare = 1
  expect(celebrate(g, 'arrival', null, { tier: 2 })).toContain('🛸')
})
