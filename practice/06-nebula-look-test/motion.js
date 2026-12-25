import { Vector3, Quaternion } from 'three'
/** Apply the shortest rotation toward a fixed ray with a 60 degree per second limit. */
export function steer(q, direction, dt, rate) {
  const forward = new Vector3(0, 0, -1).applyQuaternion(q)
  const target = new Quaternion().setFromUnitVectors(forward, direction).multiply(q)
  q.rotateTowards(
    target,
    Math.min((dt * rate * Math.PI) / 3, q.angleTo(target) * (1 - Math.exp(-5 * dt))),
  )
}
