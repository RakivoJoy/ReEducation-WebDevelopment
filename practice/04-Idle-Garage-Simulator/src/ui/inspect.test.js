// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from '../game/model.js'
import { inspect } from './inspect.js'
test('inspect after departure', () => {
  const f = create().floors[0],
    button = document.createElement('button')
  document.body.innerHTML = '<p class="inspection"></p>'
  f.parked = [{ name: 'Bus', size: 2, bays: [0, 2], rate: 2 }]
  const draw = () => inspect(document.body, f, [button], 0)
  draw()
  button.click()
  expect(document.body.textContent).toContain('Bus')
  f.parked = []
  draw()
  expect(document.body.textContent).toContain('Free')
})
