// @vitest-environment jsdom
import { expect, test } from 'vitest'
import { create } from './model.js'
import { play } from './play.js'
import { store } from './save.js'
test('start fresh or restore', () => {
  document.body.innerHTML = '<main></main>'
  for (const n of [0, 5000]) {
    const g = create()
    g.coins = g.total = n
    if (n) store(localStorage, g)
    const stop = play(
      document.querySelector('main'),
      localStorage,
      (game) => void expect(game.coins).toBe(n),
    )
    stop()
  }
})
