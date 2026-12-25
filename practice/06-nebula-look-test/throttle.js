import * as T from 'three'
import { g, refresh } from './lab.js'
import { flight, camera, canvas } from './engine.js'
const direction = new T.Vector3()
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    g.speed = T.MathUtils.clamp(+(g.speed - Math.sign(e.deltaY) * 0.05).toFixed(2), 0, 2)
    refresh()
  },
  { passive: false },
)
canvas.addEventListener('pointerdown', (e) => {
  if (e.button === 0) flight.boost = true
})
for (const event of ['pointerup', 'pointercancel', 'blur'])
  window.addEventListener(event, () => (flight.boost = false))
flight.advance = (dt) => {
  const speed = flight.boost ? 4 : g.speed
  camera.getWorldDirection(direction)
  const factor = flight.approach?.(direction) ?? 1
  flight.mach = T.MathUtils.damp(flight.mach, speed * factor, 4, dt)
  if (flight.mach < 0.001) flight.mach = 0
  flight.position.addScaledVector(direction, flight.mach * dt * 9)
}
