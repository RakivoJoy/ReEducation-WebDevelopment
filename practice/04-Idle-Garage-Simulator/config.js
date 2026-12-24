import economy from './config/economy.json' with { type: 'json' }
import traffic from './config/traffic.json' with { type: 'json' }
import settings from './config/settings.json' with { type: 'json' }

/** Check tuning before startup so mistakes cannot corrupt a save. */
export function validate(e, t, s) {
  const check = (ok, key) => {
    if (!ok) throw Error('Invalid ' + file + '.json ' + key)
  }
  const integer = (n, min = 1, max = 1000000) => Number.isInteger(n) && n >= min && n <= max
  let file = 'economy'
  for (const k of [
    'signsCoins',
    'coverCoins',
    'extraPatienceSeconds',
    'spaceCoins',
    'vipCoins',
    'floorCoins',
    'vipVisitorMultiplier',
    'vipBayMultiplier',
    'decisionSeconds',
  ])
    check(integer(e[k]), k)
  for (const k of [
    'spaceGrowth',
    'vipGrowth',
    'floorGrowth',
    'firstThreeGrowth',
    'middleGrowth',
    'upperGrowth',
  ])
    check(Number.isFinite(e[k]) && e[k] >= 1 && e[k] <= 10, k)
  check(integer(e.reservePercent, 0, 100), 'reservePercent')
  check(Array.isArray(e.rounding) && e.rounding[0]?.fromCoins === 0, 'rounding')
  e.rounding.forEach((r, i) =>
    check(
      integer(r?.step) &&
        integer(r?.fromCoins, 0) &&
        (!i || r.fromCoins > e.rounding[i - 1].fromCoins),
      'rounding ' + i,
    ),
  )
  check(integer(e.quietGapPercent, 1, 99), 'quietGapPercent')
  file = 'traffic'
  const range = (r) =>
    Array.isArray(r) && r.length === 2 && r.every((n) => integer(n)) && r[0] <= r[1]
  const percent = (n) => Number.isFinite(n) && n >= 0 && n <= 100
  check(range(t.patienceSeconds), 'patienceSeconds')
  check(
    percent(t.uncommonPercent) &&
      percent(t.rarePercent) &&
      t.uncommonPercent + t.rarePercent <= 100,
    'uncommonPercent and rarePercent',
  )
  check(Array.isArray(t.profiles) && t.profiles.length >= 2, 'profiles')
  t.profiles.forEach((p, i) => {
    check(range(p?.queueBand) && p.queueBand[1] <= 8, 'queueBand')
    for (const k of ['name', 'description'])
      check(typeof p?.[k] === 'string' && p[k].trim(), 'profiles ' + i + ' ' + k)
    for (const k of ['arrivalSeconds', 'staySeconds']) check(range(p[k]), 'profiles ' + i + ' ' + k)
    for (const k of ['vipPercent', 'largePercent']) check(percent(p[k]), 'profiles ' + i + ' ' + k)
  })
  const unique = (names) => new Set(names).size === names.length
  check(unique(t.profiles.map((p) => p.name)), 'profile names')
  for (const p of t.profiles) {
    if (p.variants === undefined) continue
    check(
      Array.isArray(p.variants) &&
        p.variants.length &&
        p.variants.every(
          (v) =>
            typeof v?.label === 'string' &&
            v.label.trim() &&
            range(v.arrivalSeconds) &&
            percent(v.vipPercent),
        ) &&
        unique(p.variants.map((v) => v.label)),
      p.name + ' variants',
    )
  }
  file = 'settings'
  for (const k of [
    'effects',
    'highestFirst',
    'pinMetrics',
    'pinUpgrades',
    'pinTraffic',
    'showUpgrades',
    'showTraffic',
  ])
    check(typeof s[k] === 'boolean', k)
  return e
}
validate(economy, traffic, settings)
export { economy, traffic, settings }
