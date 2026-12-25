import { traffic } from '../src/game/config.js'
import { create } from '../src/game/model.js'
import { advance } from '../src/game/simulation.js'
import { price } from '../src/game/shop.js'
/** Integrate bay and queue time across one unchanged interval. */
export function sample(f, ms) {
  return [ms * f.parked.reduce((n, v) => n + v.size, 0), ms * f.capacity, f.queue.length ? ms : 0]
}
/** Replay one specialty without purchases after warm-up. */
export function measure(p, variant, capacity, seed, policy = 'adaptive', access = {}) {
  const g = create(seed, () => 0),
    f = g.floors[0]
  Object.assign(f, { specialty: p.name, variant, policy, ...access })
  if (capacity === 'expand') advance(g, 300000)
  f.capacity = Number(capacity) || 24
  advance(g, 300000)
  const start = g.total,
    startTime = g.time
  let busy = 0,
    total = 0,
    waiting = 0,
    overflow = 0,
    expired = 0,
    vip = 0,
    regular = 0,
    nextFloorSeconds = null
  const queueMs = Array(9).fill(0)
  advance(
    g,
    3600000,
    (kind, _, v) => {
      if (kind === 'arrival') {
        if (v.vip) vip++
        else regular++
      }
      if (kind === 'lost') {
        if (v.expiry <= g.time) expired++
        else overflow++
      }
    },
    (ms) => {
      const [b, t, w] = sample(f, ms)
      busy += b
      total += t
      waiting += w
      queueMs[f.queue.length] += ms
      if (nextFloorSeconds === null && g.total - start >= price(g, 'floor'))
        nextFloorSeconds = (g.time - startTime) / 1000
    },
  )
  return {
    name: p.name,
    variant,
    capacity,
    seed,
    policy,
    occupancy: busy / total,
    waiting: waiting / 3600000,
    queueMs,
    overflow,
    expired,
    vip,
    regular,
    income: (g.total - start) / 3600000,
    nextFloorSeconds,
  }
}
if (import.meta.main)
  for (const p of traffic.profiles)
    for (const v of [undefined, ...(p.variants ?? [])])
      for (const cap of [4, 12, 24, 'expand'])
        for (const seed of [42, 43, 44])
          for (const mode of ['fixed', 'linear', 'adaptive'])
            console.log(JSON.stringify(measure(p, v?.label, cap, seed, mode)))
