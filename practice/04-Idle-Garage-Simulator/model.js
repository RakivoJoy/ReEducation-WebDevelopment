import { settings, traffic } from './config.js'
export function random(g) {
  g.seed = (Math.imul(g.seed, 1664525) + 1013904223) >>> 0
  return g.seed / 4294967296
}
/** Draw a whole millisecond duration from an inclusive seconds range. */
export function delay(g, [min, max] = traffic.profiles[0].arrivalSeconds) {
  return min * 1000 + Math.floor(random(g) * ((max - min) * 1000 + 1))
}
/** Keep the starter profile unique and rotate the remaining specialties. */
export function profile(index) {
  const list = traffic.profiles
  return list[index <= 0 ? 0 : 1 + ((index - 1) % (list.length - 1))]
}
/** Schedule the first arrival for the next floor. */
export function floor(g) {
  return {
    capacity: 4,
    vip: [],
    parked: [],
    queue: [],
    next: g.time + delay(g, profile(g.floors.length).arrivalSeconds),
  }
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
