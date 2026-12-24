import { traffic } from './config.js'
import { random, delay } from './model.js'
import { pick } from './vehicles.js'
import { fit } from './bays.js'
/** Queue an arrival or report overflow. */
export function arrive(g, f, emit) {
  const v = {
    ...pick(random(g), random(g)),
    vip: random(g) < traffic.profiles[0].vipPercent / 100,
    key: ++g.serial,
    expiry: g.time + delay(g, traffic.patienceSeconds),
  }
  f.next = g.time + delay(g)
  emit('arrival', f, v)
  if (f.queue.length === 8) emit('lost', f, v)
  else f.queue.push(v)
}
/** Park waiting vehicles that fit before their patience expires. */
export function admit(g, f, emit) {
  f.queue = f.queue.filter((v) => {
    if (v.expiry <= g.time) {
      emit('lost', f, v)
      return false
    }
    const bays = fit(f, v.size, v.vip)
    if (!bays) return true
    v.bays = bays
    v.exit = g.time + delay(g, traffic.profiles[0].staySeconds)
    f.parked.push(v)
    emit('park', f, v)
    return false
  })
}
