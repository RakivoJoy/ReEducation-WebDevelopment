import * as T from 'three'
import { g, $, action, refresh } from './lab.js'
export const canvas = $('canvas'),
  renderer = new T.WebGLRenderer({ canvas, antialias: true }),
  camera = new T.PerspectiveCamera(70, 1, 0.03, 5000)
export const layers = {},
  updates = [],
  after = [],
  flight = { position: new T.Vector3(), time: 0, sl: 0, paused: false, fps: 60, scale: 1 }
for (const name of ['sky', 'middle', 'near', 'entity']) layers[name] = new T.Scene()
renderer.autoClear = false
renderer.info.autoReset = false
if (location.search && new URLSearchParams(location.search).has('seed')) {
  const s = new URLSearchParams(location.search).get('seed')
  g.seed = Number.isFinite(+s)
    ? +s
    : [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100000, 0)
  refresh()
}
const debug = document.createElement('pre')
debug.hidden = true
debug.id = 'profile'
$('main').append(debug)
action('Stats', () => (debug.hidden = !debug.hidden))
export function fpsBand(fps) {
  return fps >= 55 ? 'smooth' : fps >= 30 ? 'slow' : 'low'
}
/** Keep the viewport aspect ratio within a UHD pixel budget and GPU limits. */
export function ultraRatio(width, height, limit) {
  return Math.min(Math.sqrt((3840 * 2160) / (width * height)), limit / Math.max(width, height))
}
let limit
const costs = {}
let frames = 0,
  last = 0,
  stamp = 0
/** Advance the simulation separately from the wall clock used for profiling. */
export function frame(now) {
  const elapsed = (now - last) / 1000
  last = now
  const dt = flight.paused || g.freeze ? 0 : Math.min(0.06, elapsed)
  frames++
  camera.aspect = innerWidth / innerHeight
  if (g.ultra && !limit) {
    const gl = renderer.getContext()
    limit = Math.min(
      renderer.capabilities.maxTextureSize,
      gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
      ...gl.getParameter(gl.MAX_VIEWPORT_DIMS),
    )
  }
  const ratio = g.ultra
    ? ultraRatio(innerWidth, innerHeight, limit)
    : Math.min(
        2,
        devicePixelRatio * g.renderScale * flight.scale,
        Math.max(1, Math.sqrt(9000000 / (innerWidth * innerHeight))),
      )
  if (
    canvas.width !== Math.floor(innerWidth * ratio) ||
    canvas.height !== Math.floor(innerHeight * ratio)
  ) {
    renderer.setPixelRatio(ratio)
    renderer.setSize(innerWidth, innerHeight, false)
  }
  flight.pixelRatio = ratio
  flight.time += dt * (g.reduced ? 0.3 : 1)
  for (const fn of updates) fn(dt)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  for (const key in costs) delete costs[key]
  renderer.info.reset()
  flight.begin()
  renderer.clear()
  for (const [name, scene] of Object.entries(layers))
    if (g.gallery === 'Flight' ? g[name] : name === 'near' || name === 'middle') {
      const start = performance.now(),
        calls = renderer.info.render.calls
      if (name === 'near') renderer.clearDepth()
      renderer.render(scene, camera)
      costs[name] =
        name +
        ' ' +
        (performance.now() - start).toFixed(2) +
        ' ms / ' +
        (renderer.info.render.calls - calls) +
        ' calls'
    }
  flight.finish()
  for (const fn of after) fn()
  if (now - stamp > 300) {
    flight.fps = (frames * 1000) / (now - stamp)
    frames = 0
    stamp = now
    const { calls, triangles } = renderer.info.render
    const fps = Math.round(flight.fps)
    const counter = $('#fps')
    counter.dataset.band = debug.dataset.band = fpsBand(fps)
    counter.textContent =
      fps +
      ' FPS' +
      (g.ultra && ratio < ultraRatio(innerWidth, innerHeight, Infinity) ? ' · Ultra limited' : '')
    debug.textContent = [
      canvas.width + ' × ' + canvas.height + ' · ' + (flight.steps ?? 0) + ' cloud steps',
      'CPU submission',
      ...Object.values(costs),
      Math.round(flight.fps) + ' fps · ' + (1000 / flight.fps).toFixed(1) + ' ms',
      calls + ' calls · ' + triangles + ' triangles',
      'XYZ ' + flight.position.toArray().map(Math.round).join(' ') + ' · seed ' + g.seed,
    ].join('\n')
  }
}
