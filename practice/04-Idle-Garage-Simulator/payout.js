export function payout(g, pop) {
  let time = g.time,
    amount = g.total,
    vip = false
  return () => {
    vip ||= g.floors.some((f) => f.parked.some((v) => v.vip))
    if (g.time - time < 3000) return
    if (g.total > amount) pop((vip ? '💰 ✨' : '🪙') + ' +' + (g.total - amount) / 1000)
    time = g.time
    amount = g.total
    vip = false
  }
}
