export function paint(g) {
  return (el, f, buttons) => {
    if (!el.open) return
    const lot = el.querySelector('.lot'),
      q = el.querySelector('.queue')
    const wait =
      'Waiting · ' +
      f.queue.length +
      '/8 ' +
      f.queue.map((v) => v.glyph + ' ' + Math.ceil((v.expiry - g.time) / 1000) + 's').join('  ')
    if (q.textContent !== wait) q.textContent = wait
    const key = JSON.stringify([f.capacity, f.vip, f.parked.map((v) => v.key)])
    if (lot.dataset.key === key) return
    lot.dataset.key = key
    lot.querySelectorAll('.vehicle').forEach((x) => x.remove())
    buttons.forEach((button, b) => {
      const v = f.parked.find((v) => v.bays.includes(b))
      button.className = v ? 'busy' : ''
      button.textContent = (f.vip.includes(b) ? '★ ' : '') + 'Bay ' + (b + 1) + (v ? '' : ' · Free')
      if (v?.bays[0] === b) {
        const icon = document.createElement('span')
        icon.className = 'vehicle'
        icon.setAttribute('aria-hidden', 'true')
        icon.textContent = v.glyph + (v.vip ? ' ⭐' : '')
        icon.style.gridColumn = button.style.gridColumn
        icon.style.gridRow = button.style.gridRow + ' / span ' + v.size
        lot.append(icon)
      }
    })
  }
}
