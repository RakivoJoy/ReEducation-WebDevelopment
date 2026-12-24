import { settings } from './config.js'

/** Restore independent panel controls and change only the displayed floor order. */
export function layout(root, g, save) {
  const find = (id) => root.querySelector('#' + id)
  const read = (k) => (typeof g.layout?.[k] === 'boolean' ? g.layout[k] : settings[k])
  const state = { highestFirst: read('highestFirst') }
  state.pinMetrics = read('pinMetrics')
  const pinMetrics = find('pinMetrics')
  const home = find('metricsHome')
  function placeMetrics() {
    const dashboard = find('dashboard')
    const compact = state.pinMetrics && home.getBoundingClientRect().top < 0
    if (compact && home.contains(dashboard)) {
      const height = home.offsetHeight
      find('dock').prepend(dashboard)
      home.style.height = Math.max(0, height - dashboard.offsetHeight) + 'px'
    } else if (!compact && !home.contains(dashboard)) {
      home.append(dashboard)
      home.style.height = ''
    }
    if (pinMetrics.getAttribute('aria-pressed') === String(state.pinMetrics)) return
    pinMetrics.textContent = state.pinMetrics ? 'Unpin' : 'Pin'
    pinMetrics.setAttribute('aria-pressed', state.pinMetrics)
  }
  placeMetrics()
  const observer =
    typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(placeMetrics, { threshold: [0, 1] })
      : null
  observer?.observe(home)
  pinMetrics.onclick = () => {
    state.pinMetrics = !state.pinMetrics
    placeMetrics()
    pinMetrics.focus()
    save()
  }
  for (const name of ['Upgrades', 'Traffic']) {
    const panel = find(name.toLowerCase()),
      pin = find('pin' + name)
    const show = 'show' + name,
      key = 'pin' + name
    state[show] = read(show)
    state[key] = read(key)
    panel.open = state[show]
    panel.ontoggle = () => {
      if (state[show] === panel.open) return
      state[show] = panel.open
      save()
    }
    const place = () => {
      const target = find(state[key] ? 'pinned' : 'panels')
      const card = panel.parentElement
      if (name === 'Upgrades') target.prepend(card)
      else target.append(card)
      pin.setAttribute('aria-pressed', state[key])
      pin.textContent = state[key] ? 'Unpin' : 'Pin'
    }
    place()
    pin.onclick = () => {
      state[key] = !state[key]
      place()
      pin.focus()
      save()
    }
  }
  g.layout = state
  const order = find('order')
  function showOrder() {
    order.textContent = state.highestFirst ? 'Floor ↓' : 'Floor ↑'
    order.title = state.highestFirst
      ? 'Highest first. Show lowest first'
      : 'Lowest first. Show highest first'
    order.setAttribute('aria-label', 'Floor order. ' + order.title)
  }
  showOrder()
  order.onclick = () => {
    state.highestFirst = !state.highestFirst
    showOrder()
    const list = find('floors')
    const cards = [...list.children]
    cards.sort((a, b) => (a.dataset.floor - b.dataset.floor) * (state.highestFirst ? -1 : 1))
    list.append(...cards)
    save()
  }
  return () => observer?.disconnect()
}
