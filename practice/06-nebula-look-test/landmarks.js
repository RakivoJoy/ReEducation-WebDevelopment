import * as T from 'three'
import { factories } from './population.js'
import { camera, flight } from './engine.js'
import { g } from './lab.js'
import { palette } from './sky.js'
const plane = new T.PlaneGeometry(4, 4)
for (const [kind, name] of ['Puff', 'Spiral', 'Beacon'].entries()) {
  factories[name] = () => {
    const uniforms = {
      t: { value: 0 },
      kind: { value: kind },
      color: { value: new T.Color() },
      power: { value: 1 },
    }
    const obj = new T.Mesh(
      plane,
      new T.ShaderMaterial({
        uniforms,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        vertexShader:
          'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 v;uniform float t,kind,power;uniform vec3 color;
 void main(){
 vec2 p=(v-.5)*4.;float r=length(p),a=atan(p.y,p.x);
 float glow;
 if(kind<.5){
 float w=sin(6.*p.x+t+cos(7.*p.y))+sin(p.y*8.+cos(p.x*13.));
 glow=exp(-r*r*1.65)*(.41+.16*w);
 }else if(kind<1.5){
 float arm=pow(.5+.5*sin(a*3.+log(.2+r)*11.+t),4.);
 glow=exp(-r*2.7)*(.32+2.*arm)+exp(-r*14.)*3.;
 }else{
 glow=exp(-abs(p.x)*55.-abs(p.y)*2.)+exp(-abs(abs(p.x)+abs(p.y)*.5-.26)*62.)+exp(-r*6.)*2.;
 }
 gl_FragColor=vec4((color+.14)*power*glow*(1.-smoothstep(1.1,2.,r)),1.);
 }`,
      }),
    )
    obj.userData.tick = (phase) => {
      obj.quaternion.copy(camera.quaternion)
      if (kind === 1) {
        obj.rotateZ(phase)
        obj.rotateX(0.95)
      }
      uniforms.t.value = flight.time * 0.25 + phase
      uniforms.power.value = g.midGlow
      uniforms.color.value.set(kind === 2 ? palette.neonA : palette.colorC)
    }
    return obj
  }
}
