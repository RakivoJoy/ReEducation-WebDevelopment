import { advance } from './simulation.js'
import { reward } from './stats.js'
export function resume(g, now) {
  const elapsed = Math.max(0, now - g.saved)
  const credited = Math.min(elapsed, 86400000)
  const before = g.total,
    serial = g.serial,
    rare = g.stats.rare
  advance(g, Math.min(credited, 10000))
  const sample = g.total - before
  const projection = Math.round((sample * Math.max(0, credited - 10000)) / 10000)
  if (!Number.isSafeInteger(g.total + projection)) throw Error('Income limit reached')
  g.total += projection
  g.coins += projection
  reward(g, () => {})
  g.saved = Math.max(g.saved, now)
  return {
    elapsed,
    credited,
    sample,
    projection,
    amount: sample + projection,
    arrivals: g.serial - serial,
    rare: g.stats.rare - rare,
  }
}
