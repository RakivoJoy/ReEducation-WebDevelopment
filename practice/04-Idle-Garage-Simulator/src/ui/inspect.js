import { rate } from '../game/income.js'
/** Refresh accessible bay details only when their displayed values change. */
export function inspect(el, f, buttons, i) {
  const info = el.querySelector('.inspection')
  const selection = el.dataset.selected
  let description = 'Select a bay to inspect it.'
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
    const selected = selection === String(b)
    if (button.getAttribute('aria-pressed') !== String(selected))
      button.setAttribute('aria-pressed', selected)
    if (selected) description = label
  })
  if (info.textContent !== description) info.textContent = description
}
