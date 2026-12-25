import { profile } from '../game/model.js'
import { fleet } from '../game/vehicles.js'
export const key = 'idle-garage-v1'
export const due = (g, now) => now - g.saved >= 15000
const natural = (n) => Number.isSafeInteger(n) && n >= 0
function valid(g) {
  if (
    ![
      g.time,
      g.saved,
      g.seed,
      g.total,
      g.coins,
      g.level,
      g.serial,
      ...['admitted', 'lost', 'vip', 'rare', 'uncommon'].map((k) => g.stats[k]),
    ].every(natural) ||
    g.coins > g.total ||
    !g.floors.length ||
    typeof g.effects !== 'boolean'
  )
    return false
  return g.floors.every((f) => {
    const bay = (b) => natural(b) && b < f.capacity
    const used = f.parked.flatMap((v) => v.bays)
    const vehicle = (v) =>
      natural(v.key) &&
      typeof v.vip === 'boolean' &&
      fleet.some((x) => Object.keys(x).every((k) => x[k] === v[k]))
    return (
      ['signs', 'cover', 'meters', 'service', 'special'].every(
        (k) => f[k] === undefined || [true, false, 0, 1, 2, 3].includes(f[k]),
      ) &&
      natural(f.capacity) &&
      f.capacity >= 4 &&
      f.capacity <= 24 &&
      natural(f.next) &&
      f.next > g.time &&
      f.vip.every(bay) &&
      new Set(f.vip).size === f.vip.length &&
      new Set(used).size === used.length &&
      f.queue.length <= 8 &&
      f.queue.every((v) => vehicle(v) && natural(v.expiry) && v.expiry > g.time) &&
      f.parked.every(
        (v) =>
          vehicle(v) &&
          natural(v.exit) &&
          v.exit > g.time &&
          v.bays.length === v.size &&
          v.bays.every((b, i) => bay(b) && b === v.bays[0] + 2 * i),
      )
    )
  })
}
export function load(storage) {
  const raw = storage.getItem(key)
  if (raw == null) return null
  const { version, g } = JSON.parse(raw)
  if (version !== 1 || !valid(g)) throw Error('Unreadable garage save')
  g.floors.forEach((f, i) => {
    f.index = i
    f.specialty ??= profile(i, f).name
  })
  return g
}
export function store(storage, g) {
  storage.setItem(key, JSON.stringify({ version: 1, g }))
}
export function autosave(g, storage, warn) {
  return (now, force = false) => {
    if (!force && !due(g, now)) return
    try {
      const saved = Math.max(g.saved, now)
      store(storage, { ...g, saved })
      g.saved = saved
    } catch {
      warn('Unable to save. Keep this tab open.')
    }
  }
}
