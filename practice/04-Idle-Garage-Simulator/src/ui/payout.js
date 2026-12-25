import { coins } from './metrics.js'
/** Group three seconds of income in one formatted effect. */
export function payout(g, pop) {
  let time = g.time,
    amount = g.total,
    vip = false
  return () => {
    vip ||= g.floors.some((f) => f.parked.some((v) => v.vip))
    if (g.time - time < 3000) return
    if (g.total > amount) pop((vip ? '💰 ✨' : '🪙') + ' +' + coins(g.total - amount))
    time = g.time
    amount = g.total
    vip = false
  }
}
