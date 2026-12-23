import { create } from './model.js'
import { load, autosave } from './save.js'
import { advance } from './simulation.js'
import { resume } from './resume.js'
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
  const save = storage ? autosave(g, storage, warn) : () => {}
  const persist = () => save(last, true)
  persist()
  const view = mount(g, persist, report) ?? {}
  function tick() {
    const now = Math.max(last, Date.now())
    advance(g, now - last, view.event)
    last = now
    save(now)
    view.draw?.()
  }
  tick()
  const timer = setInterval(tick, 250)
  return () => {
    clearInterval(timer)
    tick()
    persist()
    view.dispose?.()
  }
}
