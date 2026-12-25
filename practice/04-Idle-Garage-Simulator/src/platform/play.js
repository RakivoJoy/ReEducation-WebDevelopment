import { automation } from '../game/autobuy.js'
import { create } from '../game/model.js'
import { load, autosave, store } from './save.js'
import { advance } from '../game/simulation.js'
import { resume } from '../game/resume.js'
/** Resume once and run purchases only on the visible owner's live timer. */
export function play(root, storage, mount) {
  const template = root.innerHTML
  let stop
  function restart() {
    root.innerHTML = template
    stop = session(root, storage, mount, restart)
    root.querySelector('nav button')?.focus()
  }
  stop = session(root, storage, mount, restart)
  return () => stop()
}

/** Release the old timer only after a replacement save succeeds. */
function session(root, storage, mount, restart) {
  let active = true
  const warn = (text) => {
    root.querySelector('[role=status]')?.replaceChildren(text)
  }
  let g,
    last = Date.now()
  try {
    g = load(storage)
  } catch {
    warn('Save unavailable or damaged. Playing without saving.')
    storage = null
  }
  g ??= create(Math.floor(Math.random() * 2 ** 32), () => last)
  const report = resume(g, last)
  const decide = automation(g)
  const save = storage ? autosave(g, storage, warn) : () => {}
  const persist = () => active && save(last, true)
  persist()
  function reset() {
    if (!active || !storage) return false
    const fresh = create(Math.floor(Math.random() * 2 ** 32))
    fresh.effects = g.effects
    fresh.layout = g.layout
    try {
      store(storage, fresh)
    } catch {
      return false
    }
    active = false
    clearInterval(timer)
    view.dispose?.()
    restart()
    return true
  }
  const view = mount(g, persist, report, reset) ?? {}
  function tick(live = true) {
    if (!active) return
    const now = Math.max(last, Date.now())
    const reportTiming = globalThis.garageTiming
    const start = reportTiming && performance.now()
    const before = g.total
    advance(g, now - last, view.event)
    last = now
    const purchase = live && !document.hidden && decide(g.total - before)
    if (purchase) view.event?.(purchase)
    save(now, Boolean(purchase))
    const drawStart = reportTiming && performance.now()
    view.draw?.()
    if (typeof reportTiming === 'function')
      reportTiming(drawStart - start, performance.now() - drawStart)
  }
  tick()
  const timer = setInterval(tick, 250)
  return () => {
    clearInterval(timer)
    tick(false)
    persist()
    active = false
    view.dispose?.()
  }
}
