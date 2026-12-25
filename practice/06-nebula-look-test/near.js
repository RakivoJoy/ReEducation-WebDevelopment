import * as T from 'three'
import { factories } from './population.js'
import { flight, updates } from './engine.js'
import { g } from './lab.js'
import { palette } from './sky.js'
const uniforms = { rim: { value: 1 }, power: { value: 1 }, clock: { value: 0 } }
export const border = new T.MeshBasicMaterial({ side: T.BackSide })
export const sphere = new T.SphereGeometry(1, 32, 24),
  stone = new T.IcosahedronGeometry(1, 1)
const pos = stone.attributes.position
for (let i = 0; i < pos.count; i++) {
  const v = new T.Vector3().fromBufferAttribute(pos, i)
  v.multiplyScalar(0.95 + 0.16 * Math.sin(v.x * 12 + v.y * 7 + v.z * 11))
  pos.setXYZ(i, v.x, v.y * 0.72, v.z * 0.85)
}
stone.computeVertexNormals()
const shapes = {
  Rock: stone,
  Orb: sphere,
  Ring: new T.TorusGeometry(0.92, 0.094, 12, 56),
  Crystal: new T.OctahedronGeometry(1),
  Jelly: new T.SphereGeometry(0.83, 32, 16, 0, Math.PI * 2, 0, 1.8),
}
const colors = { Rock: 0xb8a5da, Orb: 0xff9f48, Ring: 0xffcc88, Crystal: 0x50eaff, Jelly: 0xff76c8 }
updates.push(() => {
  uniforms.rim.value = ['Rim', 'Adaptive'].includes(g.outline) ? g.contrast : 0
  uniforms.power.value = g.nearGlow
  uniforms.clock.value = flight.time
  border.color
    .set(g.outline === 'Halo' ? palette.neonA : 0x050320)
    .multiplyScalar(g.outline === 'Halo' ? 3 : 1)
})
for (const [type, geo] of Object.entries(shapes)) {
  const material = new T.ShaderMaterial({
    uniforms: {
      ...uniforms,
      tint: { value: new T.Color(colors[type]) },
      rock: { value: type === 'Rock' ? 1 : 0 },
    },
    vertexShader: `varying vec3 n,p,eye;
 void main(){p=position;n=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);eye=-mv.xyz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec3 n,p,eye;uniform vec3 tint;uniform float rock,rim,power,clock;
 void main(){
 vec3 N=normalize(n);float f=1.-abs(dot(N,normalize(eye)));
 float sun=max(0.,dot(N,normalize(vec3(-.6,.7,.25))));
 float stripes=pow(.5+.5*sin(p.y*18.+sin(p.x*7.+clock)*2.+clock),6.);
 vec3 c=tint*(.06+sun*.7+power*(.25+stripes*.8+f*f)*(1.-rock));
 c+=pow(f,2.)*rim*(.7+tint)*power;
 gl_FragColor=vec4(c,1.);
 }`,
  })
  factories[type] = () => {
    const root = new T.Group(),
      body = new T.Mesh(geo, material),
      edge = new T.Mesh(geo, border)
    root.add(body)
    body.add(edge)
    if (type === 'Crystal') body.scale.set(0.55, 1.32, 0.55)
    if (type === 'Orb' || type === 'Ring') {
      const arc = new T.Mesh(new T.TorusGeometry(1.19, 0.015, 6, 56), material)
      arc.rotation.x = type === 'Orb' ? 1.1 : 0.25
      root.add(arc)
    }
    if (type === 'Jelly')
      for (let i = 0; i < 8; i++) {
        const path = new T.CatmullRomCurve3(
          Array.from(
            { length: 12 },
            (_, k) =>
              new T.Vector3(
                0.55 * Math.cos(i * 0.79) + 0.13 * Math.sin(k * 0.7 + i),
                -0.12 - k * (0.11 + 0.045 * Math.sin(i)),
                0.54 * Math.sin(i * 0.79),
              ),
          ),
        )
        root.add(new T.Mesh(new T.TubeGeometry(path, 24, 0.024, 5), material))
      }
    root.userData.tick = (phase) => {
      const a = phase + flight.time * g.nearSpin
      root.rotation.set(
        type === 'Jelly' ? 0.12 : Math.sin(a * 0.41) * 0.6,
        type === 'Ring' ? 0.5 * Math.sin(a) : a,
        type === 'Jelly' ? 0.16 * Math.sin(a) : a * 0.23,
      )
      edge.visible = ['Adaptive', 'Ink', 'Halo'].includes(g.outline)
      edge.scale.setScalar(
        1 +
          (type === 'Ring' ? 0.027 : 0.06) *
            g.contrast *
            (g.outline === 'Adaptive' ? 1 + palette.exposure * 0.5 : 1),
      )
    }
    return root
  }
}
