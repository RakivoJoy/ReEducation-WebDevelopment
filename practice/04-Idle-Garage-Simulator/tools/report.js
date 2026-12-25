import { resolve } from 'node:path'
import { mkdirSync, writeFileSync } from 'node:fs'
import { experiment, settings } from './balance.js'
const data = experiment(settings(process.argv.slice(2)))
const dir = resolve(import.meta.dirname, '../artifacts/balance')
mkdirSync(dir, { recursive: true })
const file = resolve(dir, 'garage-balance-' + Date.now() + '.json')
writeFileSync(file, JSON.stringify(data, null, 2), { flag: 'wx' })
console.log(file)
for (const [strategy, s] of Object.entries(data.summary))
  console.log(strategy, s[strategy].median, 'seconds', s.income.median, 'coins/s')
for (const kind of new Set(data.offline.map((r) => r.kind))) {
  const rows = data.offline.filter((r) => r.kind === kind)
  const mean = (k) => rows.reduce((n, r) => n + r[k], 0) / rows.length
  console.log(kind, 'bias', mean('error'), 'MAE', mean('absolute'))
}
