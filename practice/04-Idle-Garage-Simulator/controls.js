import { price, buy } from './shop.js'
import { coins } from './metrics.js'
export function controls(el, g, save, celebrate = () => {}) {
  el.innerHTML = '<label>Floor <select></select></label><label>Bay <select></select></label>'
  const [floor, bay] = el.querySelectorAll('select')
  function options(select, n) {
    while (select.length > n) select.remove(select.length - 1)
    while (select.length < n) select.add(new Option(select.length + 1, select.length))
  }
  const buttons = Object.entries({ space: 'Add space', vip: 'Make VIP', floor: 'New floor' }).map(
    ([type, title]) => {
      const btn = document.createElement('button')
      btn.onclick = () => {
        if (buy(g, type, +floor.value, +bay.value)) {
          save()
          draw()
          celebrate(type)
        }
      }
      el.append(btn)
      return () => {
        const cost = price(g, type, +floor.value, +bay.value)
        btn.disabled = g.coins < cost
        const label =
          title +
          ' · ' +
          (isFinite(cost)
            ? coins(cost) +
              ' coins' +
              (btn.disabled ? ' · Need ' + Math.ceil((cost - g.coins) / 1000) : '')
            : type === 'vip'
              ? 'Already VIP'
              : 'Limit reached')
        if (btn.textContent !== label) btn.textContent = label
      }
    },
  )
  function draw() {
    options(floor, g.floors.length)
    options(bay, g.floors[+floor.value].capacity)
    buttons.forEach((update) => update())
  }
  floor.onchange = bay.onchange = draw
  return draw
}
