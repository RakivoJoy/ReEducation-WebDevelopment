import * as T from 'three'
import { canvas, camera, updates, flight } from './engine.js'
import { g, panel } from './lab.js'
import { visible } from './population.js'
import { steer } from './motion.js'
const aim = new T.Vector3(0, 0, -1),
  keys = new Set()
flight.aim = aim
let lock
function point(e) {
  if (flight.route || !panel.hidden || flight.paused || g.freeze || g.gallery !== 'Flight') return
  const ray = new T.Raycaster()
  ray.setFromCamera(
    new T.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2),
    camera,
  )
  aim.copy(ray.ray.direction)
  lock = visible
    .filter((o) => o.fade > 0.5 && ray.ray.distanceToPoint(o.position) < o.radius)
    .sort((a, b) => a.distance - b.distance)[0]?.id
}
canvas.addEventListener('pointermove', point)
canvas.addEventListener('pointerdown', point)
window.addEventListener('keydown', (e) => {
  if (panel.hidden) keys.add(e.code)
})
window.addEventListener('keyup', (e) => keys.delete(e.code))
window.addEventListener('blur', () => keys.clear())
updates.unshift((dt) => {
  if (flight.restored) {
    lock = null
    camera.getWorldDirection(aim)
    flight.restored = false
  }
  if (!panel.hidden || !dt || g.gallery !== 'Flight') {
    keys.clear()
    return
  }
  if (flight.route) {
    keys.clear()
    lock = null
    flight.pilot(dt)
    steer(camera.quaternion, aim, dt, g.turnRate)
    return
  }
  const x = Number(keys.has('KeyD')) - Number(keys.has('KeyA')),
    y = Number(keys.has('KeyW')) - Number(keys.has('KeyS'))
  const roll = Number(keys.has('KeyQ')) - Number(keys.has('KeyE'))
  if (roll) camera.rotateZ(roll * dt * (g.reduced ? 0.6 : 1.4))
  if (x || y) {
    lock = null
    aim
      .set(x * 0.26, y * 0.26, -1)
      .normalize()
      .applyQuaternion(camera.quaternion)
  }
  if (flight.release) {
    lock = null
    flight.release = false
  }
  const target = visible.find((o) => o.id === lock)
  if (target) aim.copy(target.position).normalize()
  flight.target = target?.type
  const local = aim.clone().applyQuaternion(camera.quaternion.clone().invert())
  flight.bank = g.reduced
    ? 0
    : T.MathUtils.damp(flight.bank || 0, T.MathUtils.clamp(-local.x * 1.1, -0.43, 0.43), 5, dt)
  flight.pitchLag = g.reduced ? 0 : local.y * 0.36
  steer(camera.quaternion, aim, dt, g.turnRate)
  flight.advance?.(dt)
})
