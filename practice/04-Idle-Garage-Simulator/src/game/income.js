import { fee } from './upgrades.js'
import { economy } from './config.js'
import { release } from './bays.js'
/** Apply each eligible bonus once per vehicle. */
export function rate(f, v) {
  return (
    (v.rate +
      Math.ceil(((f.index ?? 0) * v.rate) / 2) +
      (f.index ?? 0) * (v.tier ?? 0) +
      fee(f, v)) *
    (v.vip ? economy.vipVisitorMultiplier : 1) *
    (v.bays?.some((b) => f.vip.includes(b)) ? economy.vipBayMultiplier : 1)
  )
}
/** Count each parked vehicle once, even across several bays. */
export function floorIncome(f) {
  return f.parked.reduce((n, v) => n + rate(f, v), 0)
}
/** Sum the same rates shown in floor headings. */
export function income(g) {
  return g.floors.reduce((sum, f) => sum + floorIncome(f), 0)
}
// Integer millicoins keep fractional payouts independent of frame rate.
export function earn(g, ms) {
  const amount = ms * income(g)
  if (!Number.isSafeInteger(g.total + amount)) throw RangeError('Income limit reached')
  g.coins += amount
  g.total += amount
}
export function depart(g, f, emit) {
  for (const v of f.parked)
    if (v.exit <= g.time) {
      release(f, v)
      emit('exit', f, v)
    }
}
