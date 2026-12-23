import { inspect } from './inspect.js'
export function floors(root, g, paint = () => {}) {
  const cards = []
  return () =>
    g.floors.forEach((f, i) => {
      if (!cards[i]) {
        const el = document.createElement('details')
        el.className = 'panel'
        el.open = true
        el.innerHTML =
          '<summary>Floor ' +
          (i + 1) +
          '</summary><div class="queue"></div><div class="lot"><div aria-hidden="true" class="lane">↓</div></div><p class="inspection"></p>'
        root.append(el)
        cards.push(el)
      }
      const el = cards[i],
        lot = el.querySelector('.lot')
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
