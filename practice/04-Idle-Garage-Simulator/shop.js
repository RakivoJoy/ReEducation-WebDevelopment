import { floor } from './model.js'
export function price(g, type, i = 0, b = 0) {
  const f = g.floors[i]
  if (!f || !Number.isInteger(i)) return Infinity
  if (type === 'vip' && Number.isInteger(b) && b >= 0 && b < f.capacity && !f.vip.includes(b))
    return Math.ceil(750 * 1.65 ** f.vip.length) * 1000
  let cost = Infinity
  if (type === 'floor') cost = 5000 * 3.5 ** (g.floors.length - 1)
  if (type === 'space' && f.capacity < 24) cost = 100 * 1.35 ** (f.capacity - 4)
  const amount = Math.ceil(cost) * 1000
  return Number.isSafeInteger(amount) ? amount : Infinity
}
export function buy(g, type, i = 0, b = 0) {
  const amount = price(g, type, i, b)
  if (!Number.isSafeInteger(g.coins) || g.coins < amount) return false
  g.coins -= amount
  if (type === 'floor') g.floors.push(floor(g))
  else if (type === 'vip') g.floors[i].vip.push(b)
  else g.floors[i].capacity++
  return true
}
