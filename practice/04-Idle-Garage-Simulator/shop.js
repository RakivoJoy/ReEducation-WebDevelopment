import { floor } from './model.js'
export function price(g, type, i = 0, b = 0) {
  const f = g.floors[i]
  if (!f || !Number.isInteger(i)) return Infinity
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
  else g.floors[i].capacity++
  return true
}
