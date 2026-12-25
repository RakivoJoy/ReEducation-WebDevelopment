import * as T from 'three'
import { layers, flight, updates, camera } from './engine.js'
import { g } from './lab.js'
import { factories } from './population.js'
function sun() {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { time: { value: 0 }, glow: { value: 1 } },
    vertexShader:
      'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 v;uniform float time,glow;
 void main(){
 vec2 p=(v-.5)*8.;float r=length(p),a=atan(p.y,p.x);
 float fire=sin(a*17.+time+sin(a*11.-time)*2.)*.05+sin(a*39.)*.02;
 float surface=1.+.38*sin(27.*p.y+time+sin(21.*p.x+time)*2.);
 float shine=r<1.?surface*3.:exp(-(r-1.)*(6.+fire*26.))+exp(-(r-1.)*1.6)*.32;
 shine+=.11*exp(-abs(p.y)*42.);
 gl_FragColor=vec4(vec3(1.,.51,.19)*shine*glow*(1.-smoothstep(3.,4.,r)),1.);
 }`,
  })
  const mesh = new T.Mesh(new T.PlaneGeometry(8, 8), material)
  mesh.userData.tick = () => {
    mesh.quaternion.copy(camera.quaternion)
    material.uniforms.time.value = flight.time
    material.uniforms.glow.value = g.midGlow
  }
  return mesh
}
factories.Sun = sun
const distant = sun()
layers.sky.add(distant)
distant.position.set(-390, 182, -950)
updates.push(() => {
  distant.visible = !!g.showSun
  distant.scale.setScalar(23 * g.sunSize)
  distant.userData.tick()
})
