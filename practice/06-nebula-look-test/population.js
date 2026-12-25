import * as T from 'three'
import { layers, updates, flight, camera } from './engine.js'
import { g, types } from './lab.js'
import { stream } from './world.js'
export const factories = {},
  visible = []
const view = new T.Vector3(),
  v = new T.Vector3()
updates.push(() => {
  visible.length = 0
  camera.getWorldDirection(view)
})
for (const near of [true, false]) {
  const layer = near ? 'near' : 'middle',
    scan = stream(),
    pool = new Map()
  const names = near ? types.slice(0, 5) : types.slice(5)
  updates.push(() => {
    for (const entry of pool.values()) entry.used = 0
    const prefix = near ? 'near' : 'mid'
    const span = g[prefix + 'Spread']
    const factor = near ? 1 : g.midMotion
    const eye = flight.position.clone().multiplyScalar(factor)
    function place(type, p, size, fade, id, phase = 0) {
      if (!factories[type]) return
      const gallery = g.gallery !== 'Flight'
      if (!gallery && !g['show' + type]) return
      v.fromArray(p)
      const distance = v.length()
      const radius =
        (gallery ? 1 : size * g[prefix + 'Size'] * (near ? 2 : 2.6)) *
        g[type.toLowerCase() + 'Size']
      if (!radius || distance < 0.01) return
      const facing = v.dot(view) / distance
      const record = { fade, type, id, distance, radius, position: v.clone(), factor, facing }
      visible.push(record)
      if (
        facing <
        Math.cos(Math.atan(Math.hypot(camera.aspect, 1) * Math.tan((camera.fov * Math.PI) / 360))) -
          (2 * radius) / distance
      )
        return
      if (!pool.has(type)) pool.set(type, { used: 0, items: [] })
      const entry = pool.get(type),
        index = entry.used++
      if (!entry.items[index]) {
        const mesh = factories[type]()
        entry.items.push(mesh)
        layers[layer].add(mesh)
      }
      const obj = entry.items[index]
      obj.visible = true
      obj.position.copy(v)
      obj.scale.setScalar(radius * fade)
      obj.userData.tick?.(phase, record)
    }
    if (g.gallery !== 'Flight') {
      if (names.includes(g.gallery))
        place(g.gallery, view.clone().multiplyScalar(5).toArray(), 1, 1, 'gallery')
    } else if (g[layer]) {
      if (!near && g.midCount >= 2) {
        for (const [type, x, y, z, size] of [
          ['Planet', 25, 11, -52, 1.55],
          ['Spiral', -34, -9, -64, 1.2],
        ]) {
          const p = new T.Vector3(x, y, z).sub(eye)
          const fade = T.MathUtils.clamp((130 - p.length()) / 25, 0, 1)
          if (fade) place(type, p.toArray(), size, fade, 'home' + type)
        }
      }
      scan(
        g.seed + (near ? 0 : 97),
        eye.toArray(),
        span,
        g[prefix + 'Count'] / (near ? 24 : 16),
        (s, p, fade, id) => {
          const kind = near
            ? Math.floor(s.kind * 5)
            : s.kind < 0.04
              ? 4
              : Math.floor((s.kind - 0.04) * 4.16)
          place(names[kind], p, s.size, fade, layer + id, s.kind * 100)
        },
      )
    }
    for (const { items, used } of pool.values())
      for (let i = used; i < items.length; i++) items[i].visible = false
  })
}
