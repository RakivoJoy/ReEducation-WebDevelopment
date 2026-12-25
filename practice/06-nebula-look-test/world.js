/** Retain small local offsets even at remote sector addresses. */
export function relative(cell, offset, span, observer) {
  return cell * span - observer + offset * span
}
/** Keep only the immediate neighborhood. Pool geometry separately. */
export function stream() {
  const cache = new Map()
  return (seed, eye, span, count, visit) => {
    const base = eye.map((n) => Math.floor(n / span))
    const active = new Set()
    for (let x = base[0] - 3; x <= base[0] + 3; x++)
      for (let y = base[1] - 3; y <= base[1] + 3; y++)
        for (let z = base[2] - 3; z <= base[2] + 3; z++) {
          const key = seed + ':' + x + ',' + y + ',' + z
          active.add(key)
          if (!cache.has(key)) cache.set(key, sector(seed, x, y, z))
          const s = cache.get(key)
          if (s.weight >= count) continue
          const p = [x, y, z].map((c, i) => relative(c, s.offset[i], span, eye[i]))
          const d = Math.hypot(...p) / span
          if (d < 3) visit(s, p, Math.min(1, (3 - d) * 1.6), key)
        }
    for (const key of cache.keys()) if (!active.has(key)) cache.delete(key)
    return cache.size
  }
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
