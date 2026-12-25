import { rate } from '../game/income.js'
export function inspect(el, f, buttons, i) {
  const info = el.querySelector('.inspection')
  buttons.forEach((button, b) => {
    const v = f.parked.find((x) => x.bays.includes(b))
    const label =
      'Floor ' +
      (i + 1) +
      ' · Bay ' +
      (b + 1) +
      (f.vip.includes(b) ? ' VIP' : '') +
      ' · ' +
      (v
        ? (v.vip ? 'VIP ' : '') + v.name + ' · ' + v.size + ' spaces · ' + rate(f, v) + ' coins/s'
        : 'Free')
    if (button.getAttribute('aria-label') !== label) {
      button.setAttribute('aria-label', label)
      button.onclick = () => {
        el.dataset.selected = el.dataset.selected === String(b) ? '' : String(b)
        inspect(el, f, buttons, i)
      }
    }
    const selected = el.dataset.selected === String(b)
    button.setAttribute('aria-pressed', selected)
    if (selected) info.textContent = label
  })
  if (!el.dataset.selected) info.textContent = 'Select a bay to inspect it.'
}
