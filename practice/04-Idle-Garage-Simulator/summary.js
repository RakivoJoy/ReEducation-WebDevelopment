import { coins } from './metrics.js'
export function summary(root, r) {
  if (r.elapsed < 1000) return
  const el = document.createElement('section')
  el.className = 'panel return'
  el.innerHTML = '<h2>Welcome back!</h2><p></p><button>Continue parking</button>'
  el.querySelector('p').textContent =
    Math.floor(r.elapsed / 1000) +
    's away · ' +
    Math.floor(r.credited / 1000) +
    's credited (24h cap). Estimated ' +
    coins(r.amount) +
    ' coins, including ' +
    coins(r.sample) +
    ' sampled and ' +
    coins(r.projection) +
    ' projected. Observed ' +
    r.arrivals +
    ' arrivals, ' +
    r.rare +
    ' rare.'
  root.prepend(el)
  const button = el.querySelector('button')
  button.onclick = () => {
    el.remove()
    root.querySelector('summary')?.focus()
  }
  button.focus()
}
