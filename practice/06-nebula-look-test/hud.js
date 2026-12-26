import { flight, updates, camera } from './engine.js'
import { environment } from './space.js'
import { visible } from './population.js'
import { $, g, panel } from './lab.js'
import './hud.css'
const hud = document.createElement('section')
hud.id = 'hud'
hud.setAttribute('aria-label', 'Flight instruments')
hud.innerHTML = `<header><svg width="37" height="42" viewBox="0 0 40 44" fill="none" stroke="currentColor"><path d="M20 2Q21 20 38 22Q21 24 20 42Q19 24 2 22Q19 20 20 2Z"/><ellipse cx="20" cy="22" rx="8" ry="19" transform="rotate(42 20 22)"/></svg><div><strong>NEBULA DRIFTER</strong><small id="region"></small><small id="fps"></small></div></header>
<div id="reticle"></div><div id="course"></div><div id="target"></div>
<div id="instrument"><small id="mode"></small><span id="velocity"></span> Sublight Speed<div id="meter"><div></div></div></div>
<div id="hint">Point to steer　 ·　 Scroll for speed　 ·　 R for mode　 ·　 Hold to boost　 ·　 T for settings</div>`
$('main').append(hud)
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyG' && panel.hidden && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) {
    hud.hidden = !hud.hidden
    $('#open').hidden = $('#help').hidden = hud.hidden
  }
})
/** Show rounded surface clearance in scene units for the current visible target. */
export function targetLabel(object) {
  return object
    ? object.type + ' · D: ' + Math.max(0, Math.round(object.distance - object.radius))
    : ''
}
updates.push(() => {
  $('#instrument').hidden = g.gallery !== 'Flight'
  const aim = flight.aim.clone().applyQuaternion(camera.quaternion.clone().invert())
  const size = (innerHeight * 0.5) / Math.tan((camera.fov * Math.PI) / 360)
  const distance = Math.min(size * 0.4, (size * Math.hypot(aim.x, aim.y)) / Math.max(0.1, -aim.z))
  $('#course').style.cssText =
    'width:' +
    distance +
    'px;transform:rotate(' +
    Math.atan2(-aim.y, aim.x) +
    'rad);opacity:' +
    (distance > 8 ? 1 : 0)
  $('#region').textContent = environment.name
  $('#velocity').textContent = Math.round(flight.sl)
  $('#mode').textContent = g.freeze
    ? 'Frozen'
    : !panel.hidden
      ? 'Hover'
      : flight.route
        ? 'Autopilot'
        : flight.boost
          ? 'Boost'
          : g.range
  $('#meter div').style.width =
    Math.min(100, (flight.sl * 100) / (!flight.route && g.range === 'Cruise' ? 10 : 99)) + '%'
  $('#target').textContent =
    g.gallery !== 'Flight'
      ? g.gallery
      : targetLabel(
          visible.find((o) => o.id === flight.target) ??
            visible.find((o) => o.facing > 0.998 && o.fade > 0.5),
        )
})
