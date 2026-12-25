import { traffic, economy } from './config.js'
import { random, delay, profile } from './model.js'
import { pick, fleet } from './vehicles.js'
import { fit } from './bays.js'
const large = fleet.filter((v) => v.size >= 2)
/** Adjust once per arrival, using expected turnover and bounded queue feedback. */
function interval(g, f, p) {
  const raw =
    delay(g, p.arrivalSeconds) *
    (f.signs && f.queue.length < p.queueBand[0]
      ? (economy.quietGapPercent / 100) ** Number(f.signs)
      : 1)
  if (f.policy === 'fixed') return raw
  if (f.policy === 'linear') return Math.max(1, Math.round((raw * 4) / f.capacity))
  const [low, high] = p.queueBand
  const q = f.queue.length
  const stay = (p.staySeconds[0] + p.staySeconds[1]) / 2
  const gap = (p.arrivalSeconds[0] + p.arrivalSeconds[1]) / 2
  const used = f.parked.reduce((n, v) => n + v.size, 0) / f.capacity
  const pressure = q >= high ? 1.65 : q < low || used < 0.9 ? 0.48 : 0.93
  const turnover = stay / f.capacity
  return Math.max(
    100,
    Math.round((raw / gap) * Math.min(q >= high ? 10 : 5, turnover * pressure * (0.9 + gap / 50))),
  )
}
/** Queue an arrival or report overflow. */
export function arrive(g, f, emit) {
  const config = profile(g.floors.indexOf(f), f)
  const freight = config.largePercent > 0 && random(g) * 100 < config.largePercent
  const v = {
    ...(freight ? large[Math.floor(random(g) * large.length)] : pick(random(g), random(g))),
    vip: random(g) < config.vipPercent / 100,
    key: ++g.serial,
    expiry:
      g.time +
      delay(g, traffic.patienceSeconds) +
      (f.cover ? economy.extraPatienceSeconds * 1000 * Number(f.cover) : 0),
  }
  f.next = g.time + interval(g, f, config)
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
