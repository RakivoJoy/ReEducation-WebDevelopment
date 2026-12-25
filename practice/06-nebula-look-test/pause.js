import { $, panel, g, refresh, defaults } from './lab.js'
import { flight } from './engine.js'
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  g.reduced = defaults.global.reduced = true
  refresh()
}
function toggle() {
  panel.hidden = !panel.hidden
  flight.paused = !panel.hidden
  flight.boost = false
  if (panel.hidden) $('#open').focus()
  else $('#close').focus()
}
$('#open').onclick = $('#close').onclick = toggle
window.addEventListener('keydown', (e) => {
  if (e.repeat) return
  if (e.code === 'KeyF' && panel.hidden) {
    g.freeze = !g.freeze
    refresh()
    return
  }
  if (e.code === 'Escape' || (e.code === 'KeyP' && !e.target.matches('input,textarea,select')))
    toggle()
})
window.addEventListener('visibilitychange', () => {
  if (document.hidden && panel.hidden) toggle()
})
