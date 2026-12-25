import { $, areas, g, action, refresh, panel } from './lab.js'
import { flight, camera, updates } from './engine.js'
import { visible, updatePopulation } from './population.js'
import { phaseAt, updateEnvironment } from './space.js'
import { MathUtils } from 'three'

const destination = $('#destination')
for (const name of areas) destination.add(new Option(name, name))
destination.selectedIndex = 1

// Move along the negative Z axis to the next occurrence of the chosen region.
function destinationPoint(name) {
  const index = areas.indexOf(name)
  if (index < 0) throw Error('Choose a destination first.')
  const point = flight.position.clone()
  const delta = MathUtils.euclideanModulo(index + 0.1 - phaseAt(point), areas.length)
  point.z -= (delta < 0.01 ? areas.length : delta) * g.areaSize * 4
  return point
}
// Probe the actual seeded population before committing a jump. Each retry
// advances a full cycle, preserving the destination and current heading.
function teleport() {
  const point = destinationPoint(destination.value)
  const previous = flight.position.clone()
  const { area, gallery } = g
  g.area = 'Travel'
  g.gallery = 'Flight'
  let clear = false
  try {
    for (let i = 0; i < 12; i++) {
      flight.position.copy(point)
      updateEnvironment()
      updatePopulation()
      clear = !visible.some(
        (o) =>
          ['Planet', 'Rock', 'Crystal', 'Hole', 'Sun'].includes(o.type) &&
          o.distance < o.radius * 2.5 + 2,
      )
      if (clear) break
      point.z -= areas.length * g.areaSize * 4
    }
    if (!clear) throw Error('No clear landing. Try another destination.')
  } finally {
    if (!clear) {
      Object.assign(g, { area, gallery })
      flight.position.copy(previous)
      updateEnvironment()
      updatePopulation()
    }
  }
  depart()
}
function depart() {
  flight.route = null
  $('#journey').hidden = true
  $('#arrival').textContent = ''
  if (!panel.hidden) $('#close').click()
  Object.assign(g, { area: 'Travel', gallery: 'Flight', freeze: false, range: 'Cruise', speed: 0 })
  Object.assign(flight, { restored: true, boost: false, sl: 0, target: null })
  refresh()
}
function stop(message) {
  if (!flight.route) return
  flight.route = null
  flight.sl = 0
  flight.boost = false
  flight.restored = true
  $('#journey').hidden = true
  $('#region').textContent = message
  $('#arrival').textContent = message
  clearTimeout(flight.arrivalTimer)
  flight.arrivalTimer = setTimeout(() => {
    $('#arrival').textContent = ''
  }, 2600)
}
action(
  'Travel',
  () => {
    const name = destination.value
    const point = destinationPoint(name)
    depart()
    flight.route = { name, point }
    $('#journey').hidden = false
  },
  $('#navigation'),
)
action('Teleport', teleport, $('#navigation'))
$('#cancel').onclick = () => stop('Flight cancelled')
$('#open').addEventListener('click', () => stop('Flight cancelled'))
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyX' && panel.hidden) stop('Flight cancelled')
})
updates.unshift(() => {
  if (!flight.route) return
  if (!panel.hidden || g.gallery !== 'Flight' || g.area !== 'Travel')
    return stop('Flight cancelled')
  const { name, point } = flight.route
  const distance = point.distanceTo(flight.position)
  $('#remaining').textContent = name + ' · ' + Math.ceil(distance) + ' units'
  if (distance < 1) stop('Arrived · ' + name)
})
flight.pilot = (dt) => {
  const ray = flight.route.point.clone().sub(flight.position)
  const distance = ray.length()
  flight.aim.copy(ray).normalize()
  const alignment = camera.getWorldDirection(ray).dot(flight.aim)
  const speed = Math.min(65, distance * 2) * MathUtils.smoothstep(alignment, 0.75, 0.98)
  flight.sl = MathUtils.damp(flight.sl, speed, 6, dt)
  if (alignment > 0.75) {
    const factor = flight.approach(ray)
    flight.position.addScaledVector(ray, Math.min(distance, flight.sl * factor * dt * 0.9))
  }
}
