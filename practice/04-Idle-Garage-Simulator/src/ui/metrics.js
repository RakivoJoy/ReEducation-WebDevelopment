import { income } from '../game/income.js'
const amount = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
/** Show whole hundredths without overstating spendable millicoins. */
export const coins = (n) => amount.format(Math.floor(n / 10) / 100)
function list(el, values) {
  Object.entries(values).forEach(([k, v], i) => {
    if (!el.children[i]) {
      const row = document.createElement('div')
      row.append(k, document.createElement('strong'))
      el.append(row)
    }
    const value = el.children[i].lastChild
    if (value.textContent !== String(v)) value.textContent = v
  })
}
export function metrics(root, g) {
  const total = g.floors.reduce((n, f) => n + f.capacity, 0)
  const busy = g.floors.reduce((n, f) => n + f.parked.reduce((a, v) => a + v.size, 0), 0)
  list(root.querySelector('#metrics'), {
    Coins: coins(g.coins),
    'Coins / sec': income(g),
    'Bays used': busy + '/' + total,
    Floors: g.floors.length,
  })
  const s = g.stats
  list(root.querySelector('#stats'), {
    'Vehicles parked': s.admitted,
    Missed: s.lost,
    'VIP visitors': s.vip,
    Uncommon: s.uncommon,
    Rare: s.rare,
    'Lifetime coins': coins(g.total),
  })
}
