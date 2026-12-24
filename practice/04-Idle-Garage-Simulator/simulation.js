import { earn, depart } from './income.js'
import { admit, arrive } from './traffic.js'
import { record, reward } from './stats.js'
/** Report optional elapsed intervals before each event for exact occupancy integration. */
export function advance(g, ms, notify = () => {}, interval) {
  function emit(k, f, v) {
    record(g, k, v)
    notify(k, f, v)
  }
  const end = g.time + ms
  if (ms < 0 || !Number.isSafeInteger(end))
    throw RangeError('Expected nonnegative whole milliseconds')
  while (g.time < end) {
    let next = end
    for (const f of g.floors) {
      next = Math.min(next, f.next)
      for (const v of f.parked) next = Math.min(next, v.exit)
      for (const v of f.queue) next = Math.min(next, v.expiry)
    }
    interval?.(next - g.time)
    earn(g, next - g.time)
    g.time = next
    reward(g, notify)
    for (const f of g.floors) {
      depart(g, f, emit)
      admit(g, f, emit)
      if (f.next <= next) {
        arrive(g, f, emit)
        admit(g, f, emit)
      }
    }
  }
}
