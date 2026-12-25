import * as T from 'three'
import { layers, updates, flight } from './engine.js'
import { g, state, areas } from './lab.js'
export const palette = { ...state.areas[areas[0]] }
const geometry = new T.BufferGeometry(),
  positions = [],
  data = []
let seed = 197
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
for (let i = 0; i < 19000; i++) {
  const a = random() * Math.PI * 2,
    y = i < 10000 ? random() * 2 - 1 : (random() + random() + random() - 1.5) * 0.24
  const r = Math.sqrt(1 - y * y)
  positions.push(r * Math.cos(a), y, r * Math.sin(a))
  data.push(random(), random(), random())
}
geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
geometry.setAttribute('info', new T.Float32BufferAttribute(data, 3))
const material = new T.ShaderMaterial({
  transparent: true,
  blending: T.AdditiveBlending,
  depthWrite: false,
  uniforms: { amount: { value: 1 }, spikes: { value: 1 }, ratio: { value: 1 } },
  vertexShader: `attribute vec3 info; varying vec3 v;uniform float amount,ratio;
void main(){
 v=info;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position*1500.,1.);
 gl_PointSize=(1.35+pow(v.x,14.)*3.+pow(v.x,120.)*14.)*ratio;
 if(v.z>amount*.48)gl_Position=vec4(3.,3.,3.,1.);
}`,
  fragmentShader: `varying vec3 v;uniform float spikes;
void main(){
 vec2 p=abs(gl_PointCoord-.5)*2.;float r=length(p);
 vec3 c=mix(vec3(.32,.54,1.),vec3(1.,.75,.51),v.y);
 float big=pow(v.x,120.);
 float shine=exp(-r*r*(4.+50.*big))+.13*exp(-r*3.)+big*spikes*exp(-min(p.x,p.y)*38.-r*3.);
 gl_FragColor=vec4(c*(.25+v.x*v.x*1.1+big*2.)*shine*(1.-smoothstep(.48,1.,r)),1.);
}`,
})
const stars = new T.Points(geometry, material)
stars.frustumCulled = false
stars.rotation.z = 0.33
stars.rotation.x = 0.1
layers.sky.add(stars)
updates.push(() => {
  stars.visible = g.starsOn
  stars.rotation.y = g.seed * 0.01
  material.uniforms.amount.value = palette.stars
  material.uniforms.spikes.value = palette.spikes
  material.uniforms.ratio.value = Math.min(1.5, devicePixelRatio) * g.renderScale * flight.scale
})
