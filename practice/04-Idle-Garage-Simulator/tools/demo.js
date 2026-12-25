import { parseArgs } from 'node:util'
import { create } from '../src/game/model.js'
import { advance } from '../src/game/simulation.js'
const { values } = parseArgs({
  options: Object.fromEntries(
    ['seed', 'seconds', 'away', 'scenario'].map((k) => [
      k,
      { type: 'string', allowNegative: true },
    ]),
  ),
})
function number(key, fallback) {
  const n = Number(values[key] ?? fallback)
  if (!Number.isSafeInteger(n) || n < 0) throw Error(key + ' must be a nonnegative integer')
  return n
}
const g = create(number('seed', 42), () => 0)
import { buy } from '../src/game/shop.js'
import { store, load } from '../src/platform/save.js'
import { resume } from '../src/game/resume.js'
if (values.scenario === 'economy') {
  let raw
  const storage = { getItem: () => raw, setItem: (k, v) => (raw = v) }
  g.total = g.coins = 100000
  console.log('Purchase', buy(g, 'space'), g.coins, 'Repeat', buy(g, 'space'), g.coins)
  const now = number('away', 90000) * 1000
  console.log(resume(g, now))
  store(storage, g)
  for (let i = 0; i < 2; i++) console.log('Extra credit', resume(load(storage), now).amount)
} else
  advance(g, number('seconds', 120) * 1000, (kind, f, v) =>
    console.log(g.time, kind, v.key, v.name, v.bays ?? '-', g.total / 1000),
  )
console.log('Coins', g.coins / 1000, 'Waiting', g.floors[0].queue.length)
