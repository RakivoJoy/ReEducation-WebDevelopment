import { costs, level } from './upgrades.js'
import { economy } from './config.js'
import { floor } from './model.js'
/** Quote a purchase in millicoins. */
export function price(g, type, i = 0, b = 0) {
  const f = g.floors[i]
  if (!f || !Number.isInteger(i)) return Infinity
  let cost = Infinity
  const access = type === 'signs' || type === 'cover'
  if (access || Object.hasOwn(costs, type)) {
    const current = level(f, type)
    if (current >= 3) return Infinity
    return (access ? economy[type + 'Coins'] : costs[type]) * (i + 1) * 4 ** current * 1000
  }
  if (type === 'vip' && Number.isInteger(b) && b >= 0 && b < f.capacity && !f.vip.includes(b))
    cost = economy.vipCoins * economy.vipGrowth ** f.vip.length
  if (type === 'space' && f.capacity < 24)
    cost = economy.spaceCoins * economy.spaceGrowth ** (f.capacity - 4)
  if (type === 'floor') {
    const n = g.floors.length
    if (n >= 100) return Infinity
    // Estimate a four-bay garage. Upgrades can shorten the wait.
    const perSecond = (45 * n * (100 + (n - 1) * 28)) / 1000
    const hours = n === 99 ? 48 : Math.min(24, n - 2)
    cost =
      n <= 3
        ? economy.floorCoins * economy.floorGrowth ** (n - 1)
        : Math.round(perSecond * hours * 3600)
  } else {
    cost *=
      economy.firstThreeGrowth ** Math.min(i, 2) *
      economy.middleGrowth ** Math.min(Math.max(i - 2, 0), 3) *
      economy.upperGrowth ** Math.min(1, Math.max(0, i - 5)) *
      (1 + Math.max(0, i - 6))
    // Remove binary noise before choosing the band and rounding up.
    cost = Number(cost.toPrecision(15))
    const { step } = economy.rounding.findLast((r) => cost >= r.fromCoins)
    cost = Math.ceil(cost / step) * step
  }
  const amount = Math.ceil(cost) * 1000
  return Number.isSafeInteger(amount) ? amount : Infinity
}
/** Charge a legal purchase and reconcile any reserved coins. */
export function buy(g, type, i = 0, b = 0) {
  const amount = price(g, type, i, b)
  if (!Number.isSafeInteger(g.coins) || g.coins < amount) return false
  g.coins -= amount
  if (g.auto) {
    if (type === 'floor') {
      g.auto.reserve = 0
      g.auto.fraction = 0
    } else g.auto.reserve = Math.min(g.auto.reserve, g.coins)
  }
  if (type === 'floor') g.floors.push(floor(g))
  else if (type === 'vip') g.floors[i].vip.push(b)
  else if (type === 'space') g.floors[i].capacity++
  else g.floors[i][type] = level(g.floors[i], type) + 1
  return true
}
