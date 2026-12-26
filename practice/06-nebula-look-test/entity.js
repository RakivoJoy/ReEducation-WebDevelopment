import * as T from 'three'
import { layers, updates, flight, camera } from './engine.js'
import { g } from './lab.js'
export const body = new T.Group()
layers.entity.add(body)
const uniforms = {
  color: { value: new T.Color() },
  time: { value: 0 },
  glow: { value: 1 },
  speed: { value: 0 },
  bend: { value: 0 },
  trail: { value: 1 },
}
const heart = new T.Mesh(
  new T.SphereGeometry(1, 48, 32),
  new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    vertexShader: `varying vec3 v;uniform float time;
 void main(){v=normal;float s=1.+.085*sin(position.y*7.+time*4.)*sin(position.x*5.-time*2.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position*s,1.);}`,
    fragmentShader: `varying vec3 v; uniform vec3 color; uniform float time,glow;
 void main(){
 float f=sin(v.y*14.+sin(v.x*6.+time*2.)*4.-time*5.);
 gl_FragColor=vec4((color*(1.3+f)+vec3(2.)*pow(max(v.z,0.),6.))*glow,1.);
 }`,
  }),
)
body.add(heart)
const veil = new T.Mesh(
  new T.PlaneGeometry(18, 18),
  new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: T.AdditiveBlending,
    vertexShader:
      'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform vec3 color;uniform float time,glow;
 void main(){
 vec2 p=(v-.5)*18.;float r=length(p),a=atan(p.y,p.x);
 float wave=sin(a*4.+time*3.+r*2.)*.18+cos(3.*a-time)*.15;
 float energy=exp(-r*.76)+.65*exp(-abs(r-1.42-wave)*12.)+.32*exp(-abs(r-1.87+wave)*17.);
 gl_FragColor=vec4(color*glow*energy,1.);
 }`,
  }),
)
body.add(veil)
const shape = new T.PlaneGeometry(1, 1, 1, 64)
for (let i = 0; i < 18; i++) {
  const ribbon = new T.Mesh(
    shape,
    new T.ShaderMaterial({
      uniforms: { ...uniforms, phase: { value: i * 2.4 } },
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `varying vec2 v;uniform float time,phase,trail,bend,speed;
 void main(){
 v=uv;float t=1.-uv.y;
 float a=phase+t*5.-time*1.6;
 float radius=.86+t*(2.5+1.4*sin(phase));
 float x=cos(a)*radius+sin(t*12.-time*3.+phase)*t*.8-bend*t*t*8.;
 float y=-t*(5.+speed*2.+3.*sin(phase*4.))*trail;
 float w=(.05+.19*pow(.5+.5*sin(phase*9.),2.))*(1.-t);
 vec3 p=vec3(x+position.x*w*3.,y+sin(a)*.5,t*6.+sin(a)*radius*.55);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
      fragmentShader: `varying vec2 v;uniform vec3 color;uniform float glow,phase;
 void main(){float w=pow(1.-abs(v.x*2.-1.),2.)*v.y;
 gl_FragColor=vec4(mix(color,vec3(.39,.17,1.),.38+.35*sin(phase))*w*glow*1.6,1.);}`,
    }),
  )
  ribbon.frustumCulled = false
  body.add(ribbon)
}
updates.push(() => {
  const t = flight.time
  uniforms.time.value = t
  uniforms.color.value.set(g.entityColor)
  uniforms.glow.value = g.entityGlow
  uniforms.speed.value = Math.min(3, flight.sl / 10)
  uniforms.trail.value = g.trail
  uniforms.bend.value = flight.bank || 0
  const pulse = 1 + Math.min(0.3, g.pulse) * Math.sin(t * 3)
  heart.scale.set(pulse, pulse + 0.08 * uniforms.speed.value, pulse)
  body.quaternion.copy(camera.quaternion)
  body.rotateZ(flight.bank || 0)
  body.position
    .set((flight.bank || 0) * 0.55, -0.8 + (flight.pitchLag || 0), -3)
    .applyQuaternion(camera.quaternion)
  body.scale.setScalar(0.115)
})
