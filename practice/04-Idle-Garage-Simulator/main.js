import { layout } from './layout.js'
import { owner } from './owner.js'
import { play } from './play.js'
import { floors } from './floors.js'
import { paint } from './paint.js'
import { metrics } from './metrics.js'
import { controls } from './controls.js'
import { summary } from './summary.js'
import { motion } from './motion.js'
import { payout } from './payout.js'
import { celebrate, preview } from './celebrate.js'
const demo =
  import.meta.env.DEV && new URLSearchParams(location.search).get('preview') === 'effects'
const root = document.querySelector('main')
const template = root.innerHTML
function start() {
  root.innerHTML = template
  let storage
  try {
    storage = demo ? { getItem: () => null, setItem: () => {} } : window.localStorage
  } catch {
    storage = null
  }
  const stop = play(root, storage, (g, save, report) => {
    layout(root, g, save)
    summary(root, report)
    const fx = motion(root, g)
    const toggle = document.createElement('button')
    function update() {
      toggle.textContent = g.effects ? 'Effects on' : 'Effects off'
      toggle.setAttribute('aria-pressed', g.effects)
    }
    toggle.onclick = () => {
      g.effects = !g.effects
      fx.dispose()
      update()
      save()
    }
    update()
    root.querySelector('aside').append(toggle)
    if (demo) preview(root, fx)
    const party = (...args) => fx.pop(celebrate(g, ...args))
    const pay = payout(g, fx.pop)
    const shop = controls(root.querySelector('#shop'), g, save, party)
    const draw = floors(root.querySelector('#floors'), g, paint(g), save)
    return {
      event(...args) {
        fx.event(...args)
        party(...args)
      },
      dispose: fx.dispose,
      draw() {
        draw()
        metrics(root, g)
        shop()
        pay()
      },
    }
  })
  return () => {
    stop()
    root.textContent = 'Paused · Waiting for garage access'
  }
}
if (navigator.locks) owner(document, navigator.locks, start)
else root.textContent = 'Open on localhost or HTTPS with Web Locks support.'
