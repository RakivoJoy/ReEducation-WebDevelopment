import * as T from 'three'
import { layers, updates, flight, camera } from './engine.js'
import { palette } from './sky.js'
import { g } from './lab.js'
const points = new T.Float32BufferAttribute(new Float32Array(1800), 3)
const geo = new T.BufferGeometry()
geo.setAttribute('position', points)
const dust = new T.LineSegments(
  geo,
  new T.LineBasicMaterial({ color: 0x79cbda, transparent: true, opacity: 0.18, depthWrite: false }),
)
dust.frustumCulled = false
layers.near.add(dust)
const forward = new T.Vector3()
updates.push(() => {
  dust.visible = !g.reduced && g.gallery === 'Flight' && flight.mach > 0.04 && g.dustSpeed > 0
  if (!dust.visible) return
  camera.getWorldDirection(forward).multiplyScalar(Math.min(1.7, flight.mach * 0.45) * g.dustSpeed)
  const { x, y, z } = flight.position
  const wrap = (n) => T.MathUtils.euclideanModulo(n, 24) - 12
  for (let i = 0; i < 300; i++) {
    const a = wrap(Math.sin(i * 84) * 876 - x),
      b = wrap(Math.sin(i * 13) * 345 - y),
      c = wrap(Math.sin(i * 31) * 921 - z)
    points.setXYZ(i * 2, a, b, c)
    points.setXYZ(i * 2 + 1, a + forward.x, b + forward.y, c + forward.z)
  }
  points.needsUpdate = true
  dust.material.opacity = 0.17 * palette.dust
})
