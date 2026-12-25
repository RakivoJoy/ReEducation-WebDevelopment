import { Vector3, Quaternion } from 'three'
/** One SL is 0.01% of light speed. Scene distances remain artistic. Avoidance can reduce the actual speed below the command. */
export function command(range, speed, boost) {
  const cruise = range === 'Cruise'
  const max = cruise ? 10 : 99
  return boost ? max : Math.max(cruise ? 0 : 10, Math.min(max, Math.round(speed)))
}
/** Apply the shortest rotation toward a fixed ray with a 60 degree per second limit. */
export function steer(q, direction, dt, rate) {
  const forward = new Vector3(0, 0, -1).applyQuaternion(q)
  const target = new Quaternion().setFromUnitVectors(forward, direction).multiply(q)
  q.rotateTowards(
    target,
    Math.min((dt * rate * Math.PI) / 3, q.angleTo(target) * (1 - Math.exp(-5 * dt))),
  )
}
