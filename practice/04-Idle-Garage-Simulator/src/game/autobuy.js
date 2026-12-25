import { economy } from './config.js'
import { costs } from './upgrades.js'
import { price, buy } from './shop.js'

const upgrades = ['signs', 'cover', ...Object.keys(costs)]

/** Rotate through affordable floors and prefer upgrades with immediate use. */
function choose(g) {
  const { reserve, cursor } = g.auto
  const expansion = price(g, 'floor')
  if (g.coins >= expansion) return ['floor']
  const budget = g.coins - reserve

  for (let offset = 0; offset < g.floors.length; offset++) {
    const i = (cursor + offset) % g.floors.length
    const f = g.floors[i]
    const occupied = f.parked.find((v) => !v.bays.some((b) => f.vip.includes(b)))
    const bay =
      occupied?.bays[0] ??
      Array.from({ length: f.capacity }, (_, b) => b).find((b) => !f.vip.includes(b))
    const space = price(g, 'space', i)
    const vip = bay === undefined ? Infinity : price(g, 'vip', i, bay)
    if (f.queue.length && space <= budget) return ['space', i]
    if (occupied && vip <= budget) return ['vip', i, bay]

    let cheapest = Math.min(space, vip)
    let action = vip < space ? ['vip', i, bay] : ['space', i]
    for (const type of upgrades) {
      const quote = price(g, type, i)
      if (quote < cheapest) {
        cheapest = quote
        action = [type, i]
      }
    }
    if (cheapest <= budget) return action
  }
}

/** Split before multiplying to keep large wallets within safe integer precision. */
function share(amount, percent, carry = 0) {
  const remainder = (amount % 100) * percent + carry
  return {
    whole: Math.floor(amount / 100) * percent + Math.floor(remainder / 100),
    fraction: remainder % 100,
  }
}

/** Count existing cash on live ticks without adding the same savings twice. */
export function automation(g, percent = economy.reservePercent) {
  const old = g.auto
  const bounded = (n, max) => (Number.isSafeInteger(n) && n >= 0 && n <= max ? n : 0)
  const a = (g.auto = {
    enabled: old?.enabled === true,
    reserve: bounded(old?.reserve, g.coins),
    fraction: bounded(old?.fraction, 99),
    cursor: bounded(old?.cursor, g.floors.length - 1),
  })
  let last = g.time
  return (earned) => {
    if (!a.enabled) {
      last = g.time
      return
    }
    const income = share(earned, percent, a.fraction)
    const wallet = share(g.coins, percent)
    const saved = a.reserve + income.whole
    a.reserve = Math.min(g.coins, Math.max(saved, wallet.whole))
    a.fraction = wallet.whole > saved ? wallet.fraction : income.fraction
    if (g.time - last < economy.decisionSeconds * 1000) return
    last = g.time
    const action = choose(g)
    if (!action || !buy(g, ...action)) return
    if (action[0] !== 'floor') a.cursor = (action[1] + 1) % g.floors.length
    return action[0]
  }
}
