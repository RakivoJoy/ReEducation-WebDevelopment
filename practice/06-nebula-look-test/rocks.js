import * as T from 'three'
import { layers, updates, flight } from './engine.js'
import { visible } from './population.js'
import { g } from './lab.js'
import { stone, border } from './near.js'
const rocks = new T.InstancedMesh(
  stone,
  new T.MeshStandardMaterial({ color: 0x9b8cb5, flatShading: true }),
  512,
)
const edges = new T.InstancedMesh(stone, border, 512)
const light = new T.DirectionalLight(0xffe6ce, 3)
light.position.set(-1, 1, 0.3)
layers.near.add(rocks, edges, light, new T.AmbientLight(0x909bcf, 0.6))
rocks.frustumCulled = edges.frustumCulled = false
const dummy = new T.Object3D()
updates.push(() => {
  let i = 0
  if (g.gallery === 'Flight')
    for (const s of visible) {
      if (s.type !== 'Rock' || s.facing < 0) continue
      for (let k = 1; k < 7 && i < 512; k++) {
        const angle = k * 2.4 + s.radius * 7
        dummy.position
          .set(Math.sin(angle) * 2, Math.cos(angle) * 1.6, Math.sin(k * 7))
          .multiplyScalar(s.radius * s.fade)
          .add(s.position)
        dummy.scale.setScalar(s.radius * s.fade * (0.13 + 0.14 * Math.abs(Math.sin(k * 8))))
        dummy.rotation.set(angle, angle + flight.time * g.nearSpin, angle * 2)
        dummy.updateMatrix()
        rocks.setMatrixAt(i, dummy.matrix)
        dummy.scale.multiplyScalar(1 + 0.1 * g.contrast)
        dummy.updateMatrix()
        edges.setMatrixAt(i++, dummy.matrix)
      }
    }
  rocks.count = edges.count = i
  edges.visible = ['Ink', 'Halo', 'Adaptive'].includes(g.outline)
  rocks.instanceMatrix.needsUpdate = edges.instanceMatrix.needsUpdate = true
})
