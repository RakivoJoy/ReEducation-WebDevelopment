import { owner } from './owner.js'
import { play } from './play.js'
const root = document.querySelector('main')
const template = root.innerHTML
function start() {
  root.innerHTML = template
  let storage
  try {
    storage = window.localStorage
  } catch {
    storage = null
  }
  const stop = play(root, storage, () => ({}))
  return () => {
    stop()
    root.textContent = 'Paused · Waiting for garage access'
  }
}
if (navigator.locks) owner(document, navigator.locks, start)
else root.textContent = 'Open on localhost or HTTPS with Web Locks support.'
