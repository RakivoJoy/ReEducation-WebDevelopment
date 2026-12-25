/** Retain small local offsets even at remote sector addresses. */
export function relative(cell, offset, span, observer) {
  return cell * span - observer + offset * span
}
/** Hash integer coordinates independently of visitation order. */
export function sector(seed, x, y, z) {
  let n = seed ^ Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)
  function next() {
    n = (n + 0x6d2b79f5) | 0
    let t = Math.imul(n ^ (n >>> 15), 1 | n)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    offset: [next(), next(), next()],
    kind: next(),
    size: 0.65 + next() * 0.85,
    weight: next(),
  }
}
