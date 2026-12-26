import { action, g, refresh } from './lab.js'
import { flight, updates } from './engine.js'
let count = 0
for (const [name, scale, steps] of [
  ['Low', 0.55, 6],
  ['Medium', 0.8, 12],
  ['High', 1.5, 40],
  ['Ultra', 1.5, 48],
]) {
  action(name, () => {
    Object.assign(g, {
      renderScale: scale,
      steps,
      ultra: name === 'Ultra',
      fullClouds: name === 'High' || name === 'Ultra',
      autoScale: false,
    })
    flight.scale = flight.stepScale = 1
    refresh()
  })
}
updates.push(() => {
  if (g.ultra || !g.autoScale) {
    flight.scale = flight.stepScale = 1
    return
  }
  if (++count % 100) return
  if (flight.fps < 49) {
    if (flight.scale > 0.6) flight.scale = Math.max(0.6, flight.scale - 0.1)
    else flight.stepScale = 0.55
  } else if (flight.fps > 58) {
    if (flight.stepScale < 1) flight.stepScale = 1
    else flight.scale = Math.min(1, flight.scale + 0.05)
  }
})
