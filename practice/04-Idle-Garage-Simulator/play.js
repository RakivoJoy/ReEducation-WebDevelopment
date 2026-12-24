import { automation } from './autobuy.js'
import { create } from './model.js'
import { load, autosave } from './save.js'
import { advance } from './simulation.js'
import { resume } from './resume.js'
/** Resume once and run purchases only on the visible owner's live timer. */
export function play(root, storage, mount) {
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
  const persist = () => save(last, true)
  persist()
  const view = mount(g, persist, report) ?? {}
  function tick(live = true) {
    const now = Math.max(last, Date.now())
    const before = g.total
    advance(g, now - last, view.event)
    last = now
    const purchase = live && !document.hidden && decide(g.total - before)
    if (purchase) view.event?.(purchase)
    save(now, Boolean(purchase))
    view.draw?.()
  }
  tick()
  const timer = setInterval(tick, 250)
  return () => {
    clearInterval(timer)
    tick(false)
    persist()
    view.dispose?.()
  }
}
