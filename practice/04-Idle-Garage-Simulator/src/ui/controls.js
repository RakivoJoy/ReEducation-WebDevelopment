import { level, paths, costs } from '../game/upgrades.js'
import { economy } from '../game/config.js'
import { price, buy } from '../game/shop.js'
import { coins } from './metrics.js'
/** Refresh prices and accept inspection targets without buying. */
export function controls(el, g, save, celebrate = () => {}) {
  el.innerHTML = '<label>Floor <select></select></label><label>Bay <select></select></label>'
  const [floor, bay] = el.querySelectorAll('select')
  function options(select, n) {
    while (select.length > n) select.remove(select.length - 1)
    while (select.length < n) select.add(new Option(select.length + 1, select.length))
  }
  const access = document.createElement('details')
  access.style.gridColumn = '1 / -1'
  access.innerHTML =
    '<summary>Access upgrades</summary><p>Each level compounds. Signs shorten quiet arrival gaps by ' +
    (100 - economy.quietGapPercent) +
    '%. Covered lanes give new visitors ' +
    economy.extraPatienceSeconds +
    ' more seconds to wait.</p>'
  const buttons = Object.entries({
    space: 'Add space',
    vip: 'Make VIP',
    floor: 'New floor',
    signs: 'Wayfinding signs',
    cover: 'Covered waiting lanes',
    meters: 'Payment kiosks (+1/s per vehicle)',
    service: 'Detailing (+4/s uncommon or rare)',
    special: 'Specialty',
  }).map(([type, title]) => {
    const btn = document.createElement('button')
    btn.onclick = () => {
      if (buy(g, type, +floor.value, +bay.value)) {
        save()
        draw()
        celebrate(type)
      }
    }
    if (Object.hasOwn(costs, type) || type === 'signs' || type === 'cover') access.append(btn)
    else el.append(btn)
    return () => {
      const cost = price(g, type, +floor.value, +bay.value)
      btn.disabled = g.coins < cost
      const f = g.floors[+floor.value]
      const path = paths[f.specialty]
      const name =
        type === 'special' && path ? path[0] + ' (+' + path[2] + '/s ' + path[1] + ')' : title
      const ranked = Object.hasOwn(costs, type) || type === 'signs' || type === 'cover'
      const label =
        name +
        (ranked ? ' ' + level(f, type) + '/3' : '') +
        ' · ' +
        (isFinite(cost)
          ? coins(cost) +
            ' coins' +
            (btn.disabled ? ' · Need ' + Math.ceil((cost - g.coins) / 1000) : '')
          : type === 'vip'
            ? 'Already VIP'
            : g.floors[+floor.value][type] === true
              ? 'Installed'
              : 'Limit reached')
      if (btn.textContent !== label) btn.textContent = label
    }
  })
  el.append(access)
  function draw() {
    options(floor, g.floors.length)
    options(bay, g.floors[+floor.value].capacity)
    buttons.forEach((update) => update())
  }
  floor.onchange = bay.onchange = draw
  draw.select = (i, b) => {
    floor.value = i
    options(bay, g.floors[i].capacity)
    bay.value = b
    draw()
  }
  return draw
}
