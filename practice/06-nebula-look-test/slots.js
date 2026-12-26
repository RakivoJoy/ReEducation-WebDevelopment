import { fields, action, state, apply, $, g, panel, refresh } from './lab.js'
import { flight } from './engine.js'
const name = document.createElement('input'),
  list = document.createElement('select')
name.type = 'text'
name.placeholder = 'Name this look'
name.setAttribute('aria-label', 'Look name')
list.setAttribute('aria-label', 'Saved looks')
$('#tools').append(document.createElement('br'), name)
const key = 'drifter.looks.1'
function read() {
  return JSON.parse(localStorage.getItem(key) || '{}')
}
function options() {
  list.replaceChildren()
  for (const n of Object.keys(read())) list.add(new Option(n, n))
}
function save(n) {
  localStorage.setItem(key, JSON.stringify({ ...read(), [n]: state }))
  options()
  list.value = n
}
action('Save', () => save(name.value.trim() || 'Custom'))
$('#tools').append(list)
action('Recall', () => {
  if (list.value) apply(read()[list.value])
})
const slots = ['A', 'B', '3', '4', '5']
const starters = {
  3: {
    name: 'Frozen Silence',
    global: {
      area: 'Deep void',
      nearCount: 6,
      midMotion: 0.03,
      dustSpeed: 0.05,
      outline: 'Rim',
      entityColor: '#cbfaff',
    },
    palette: { colorA: '#071a38', colorB: '#24678d', colorC: '#ccfaff', density: 0.65, stars: 2.3 },
  },
  4: {
    name: 'Bioluminescent Reef',
    global: {
      area: 'Neon reef',
      nearCount: 17,
      midMotion: 0.09,
      dustSpeed: 0.18,
      nearGlow: 1.45,
      entityColor: '#62ffbd',
    },
    palette: {
      colorA: '#093150',
      colorB: '#047d80',
      colorC: '#a2ffdc',
      neon: 0.19,
      neonA: '#34ffce',
      neonB: '#ef76ff',
    },
  },
  5: {
    name: 'Ember Storm',
    global: {
      area: 'Ember belt',
      nearCount: 25,
      midMotion: 0.28,
      dustSpeed: 0.78,
      nearSpin: 0.9,
      outline: 'Ink',
      entityColor: '#ffd796',
    },
    palette: { density: 1.8, dust: 1.6, stars: 0.5, colorB: '#dd411b', colorC: '#ffc675' },
  },
}
let timer
function notice(text) {
  $('#notice').textContent = text
  clearTimeout(timer)
  timer = setTimeout(() => {
    $('#notice').textContent = ''
  }, 2500)
}
function recall(i) {
  const look = read()[slots[i - 1]]
  const starter = starters[i]
  if (!look && starter) {
    const {
      ultra,
      renderScale,
      autoScale,
      fullClouds,
      steps,
      speed,
      range,
      freeze,
      seed,
      reduced,
      turnRate,
    } = g
    apply({
      version: 3,
      global: {
        ...starter.global,
        ultra,
        renderScale,
        autoScale,
        fullClouds,
        steps,
        speed,
        range,
        freeze,
        seed,
        reduced,
        turnRate,
      },
      areas: { [starter.global.area]: starter.palette },
    })
    return starter.name
  }
  if (!look) throw Error('Empty slot. Use Look lab → Set ' + i)
  const { speed, range, freeze, seed, reduced, turnRate } = g
  apply(look)
  Object.assign(g, { speed, range, freeze, seed, reduced, turnRate })
  refresh()
}
slots.forEach((slot, index) => {
  const i = index + 1
  action('Set ' + i, () => save(slot))
  action('Load ' + i, () => recall(i))
})
window.addEventListener('keydown', (e) => {
  if (
    flight.route ||
    e.repeat ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    !panel.hidden ||
    !/^Digit[1-5]$/.test(e.code)
  )
    return
  const i = Number(e.code.at(-1))
  try {
    notice(recall(i) || 'Look ' + i)
  } catch (error) {
    notice(error.message)
  }
})
action('Diff 1/2', () => {
  const { A, B } = read()
  if (!A || !B) throw Error('Set both slots first')
  const differences = []
  for (const { key, area } of fields) {
    const a = (area ? A.areas?.[area] : A.global)?.[key],
      b = (area ? B.areas?.[area] : B.global)?.[key]
    if (a !== b) differences.push((area || 'Global') + ' ' + key + ' ' + a + ' → ' + b)
  }
  $('output').style.whiteSpace = 'pre-line'
  $('output').textContent = differences.join('\n') || 'Identical'
})
try {
  options()
} catch {
  $('output').textContent = 'Local storage unavailable'
}
