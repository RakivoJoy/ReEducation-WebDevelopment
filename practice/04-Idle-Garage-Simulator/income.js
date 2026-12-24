import { economy } from './config.js'
import { release } from './bays.js'
/** Apply each eligible bonus once per vehicle. */
export function rate(f, v) {
  return (
    v.rate *
    (v.vip ? economy.vipVisitorMultiplier : 1) *
    (v.bays?.some((b) => f.vip.includes(b)) ? economy.vipBayMultiplier : 1)
  )
}
export function income(g) {
  return g.floors.reduce((sum, f) => f.parked.reduce((n, v) => n + rate(f, v), sum), 0)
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
