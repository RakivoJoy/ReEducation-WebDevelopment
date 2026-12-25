import * as T from 'three'
import { updates, flight } from './engine.js'
import { g, state, areas } from './lab.js'
import { palette } from './sky.js'
export const environment = {
  weights: areas.map(() => 0),
  cloud: 0,
  offset: new T.Vector3(),
  name: areas[0],
}
export function phaseAt(p) {
  return T.MathUtils.euclideanModulo(
    (-p.z + 0.6 * p.x + 0.32 * p.y) / (g.areaSize * 4),
    areas.length,
  )
}
export function updateEnvironment() {
  const p = flight.position
  const span = g.cloudSpacing
  environment.offset.copy(p).add(new T.Vector3(-span * 0.04, -span * 0.055, -span * 0.5))
  for (const axis of ['x', 'y', 'z'])
    environment.offset[axis] =
      T.MathUtils.euclideanModulo(environment.offset[axis] + span / 2, span) - span / 2
  environment.cloud =
    1 - T.MathUtils.smoothstep(environment.offset.length(), 0, g.cloudRadius * 1.6)
  const phase = g.area === 'Travel' ? phaseAt(p) : areas.indexOf(g.area)
  const i = Math.floor(phase),
    t = T.MathUtils.smoothstep(phase - i, 1 - g.blend, 1)
  environment.weights.fill(0)
  environment.weights[i] = 1 - t
  environment.weights[(i + 1) % areas.length] = t
  environment.name = areas[(i + (t > 0.5 ? 1 : 0)) % areas.length]
  const a = state.areas[areas[i]],
    b = state.areas[areas[(i + 1) % areas.length]]
  for (const key of Object.keys(a))
    palette[key] =
      typeof a[key] === 'string'
        ? '#' + new T.Color(a[key]).lerp(new T.Color(b[key]), t).getHexString()
        : T.MathUtils.lerp(a[key], b[key], t)
}
updates.push(updateEnvironment)
