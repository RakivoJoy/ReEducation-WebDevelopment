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
    if (q.textContent !== wait) {
      q.textContent = wait
      q.setAttribute('role', 'group')
      q.setAttribute(
        'aria-label',
        'Waiting ' +
          f.queue.length +
          ' of 8. ' +
          f.queue
            .map((v) => v.name + ' ' + Math.ceil((v.expiry - g.time) / 1000) + ' seconds')
            .join(', '),
      )
    }
    const key = JSON.stringify([f.capacity, f.vip, f.parked.map((v) => v.key)])
    if (lot.dataset.key === key) return
    lot.dataset.key = key
    lot.querySelectorAll('.vehicle').forEach((x) => x.remove())
    buttons.forEach((button, b) => {
      const v = f.parked.find((v) => v.bays.includes(b))
      button.className = v ? (v.bays.indexOf(b) < Math.ceil(v.size / 2) ? 'busy' : 'busy tail') : ''
      button.textContent =
        (f.vip.includes(b) ? '★ ' : '') + 'Bay ' + (b + 1) + (v ? (v.vip ? ' VIP' : '') : ' · Free')
      if (v?.bays[0] === b) {
        const icon = document.createElement('span')
        icon.className = v.size % 2 === 0 ? 'vehicle wide' : 'vehicle'
        icon.setAttribute('aria-hidden', 'true')
        icon.textContent = v.glyph
        icon.style.gridColumn = button.style.gridColumn
        icon.style.gridRow = button.style.gridRow + ' / span ' + v.size
        lot.append(icon)
      }
    })
  }
}
