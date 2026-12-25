import { fields, action, state, apply, $ } from './lab.js'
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
for (const n of ['A', 'B']) {
  action('Set ' + n, () => save(n))
  action(n, () => {
    if (!read()[n]) throw Error('Set ' + n + ' first')
    apply(read()[n])
  })
}
action('Diff A/B', () => {
  const { A, B } = read()
  if (!A || !B) throw Error('Set both slots first')
  const differences = []
  for (const { key, area } of fields) {
    const a = (area ? A.areas[area] : A.global)[key],
      b = (area ? B.areas[area] : B.global)[key]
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
