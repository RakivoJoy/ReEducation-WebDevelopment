import { parseArgs } from 'node:util'
import { create, floor } from './model.js'
import { advance } from './simulation.js'
import { resume } from './resume.js'
import { price, buy } from './shop.js'
export function settings(args) {
  const defaults = {
    seed: 42,
    runs: 20,
    hours: 24,
    floors: 1,
    pricing: 1,
    strategies: 'floor,space,vip',
  }
  const { values } = parseArgs({
    args,
    options: Object.fromEntries(Object.keys(defaults).map((k) => [k, { type: 'string' }])),
  })
  for (const k in defaults) {
    if (k === 'strategies') continue
    const n = Number(values[k] ?? defaults[k])
    if (
      !Number.isFinite(n) ||
      n < (k === 'seed' ? 0 : 0.000001) ||
      (!['hours', 'pricing'].includes(k) && !Number.isSafeInteger(n))
    )
      throw Error('Invalid ' + k)
    defaults[k] = n
  }
  defaults.strategies = (values.strategies ?? defaults.strategies).split(',')
  if (defaults.strategies.some((k) => !['vip', 'space', 'floor'].includes(k)))
    throw Error('Invalid strategy')
  return defaults
}
export function range(raw) {
  const a = raw.filter((x) => x != null).sort((a, b) => a - b),
    n = a.length
  return {
    p10: a[Math.floor(n * 0.1)] ?? null,
    median: n ? (a[Math.floor((n - 1) / 2)] + a[Math.floor(n / 2)]) / 2 : null,
    p90: a[Math.ceil(n * 0.9) - 1] ?? null,
    missing: raw.length - n,
  }
}
function run(opts, seed, strategy) {
  const g = create(seed, () => 0)
  while (g.floors.length < opts.floors) g.floors.push(floor(g))
  const end = Math.round(opts.hours * 3600000),
    first = { floor: null, space: null, vip: null }
  const order = [strategy, ...Object.keys(first).filter((k) => k !== strategy)]
  while (g.time < end) {
    advance(g, Math.min(end - g.time, order.length ? 5000 : end))
    const type = order[0]
    if (!type) break
    const cost = price(g, type),
      scaled = Math.ceil((cost * opts.pricing) / 1000) * 1000
    if (g.coins >= scaled) {
      g.coins += cost - scaled
      buy(g, type)
      first[type] = g.time / 1000
      order.shift()
    }
  }
  return {
    seed,
    strategy,
    ...first,
    income: g.total / end,
    occupancy:
      g.floors.reduce((n, f) => n + f.parked.reduce((a, v) => a + v.size, 0), 0) /
      g.floors.reduce((n, f) => n + f.capacity, 0),
    lost: g.stats.lost,
    vipShare: g.stats.vip / Math.max(1, g.serial),
  }
}
function forecast(seed, kind) {
  const g = create(seed, () => 0)
  if (kind !== 'empty') advance(g, 60000)
  const f = g.floors[0]
  if (kind === 'vip') f.vip = [0, 1, 2, 3]
  if (kind === 'fragmented') {
    f.parked = f.parked.filter((v) => v.size === 1)
    f.parked.slice(0, 2).forEach((v, i) => (v.bays = [i]))
    f.parked = [0, 1].map((i) => ({ size: 1, rate: 1, bays: [i], exit: g.time + 30000 }))
  }
  if (kind === 'zero') f.next = 15000
  if (kind === 'rare') {
    f.parked = [{ tier: 2, rate: 4, size: 4, vip: true, bays: [0, 2, 4, 6], exit: 15000 }]
    f.capacity = 8
  }
  const before = g.total,
    copy = structuredClone(g),
    report = resume(copy, 3600000)
  advance(g, 3600000)
  const error = (report.amount - (g.total - before)) / 1000
  return { seed, kind, error, absolute: Math.abs(error), zero: !report.sample, rare: report.rare }
}
export function experiment(opts) {
  const runs = [],
    offline = []
  for (let i = 0; i < opts.runs; i++) {
    const seed = opts.seed + i
    for (const k of opts.strategies) runs.push(run(opts, seed, k))
    for (const k of ['empty', 'busy', 'fragmented', 'vip', 'zero', 'rare'])
      offline.push(forecast(seed, k))
  }
  const summary = {}
  for (const k of opts.strategies) {
    const rows = runs.filter((r) => r.strategy === k)
    summary[k] = Object.fromEntries(
      Object.keys(rows[0])
        .slice(2)
        .map((key) => [key, range(rows.map((r) => r[key]))]),
    )
  }
  return { opts, summary, runs, offline }
}
