export function motion(root, g) {
  const live = new Set()
  function pop(text, host = root, kind = '') {
    if (!host || host.open === false || !text) return
    const el = document.createElement('span')
    el.className = 'fx ' + kind
    el.textContent = text
    el.setAttribute('aria-hidden', 'true')
    el.style.left = 20 + (live.size % 4) * 14 + '%'
    host.append(el)
    live.add(el)
    el.onanimationend = el.onanimationcancel = () => {
      el.remove()
      live.delete(el)
    }
  }
  function event(k, f, v) {
    const host = root.querySelectorAll('details')[g.floors.indexOf(f)]
    const symbol = { arrival: '↘', park: '🅿️', exit: '💨', lost: '😤' }[k]
    if (symbol) pop(v.glyph + symbol, host, k)
  }
  return {
    pop,
    event,
    dispose() {
      for (const el of live) el.remove()
      live.clear()
    },
  }
}
