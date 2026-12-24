// @vitest-environment jsdom
import { expect, test, vi } from 'vitest'
import { create } from './model.js'
import { play } from './play.js'
import { store, load } from './save.js'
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
test('only live decisions spend, even across shutdown and reload', () => {
  vi.useFakeTimers()
  try {
    const g = create()
    g.coins = g.total = 200000
    g.auto = { enabled: true }
    store(localStorage, g)
    const stop = play(document.body, localStorage, () => ({}))
    vi.setSystemTime(Date.now() + 60000)
    stop()
    expect(load(localStorage).floors[0].capacity).toBe(4)
    const end = play(document.body, localStorage, () => ({}))
    vi.advanceTimersByTime(2000)
    expect(load(localStorage).floors[0].capacity).toBe(5)
    end()
  } finally {
    vi.useRealTimers()
    localStorage.clear()
  }
})
