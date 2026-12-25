import * as T from 'three'
import { g, refresh, panel, $ } from './lab.js'
import { flight, camera, canvas, updates } from './engine.js'
import { command } from './motion.js'
const direction = new T.Vector3(),
  slider = $('[aria-label=speed]')
function tune(delta = 0) {
  const low = g.range === 'Cruise'
  slider.min = low ? 0 : 1
  slider.max = low ? 1 : 10
  g.speed = command(g.range, +(g.speed + delta * (low ? 0.05 : 0.5)).toFixed(2), false)
  refresh()
}
function switchRange() {
  g.range = g.range === 'Cruise' ? 'Sprint' : 'Cruise'
  tune()
}
$('[aria-label=range]').addEventListener('change', () => tune())
window.addEventListener('keydown', (e) => {
  if (e.repeat || !panel.hidden) return
  if (e.code === 'KeyM') switchRange()
  if (e.code === 'Digit1' || e.code === 'Digit2') {
    g.range = e.code === 'Digit1' ? 'Cruise' : 'Sprint'
    tune()
  }
})
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    if (panel.hidden) tune(-Math.sign(e.deltaY))
  },
  { passive: false },
)
canvas.addEventListener('pointerdown', (e) => {
  if (e.button === 0 && panel.hidden) flight.boost = true
})
for (const event of ['pointerup', 'pointercancel', 'blur'])
  window.addEventListener(event, () => (flight.boost = false))
const pad = document.createElement('div')
pad.id = 'pad'
for (const [name, fn] of [
  ['−', () => tune(-1)],
  ['Mode', switchRange],
  ['+', () => tune(1)],
]) {
  const b = document.createElement('button')
  b.textContent = name
  b.onclick = fn
  pad.append(b)
}
$('#hud').append(pad)
let last
updates.unshift(() => {
  if (g.range !== last || g.speed !== command(g.range, g.speed, false)) {
    last = g.range
    tune()
  }
  camera.fov = g.reduced ? 70 : 70 + g.boostFov * Math.min(1, Math.sqrt(flight.mach / 10))
})
flight.advance = (dt) => {
  const speed = command(g.range, g.speed, flight.boost)
  camera.getWorldDirection(direction)
  const factor = flight.approach?.(direction) ?? 1
  flight.mach = T.MathUtils.damp(flight.mach, speed * factor, 4, dt)
  if (flight.mach < 0.001) flight.mach = 0
  flight.position.addScaledVector(direction, flight.mach * dt * 9)
}
