import { test, expect } from 'vitest'
import { autosave } from './save.js'
import { create } from '../game/model.js'
test('save deadline and hide', () => {
  const g = create(42, () => 0),
    writes = []
  const save = autosave(g, { setItem: (k, v) => writes.push(v) }, () => {})
  save(14999)
  save(15000)
  save(15001, true)
  expect(writes).toHaveLength(2)
})
