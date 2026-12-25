import * as T from 'three'
import { flight } from './engine.js'
import { visible } from './population.js'
const normal = new T.Vector3(),
  side = new T.Vector3()
flight.approach = (direction) => {
  let factor = 1
  for (const o of visible) {
    if (!['Planet', 'Rock', 'Crystal', 'Hole'].includes(o.type) || o.fade < 0.6) continue
    normal.copy(o.position).normalize()
    const toward = normal.dot(direction)
    if (toward <= 0) continue
    const gap = o.distance - o.radius
    const extent = Math.max(o.radius * 1.6, 4)
    if (gap > extent) continue
    const proximity = 1 - T.MathUtils.smoothstep(gap, 0, extent)
    factor = Math.min(factor, 1 - 0.87 * proximity)
    side.copy(direction).addScaledVector(normal, -toward)
    if (side.lengthSq() < 0.001) {
      side.set(0, 1, 0)
      if (Math.abs(normal.y) > 0.9) side.set(1, 0, 0)
      side.cross(normal)
    }
    side.normalize().addScaledVector(normal, -0.18).normalize()
    direction.lerp(side, T.MathUtils.smoothstep(proximity, 0.18, 0.88)).normalize()
    if (proximity > 0.86) flight.release = true
  }
  return factor
}
