/** Each specialty rewards a different mix of visitors. */
export const paths = {
  Mixed: ['Smart meters', 'all vehicles', 2, () => true],
  Express: ['Fast checkout', 'single-bay vehicles', 5, (v) => v.size === 1],
  Premium: ['Concierge', 'VIP visitors', 5, (v) => v.vip],
  Freight: ['Loading crew', 'large vehicles', 5, (v) => v.size > 1],
  Commuter: ['Season passes', 'common vehicles', 5, (v) => v.tier === 0],
  Overnight: ['Night watch', 'all vehicles', 2, () => true],
  Festival: ['Event tickets', 'uncommon and rare vehicles', 5, (v) => v.tier > 0],
}
export const costs = { meters: 1200, service: 1800, special: 2400 }
/** Read old one-time Access flags as the first level. */
export const level = (f, key) => Number(f[key] ?? 0)
/** Add per-vehicle fees before applying VIP bonuses. */
export function fee(f, v) {
  const path = paths[f.specialty]
  return (
    level(f, 'meters') +
    (v.tier > 0 ? 4 * level(f, 'service') : 0) +
    (path?.[3](v) ? level(f, 'special') * path[2] : 0)
  )
}
