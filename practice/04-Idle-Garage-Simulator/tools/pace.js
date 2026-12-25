import { create, floor } from '../src/game/model.js'
import { advance } from '../src/game/simulation.js'
import { income } from '../src/game/income.js'
import { price, buy } from '../src/game/shop.js'
import { automation } from '../src/game/autobuy.js'
import { resume } from '../src/game/resume.js'

// Compare identical traffic starts. Stop at purchase or the sampling horizon.
for (const mode of process.argv.includes('--compare') ? ['save', 'manual', 'auto', 'away'] : []) {
  const rows = []
  for (let seed = 42; seed < 52; seed++) {
    const g = create(seed, () => 0)
    while (g.floors.length < 6) g.floors.push(floor(g))
    advance(g, 60000)
    g.coins = g.total = 0
    const tick = automation(g)
    g.auto.enabled = mode === 'auto'
    let affordable = null,
      purchase = null
    const quote = price(g, 'floor')
    if (mode === 'away') resume(g, 86400000)
    else
      for (let t = 2; t <= 14400; t += 2) {
        const before = g.total
        advance(g, 2000)
        if (g.coins >= quote) affordable ??= t
        if (mode === 'manual' && t % 600 === 0) buy(g, 'space', 0)
        if (mode === 'auto' ? tick(g.total - before) === 'floor' : buy(g, 'floor')) {
          purchase = t
          break
        }
      }
    rows.push({
      seed,
      quote: quote / 1000,
      affordable,
      purchase,
      gross: g.total / 1000,
      wallet: g.coins / 1000,
      reserve: g.auto.reserve / 1000,
    })
  }
  console.log(mode, JSON.stringify(rows))
}
// Estimate expansion times from observed rates with four starting bays.
const g = create()
for (const n of [1, 3, 6, 10, 25, 50, 75, 98, 99]) {
  while (g.floors.length < n) g.floors.push(floor(g))
  advance(g, 60000)
  let sum = 0
  for (let i = 0; i < 120; i++) {
    advance(g, 1000)
    sum += income(g)
  }
  console.log(n, Math.round(sum / 120), price(g, 'floor') / 1000 / (sum / 120) / 3600)
}
