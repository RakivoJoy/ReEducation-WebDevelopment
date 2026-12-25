import { settings, traffic } from './config.js'
export function random(g) {
  g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0
  return g.seed / 4294967296
}
/** Draw a whole millisecond duration from an inclusive seconds range. */
export function delay(g, [min, max] = traffic.profiles[0].arrivalSeconds) {
  return min * 1000 + Math.floor(random(g) * ((max - min) * 1000 + 1))
}
/** Resolve saved choices. Older garages rotated only the three original specialties. */
export function profile(index, f) {
  const list = traffic.profiles
  const legacy = ['Express', 'Premium', 'Freight']
  const name = f?.specialty ?? (f && index > 0 ? legacy[(index - 1) % 3] : undefined)
  const base =
    list.find((p) => p.name === name) ??
    list[index <= 0 ? 0 : 1 + ((index - 1) % (list.length - 1))]
  const variant = base.variants?.find((v) => v.label === f?.variant)
  if (!variant) return base
  return {
    ...base,
    name: base.name + ' · ' + variant.label,
    arrivalSeconds: variant.arrivalSeconds,
    vipPercent: variant.vipPercent,
  }
}
/** Roll once at purchase so reloading and changing display order preserve traffic. */
export function floor(g) {
  const index = g.floors.length
  const base = profile(index)
  const f = { index, specialty: base.name, capacity: 4, vip: [], parked: [], queue: [] }
  if (base.variants) f.variant = base.variants[Math.floor(random(g) * base.variants.length)].label
  f.next = g.time + delay(g, profile(index, f).arrivalSeconds)
  return f
}
/** Start a garage with the configured defaults. */
export function create(seed = 42, clock = Date.now) {
  const g = {
    seed,
    time: 0,
    saved: clock(),
    coins: 0,
    total: 0,
    effects: settings.effects,
    level: 0,
    stats: { admitted: 0, lost: 0, vip: 0, rare: 0, uncommon: 0 },
    serial: 0,
    floors: [],
  }
  g.floors.push(floor(g))
  return g
}
