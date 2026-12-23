import { owner } from './owner.js'
import { play } from './play.js'
import { floors } from './floors.js'
import { paint } from './paint.js'
import { metrics } from './metrics.js'
import { controls } from './controls.js'
import { summary } from './summary.js'
import { motion } from './motion.js'
const root = document.querySelector('main')
const template = root.innerHTML
function start() {
  root.innerHTML = template
  let storage
  try {
    storage = window.localStorage
  } catch {
    storage = null
  }
  const stop = play(root, storage, (g, save, report) => {
    summary(root, report)
    const fx = motion(root, g)
    const shop = controls(root.querySelector('#shop'), g, save)
    const draw = floors(root.querySelector('#floors'), g, paint(g))
    return {
      event: fx.event,
      dispose: fx.dispose,
      draw() {
        draw()
        metrics(root, g)
        shop()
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
