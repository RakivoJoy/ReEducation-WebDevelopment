import { fields, action, refresh } from './lab.js'
const candidates = fields.filter(
  (f) =>
    !['seed', 'speed', 'renderScale', 'steps', 'turnRate'].includes(f.key) &&
    ['color', 'range'].includes(f.input.type),
)
for (const f of candidates) {
  const lock = document.createElement('input')
  lock.type = 'checkbox'
  lock.title = 'Lock ' + f.key
  lock.setAttribute('aria-label', lock.title)
  f.row.before(lock)
  lock.style.cssText = 'float:right;margin-top:12px'
  f.lock = lock
}
action('Shuffle', () => {
  for (const f of candidates)
    if (!f.lock.checked)
      f.obj[f.key] = f.clean(
        f.input.type === 'color'
          ? '#' +
              Math.floor(Math.random() * 16777216)
                .toString(16)
                .padStart(6, '0')
          : +(f.original * (0.55 + Math.random())).toFixed(2),
      )
  refresh()
})
