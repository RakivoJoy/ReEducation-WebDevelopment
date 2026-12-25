import './lab.js'
import * as T from 'three'
const canvas = document.querySelector('canvas')
const renderer = new T.WebGLRenderer({ canvas, antialias: true })
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(70, 1, 0.05, 5000)
scene.background = new T.Color(0x030619)
function resize() {
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth, innerHeight)
}
resize()
window.addEventListener('resize', resize)
renderer.setAnimationLoop(() => renderer.render(scene, camera))
