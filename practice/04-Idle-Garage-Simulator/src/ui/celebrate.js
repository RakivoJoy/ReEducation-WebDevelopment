export function celebrate(g, k, f, v) {
  if (k === 'arrival' && v.tier === 2)
    return g.stats.rare === 1 ? '🌈 🛸 First rare!' : '🌈 ' + v.name
  if (k === 'park' && f.parked.reduce((n, x) => n + x.size, 0) === f.capacity) return '🔥 Full!'
  if (k === 'milestone') return '🎊 ' + v.name + ' coins'
  if (k === 'floor') return '🏗️ New floor'
  if (k === 'space' || k === 'vip') return '⬆️ Upgrade'
}
export function preview(root, fx) {
  const b = document.createElement('button'),
    p = document.createElement('p')
  b.textContent = 'Play preview'
  root.prepend(b, p)
  b.onclick = () => {
    fx.dispose()
    const events = ['🚗 Park', '💰 VIP +6', '😤 Left', '🌈 🛸 Rare', '🎊 100']
    p.textContent = events.join(' · ')
    events.forEach((x) => fx.pop(x))
  }
}
