import { $, panel, g, refresh, defaults } from './lab.js'
import { flight } from './engine.js'
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  g.reduced = defaults.global.reduced = true
  refresh()
}
function toggle() {
  panel.hidden = !panel.hidden
  flight.sl = 0
  flight.restored = true
  if (panel.hidden) {
    g.range = 'Cruise'
    g.speed = 0
    refresh()
  }
  flight.boost = false
  if (panel.hidden) $('#open').focus()
  else $('#close').focus()
}
function help() {
  if (panel.hidden) toggle()
  $('#shortcuts').open = true
  panel.scrollTop = 0
  $('#shortcuts summary').focus()
}
$('#help').onclick = help
$('#open').onclick = $('#close').onclick = toggle
window.addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
  if (e.code === 'Escape') return toggle()
  if (e.target.matches?.('input,textarea,select')) return
  if (e.key === '?' || e.code === 'KeyH') return help()
  if (e.code === 'KeyF' && panel.hidden) {
    g.freeze = !g.freeze
    refresh()
    return
  }
  if (e.code === 'KeyT' || e.code === 'KeyP') toggle()
})
window.addEventListener('visibilitychange', () => {
  flight.paused = document.hidden
  if (document.hidden && panel.hidden) toggle()
})
