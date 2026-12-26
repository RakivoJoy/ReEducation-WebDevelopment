import base from './nebula-drifter-look-test-2-settings.json'
import overrides from './nebula-drifter-render-settings.json'
import './style.css'
base.areas['Ember belt'] = {
  ...base.areas['Deep void'],
  colorA: '#641e19',
  colorB: '#c04512',
  colorC: '#ffd287',
  neonA: '#fe7245',
  neonB: '#ffcc67',
  stars: 0.65,
  neon: 0.09,
}
export const areas = Object.keys(base.areas)
export const types = [
  'Rock',
  'Crystal',
  'Orb',
  'Ring',
  'Jelly',
  'Planet',
  'Puff',
  'Beacon',
  'Spiral',
  'Hole',
  'Sun',
]
const sizes = Object.fromEntries(types.map((t) => [t.toLowerCase() + 'Size', 1]))
export const defaults = {
  version: 3,
  global: { ultra: false, ...base.global, ...sizes, ...overrides.global },
  areas: base.areas,
}
for (const key of Object.keys(defaults.global))
  if (/^show|^freeze/.test(key)) defaults.global[key] = Boolean(defaults.global[key])
export const state = structuredClone(defaults),
  g = state.global
export const $ = (s) => document.querySelector(s),
  panel = $('#panel')
export const fields = [],
  menus = {
    area: ['Travel', ...areas],
    outline: ['Adaptive', 'Rim', 'Ink', 'Halo', 'Off'],
    range: ['Cruise', 'Sprint'],
    gallery: ['Flight', ...types],
  }
const limits = {
  seed: [0, 99999, 1],
  speed: [0, 99, 1],
  distortion: [0, 0.16, 0.001],
  boostFov: [0, 35, 1],
  renderScale: [0.4, 1.5],
  steps: [4, 48, 1],
  cloudSpacing: [25, 200, 1],
  areaSize: [5, 150, 1],
  nearCount: [0, 40, 1],
  midCount: [0, 15, 1],
  nearSpread: [5, 40],
  midSpread: [15, 100],
  cloudRadius: [1, 40],
  edgeSharp: [1, 100, 1],
  turnRate: [0.1, 3],
  nearSize: [0.02, 1],
  midSize: [0.2, 6],
  blend: [0.01, 1],
  midMotion: [0.01, 0.5],
}
/** Add a lab action and surface input errors without interrupting flight. */
export function action(text, fn, parent = $('#tools')) {
  const b = document.createElement('button')
  b.textContent = text
  parent.append(b)
  b.onclick = async () => {
    try {
      $('output').textContent = ''
      await fn()
    } catch (e) {
      $('output').textContent = e.message
    }
  }
  return b
}
/** Sync widgets after bulk edits. */
export function refresh() {
  for (const f of fields) f.sync()
}
/** Replace known fields while preserving references used by the renderer. */
export function apply(data) {
  if (!data?.global || data.version > 3) throw Error('Unsupported settings')
  for (const f of fields) {
    const value = (f.area ? data.areas?.[f.area] : data.global)?.[f.key] ?? f.original
    f.obj[f.key] = f.clean(
      f.key === 'speed' && data.version !== 3 && data.global.speed != null
        ? Math.round(value * 10)
        : value,
    )
  }
  refresh()
}
function group(title, obj, keys, area) {
  const section = document.createElement('details')
  section.innerHTML = '<summary>' + title + '</summary>'
  $('#groups').append(section)
  for (const key of keys) {
    const original = obj[key],
      row = document.createElement('label'),
      menu = menus[key]
    const input = document.createElement(menu ? 'select' : 'input'),
      value = document.createElement('b')
    row.innerHTML = '<span>' + key.replace(/[A-Z]/g, (c) => ' ' + c.toLowerCase()) + '</span>'
    input.setAttribute('aria-label', key)
    row.append(input)
    const [min, max, step = 0.01] = limits[key] || [0, 3]
    if (menu) for (const v of menu) input.add(new Option(v, v))
    else if (typeof original === 'string') input.type = 'color'
    else if (typeof original === 'boolean' || /^show|^freeze/.test(key)) input.type = 'checkbox'
    else {
      Object.assign(input, { type: 'range', min, max, step })
      row.append(value)
    }
    const clean = (v) =>
      menu
        ? menu.includes(v)
          ? v
          : original
        : input.type === 'checkbox'
          ? Boolean(v)
          : input.type === 'color'
            ? /^#[0-9a-f]{6}$/i.test(v)
              ? v
              : original
            : Number.isFinite(+v)
              ? Math.min(max, Math.max(min, +v))
              : original
    const sync = () => {
      input.checked = !!obj[key]
      input.value = obj[key]
      value.textContent = obj[key]
    }
    input.oninput = () => {
      obj[key] = clean(input.type === 'checkbox' ? input.checked : input.value)
      if (key === 'ultra' && g.ultra) g.autoScale = false
      if (key === 'renderScale' || (key === 'autoScale' && g.autoScale)) g.ultra = false
      if (['ultra', 'renderScale', 'autoScale'].includes(key)) refresh()
      else sync()
    }
    fields.push({ key, original, obj, area, clean, sync, input, row })
    section.append(row)
  }
}
const sections = {
  Flight: 'range speed turnRate boostFov distortion reduced freeze seed',
  Layers: 'area sky starsOn middle near entity gallery outline',
  Plasma: 'entityColor entityGlow trail pulse',
  Foreground:
    'nearCount nearSize nearSpread nearGlow nearSpin showRock showCrystal showOrb showRing showJelly contrast dustSpeed',
  Landmarks:
    'midMotion midSize midGlow midCount midSpread showPuff showPlanet showBeacon showSpiral showHole showSun',
  Space: 'cloudThick cloudSpacing cloudRadius swirl cloudScale areaSize blend bgVoid bgBright',
  Optics: 'lens bloom renderScale steps autoScale fullClouds ultra',
}
for (const [title, keys] of Object.entries(sections)) group(title, g, keys.split(' '))
group('Gallery sizes', g, Object.keys(sizes))
for (const area of areas) group(area, state.areas[area], Object.keys(state.areas[area]), area)
refresh()

const startup = 'drifter.startup'
try {
  const saved = localStorage.getItem(startup)
  if (saved) apply(JSON.parse(saved))
} catch {
  $('output').textContent = 'Could not load startup settings. Using factory settings.'
}
action('Save startup', () => {
  localStorage.setItem(startup, JSON.stringify({ ...state, global: { ...g, freeze: false } }))
  $('output').textContent = 'Startup settings saved in this browser.'
})
action('Reset', () => apply(defaults))
action('Hard reset', () => {
  if (
    !window.confirm(
      'Restore factory settings and clear saved startup? Your five slots and named looks will stay.',
    )
  )
    return
  apply(defaults)
  localStorage.removeItem(startup)
  $('output').textContent = 'Factory settings restored.'
})
action('Aurora', () => apply({ global: { area: areas[1], bloom: 0.75 } }))
action('Quiet', () => apply({ global: { area: areas[2], nearCount: 5, reduced: true } }))
action(
  'Copy JSON',
  async () => {
    const t = $('textarea')
    t.value = JSON.stringify(state, null, 2)
    t.select()
    await navigator.clipboard.writeText(t.value)
  },
  $('#transfer'),
)
action('Load JSON', () => apply(JSON.parse($('textarea').value)), $('#transfer'))
