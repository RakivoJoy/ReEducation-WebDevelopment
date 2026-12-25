import { create, floor } from '../src/game/model.js'
import { advance } from '../src/game/simulation.js'
/** Time a fixed simulation workload, optionally with expanded floors. */
export function stress(ms, count = 1, capacity = 4) {
  const g = create(42, () => 0)
  while (g.floors.length < count) g.floors.push(floor(g))
  for (const f of g.floors) f.capacity = capacity
  let events = 0
  const heap = process.memoryUsage().heapUsed,
    start = performance.now()
  function check() {
    for (const f of g.floors) {
      const bays = f.parked.flatMap((v) => v.bays)
      if (
        f.queue.length > 8 ||
        new Set(bays).size !== bays.length ||
        bays.some((b) => b >= f.capacity)
      )
        throw Error('Invalid occupancy')
    }
    if (
      g.total !== g.coins ||
      g.coins < 0 ||
      !Number.isSafeInteger(g.total) ||
      g.serial !==
        g.stats.admitted + g.stats.lost + g.floors.reduce((n, f) => n + f.queue.length, 0)
    )
      throw Error('Invalid totals')
  }
  while (g.time < ms) {
    advance(g, Math.min(ms - g.time, 3600000), () => events++)
    check()
  }
  return {
    ms,
    count,
    events,
    runtime: performance.now() - start,
    heapDelta: process.memoryUsage().heapUsed - heap,
  }
}
if (process.argv.includes('--stress')) {
  for (const days of [1, 7, 30]) console.log(JSON.stringify(stress(days * 86400000)))
  console.log(JSON.stringify(stress(60000, 100)))
}
