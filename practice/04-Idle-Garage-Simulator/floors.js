import { floorIncome } from './income.js'
import { profile } from './model.js'
import { inspect } from './inspect.js'
/** Maintain stable floor controls through simulation updates. */
export function floors(root, g, paint = () => {}, save = () => {}) {
  const cards = []
  return () =>
    g.floors.forEach((f, i) => {
      if (!cards[i]) {
        const el = document.createElement('details')
        el.className = 'panel'
        el.dataset.floor = i
        el.open = f.collapsed !== true
        el.ontoggle = () => {
          if (Boolean(f.collapsed) === !el.open) return
          f.collapsed = !el.open
          save()
        }
        el.innerHTML =
          '<summary>Floor ' +
          (i + 1) +
          '</summary><div class="queue"></div><div class="lot"><div aria-hidden="true" class="lane">↓</div></div><p class="inspection"></p>'
        const info = profile(i)
        el.querySelector('summary').append(
          ' · ' + info.name + ' · ',
          document.createElement('span'),
        )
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
}
