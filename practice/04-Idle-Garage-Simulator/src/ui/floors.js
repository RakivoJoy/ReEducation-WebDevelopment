import { floorIncome } from '../game/income.js'
import { profile } from '../game/model.js'
import { inspect } from './inspect.js'
/** Maintain stable floor controls through simulation updates. */
export function floors(root, g, paint = () => {}, save = () => {}) {
  const cards = []
  const all = root.parentElement?.querySelector('#allFloors')
  function updateLabel() {
    if (!all) return
    const text = cards.some((card) => card.open) ? 'Collapse all' : 'Expand all'
    if (all.textContent !== text) all.textContent = text
  }
  if (all)
    all.onclick = () => {
      const collapse = cards.some((card) => card.open)
      cards.forEach((card, i) => {
        g.floors[i].collapsed = collapse
        card.open = !collapse
      })
      render()
      save()
    }
  return render
  function render() {
    g.floors.forEach((f, i) => {
      if (!cards[i]) {
        const el = document.createElement('details')
        el.className = 'panel'
        el.dataset.floor = i
        el.open = f.collapsed !== true
        el.ontoggle = () => {
          if (Boolean(f.collapsed) === !el.open) return
          f.collapsed = !el.open
          updateLabel()
          save()
        }
        el.innerHTML =
          '<summary>Floor ' +
          (i + 1) +
          '</summary><div class="queue"></div><div class="lot"><div aria-hidden="true" class="lane">↓</div></div><p class="inspection"></p>'
        const info = profile(i, f)
        el.querySelector('summary').append(
          ' · ' + info.name + ' · ',
          document.createElement('span'),
        )
        const badge = document.createElement('span')
        badge.className = 'occupancy'
        el.querySelector('summary').append(badge)
        const description = document.createElement('p')
        description.textContent = info.description
        el.querySelector('summary').after(description)
        if (g.layout?.highestFirst) root.prepend(el)
        else root.append(el)
        cards.push(el)
      }
      const el = cards[i],
        lot = el.querySelector('.lot')
      const amount = el.querySelector('summary span')
      const label = floorIncome(f) + ' coins/s'
      if (amount.textContent !== label) amount.textContent = label
      const used = f.parked.reduce((n, v) => n + v.size, 0),
        ratio = used / f.capacity
      const badge = el.querySelector('.occupancy')
      const value =
        'Parked ' + used + '/' + f.capacity + ' bays · ' + (100 * ratio).toFixed(1) + '%'
      if (badge.textContent !== value) {
        badge.dataset.level =
          ratio >= 0.95 ? 'green' : ratio >= 0.8 ? 'yellow' : ratio >= 0.6 ? 'orange' : 'red'
        badge.textContent = value
      }
      const buttons = [...lot.querySelectorAll('button')]
      while (buttons.length < f.capacity) {
        const b = buttons.length,
          button = document.createElement('button')
        button.style.gridColumn = b % 2 ? '3' : '1'
        button.style.gridRow = String(1 + Math.floor(b / 2))
        button.textContent = 'Bay ' + (b + 1)
        buttons.push(button)
        lot.append(button)
      }
      paint(el, f, buttons, i)
      if (el.open) inspect(el, f, buttons, i)
    })
    updateLabel()
  }
}
