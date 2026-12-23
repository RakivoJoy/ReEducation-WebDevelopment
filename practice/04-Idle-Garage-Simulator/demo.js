import { parseArgs } from 'node:util'
import { create } from './model.js'
import { advance } from './simulation.js'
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
advance(g, number('seconds', 120) * 1000, (kind, f, v) =>
  console.log(g.time, kind, v.key, v.name, v.bays ?? '-', g.total / 1000),
)
console.log('Coins', g.coins / 1000, 'Waiting', g.floors[0].queue.length)
