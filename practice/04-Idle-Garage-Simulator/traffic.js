import { traffic } from './config.js'
import { random, delay, profile } from './model.js'
import { pick, fleet } from './vehicles.js'
import { fit } from './bays.js'
const large = fleet.filter((v) => v.size >= 2)
/** Queue an arrival or report overflow. */
export function arrive(g, f, emit) {
  const config = profile(g.floors.indexOf(f), f)
  const freight = config.largePercent > 0 && random(g) * 100 < config.largePercent
  const v = {
    ...(freight ? large[Math.floor(random(g) * large.length)] : pick(random(g), random(g))),
    vip: random(g) < config.vipPercent / 100,
    key: ++g.serial,
    expiry: g.time + delay(g, traffic.patienceSeconds),
  }
  f.next = g.time + delay(g, config.arrivalSeconds)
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
    v.exit = g.time + delay(g, profile(g.floors.indexOf(f), f).staySeconds)
    f.parked.push(v)
    emit('park', f, v)
    return false
  })
}
