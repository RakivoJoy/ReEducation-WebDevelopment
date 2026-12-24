import { pages } from './pages.js'
import { economy } from './config.js'
import { layout } from './layout.js'
import { owner } from './owner.js'
import { play } from './play.js'
import { floors } from './floors.js'
import { paint } from './paint.js'
import { metrics, coins } from './metrics.js'
import { controls } from './controls.js'
import { summary } from './summary.js'
import { motion } from './motion.js'
import { payout } from './payout.js'
import { celebrate, preview } from './celebrate.js'
const demo =
  import.meta.env.DEV && new URLSearchParams(location.search).get('preview') === 'effects'
const root = document.querySelector('main')
const template = root.innerHTML
function start() {
  root.innerHTML = template
  let storage
  try {
    storage = demo ? { getItem: () => null, setItem: () => {} } : window.localStorage
  } catch {
    storage = null
  }
  const stop = play(root, storage, (g, save, report, reset) => {
    const releaseLayout = layout(root, g, save)
    summary(root.querySelector('#garage'), report)
    const fx = motion(root, g)
    const toggle = document.createElement('button')
    function update() {
      toggle.textContent = g.effects ? 'Effects on' : 'Effects off'
      toggle.setAttribute('aria-pressed', g.effects)
    }
    toggle.onclick = () => {
      g.effects = !g.effects
      fx.dispose()
      update()
      save()
    }
    update()
    root.querySelector('aside').append(toggle)
    const auto = document.createElement('button')
    const savings = document.createElement('small')
    root.querySelector('aside').append(auto, savings)
    function showAutomation() {
      const label = g.auto.enabled ? 'Auto-buy on' : 'Auto-buy off'
      if (auto.textContent !== label) {
        auto.textContent = label
        auto.setAttribute('aria-pressed', g.auto.enabled)
      }
      const note = g.auto.enabled
        ? economy.reservePercent +
          '% of balance minimum for expansion · ' +
          coins(g.auto.reserve) +
          ' coins reserved'
        : ''
      if (savings.textContent !== note) savings.textContent = note
    }
    auto.onclick = () => {
      g.auto.enabled = !g.auto.enabled
      showAutomation()
      save()
    }
    pages(root, {
      reset,
      preferences: [
        ['Show effects', toggle],
        ['Enable auto-buy', auto],
        ['Pin metrics', root.querySelector('#pinMetrics')],
      ],
    })
    if (import.meta.env.DEV && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
      const settings = root.querySelector('#settings')
      import('./debug.js').then(({ debug }) => {
        if (settings.isConnected) debug(settings, g, save)
      })
    }
    if (demo) preview(root, fx)
    const party = (...args) => fx.pop(celebrate(g, ...args))
    const pay = payout(g, fx.pop)
    const shop = controls(root.querySelector('#shop'), g, save, party)
    root.querySelector('#floors').onclick = (event) => {
      const button = event.target.closest('.lot button')
      if (button)
        shop.select(
          Number(button.closest('details').dataset.floor),
          Array.from(button.parentElement.querySelectorAll('button')).indexOf(button),
        )
    }
    const draw = floors(root.querySelector('#floors'), g, paint(g), save)
    return {
      event(...args) {
        fx.event(...args)
        party(...args)
      },
      dispose() {
        releaseLayout()
        fx.dispose()
      },
      draw() {
        showAutomation()
        draw()
        metrics(root, g)
        shop()
        pay()
      },
    }
  })
  return () => {
    stop()
    root.textContent = 'Paused · Waiting for garage access'
  }
}
/** Release timers and document listeners when the entry module is unloaded. */
export const stopGarage = navigator.locks ? owner(document, navigator.locks, start) : undefined
if (import.meta.hot && stopGarage) import.meta.hot.dispose(stopGarage)
if (!navigator.locks) root.textContent = 'Open on localhost or HTTPS with Web Locks support.'
