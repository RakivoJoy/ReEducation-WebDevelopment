import { random, delay } from './model.js'
import { pick } from './vehicles.js'
import { fit } from './bays.js'
export function arrive(g, f, emit) {
  const v = {
    ...pick(random(g), random(g)),
    vip: random(g) < 0.05,
    key: ++g.serial,
    expiry: g.time + 10000 + Math.floor(random(g) * 20001),
  }
  f.next = g.time + delay(g)
  emit('arrival', f, v)
  if (f.queue.length === 8) emit('lost', f, v)
  else f.queue.push(v)
}
export function admit(g, f, emit) {
  f.queue = f.queue.filter((v) => {
    if (v.expiry <= g.time) {
      emit('lost', f, v)
      return false
    }
    const bays = fit(f, v.size, v.vip)
    if (!bays) return true
    v.bays = bays
    v.exit = g.time + 15000 + Math.floor(random(g) * 45001)
    f.parked.push(v)
    emit('park', f, v)
    return false
  })
}
