import * as T from 'three'
import { factories } from './population.js'
import { camera, flight, canvas } from './engine.js'
import { target } from './nebula.js'
import { g } from './lab.js'
factories.Hole = () => {
  const uniforms = {
    sky: { value: target.texture },
    screen: { value: new T.Vector2() },
    t: { value: 0 },
    power: { value: 1 },
    show: { value: true },
  }
  const obj = new T.Mesh(
    new T.PlaneGeometry(5, 5),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform vec2 screen;uniform sampler2D sky;uniform float t,power;uniform bool show;
 void main(){
 vec2 p=(v-.5)*5.;float r=length(p);
 if(r>2.45)discard;
 vec2 uv=gl_FragCoord.xy/screen;
 vec3 bg=show?texture2D(sky,uv-normalize(p)*.035/(r*r+.1)).rgb:vec3(0.);
 float y=p.y-.13*p.x;
 float disk=length(vec2(p.x,y*5.));
 float light=exp(-abs(r-.76)*29.)+.28*exp(-abs(r-.85)*5.);
 light+=exp(-abs(disk-1.42)*2.8)*(.7+.24*sin(disk*47.+t));
 vec3 col=bg+vec3(2.,.57,.14)*light*power;
 if(r<.71)col=vec3(.0003);
 gl_FragColor=vec4(col,1.-smoothstep(1.35,2.45,r));
 }`,
    }),
  )
  obj.userData.tick = () => {
    obj.quaternion.copy(camera.quaternion)
    uniforms.screen.value.set(canvas.width, canvas.height)
    uniforms.t.value = flight.time * 2
    uniforms.power.value = g.midGlow
    uniforms.show.value = g.sky && g.gallery === 'Flight'
  }
  return obj
}
