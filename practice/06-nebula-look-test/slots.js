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
    recall(i)
    notice('Look ' + i)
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
