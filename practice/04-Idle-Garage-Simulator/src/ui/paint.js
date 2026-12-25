/** Show one icon per visitor in the live, collapsed floor summary. */
function trafficLine(summary, kind, vehicles) {
  let line = summary.querySelector('.' + kind)
  if (!line) {
    line = document.createElement('small')
    line.className = kind
    line.setAttribute('role', 'group')
    summary.append(line)
  }
  const label =
    kind === 'parked' ? 'Parked ' + vehicles.length : 'Waiting ' + vehicles.length + '/8'
  const icons = vehicles.map((v) => v.glyph).join(' ')
  const text = icons ? label + ' · ' + icons : label
  if (line.textContent === text) return
  line.textContent = text
  line.setAttribute('aria-label', label + '. ' + vehicles.map((v) => v.name).join(', '))
}

/** Update either the compact traffic summary or the full parking layout. */
export function paint(g) {
  return (el, f, buttons) => {
    if (!el.open) {
      const summary = el.querySelector('summary')
      trafficLine(summary, 'parked', f.parked)
      trafficLine(summary, 'waiting', f.queue)
      return
    }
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
