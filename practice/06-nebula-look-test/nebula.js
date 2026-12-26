import * as T from 'three'
import { layers, updates, renderer, canvas, camera, flight } from './engine.js'
import { g } from './lab.js'
import { palette } from './sky.js'
import { environment } from './space.js'
let n = 42
const noise = new T.Data3DTexture(
  Uint8Array.from({ length: 64 ** 3 }, () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n >>> 24
  }),
  64,
  64,
  64,
)
noise.format = T.RedFormat
noise.minFilter = noise.magFilter = T.LinearFilter
noise.wrapS = noise.wrapT = noise.wrapR = T.RepeatWrapping
noise.needsUpdate = true
export const target = new T.WebGLRenderTarget(1, 1, { depthBuffer: false, type: T.HalfFloatType })
const uniforms = {
  regions: { value: new T.Vector4() },
  tex: { value: noise },
  rot: { value: new T.Matrix3() },
  screen: { value: new T.Vector2() },
  localEye: { value: environment.offset },
}
for (const k of ['colorA', 'colorB', 'colorC', 'neonA', 'neonB'])
  uniforms[k] = { value: new T.Color() }
for (const k of [
  'seed',
  'bgBright',
  'bgVoid',
  'swirl',
  'steps',
  'cloudThick',
  'cloudRadius',
  'cloudScale',
  'density',
  'detail',
  'voidAmount',
  'neon',
  'lanes',
  'edgeSharp',
])
  uniforms[k] = { value: 0 }
const vertexShader = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}'
const shader = new T.ShaderMaterial({
  uniforms,
  vertexShader,
  depthTest: false,
  depthWrite: false,
  fragmentShader: `
precision highp sampler3D;
uniform vec4 regions;
uniform sampler3D tex; uniform mat3 rot;uniform vec2 screen;
uniform vec3 colorA,colorB,colorC,neonA,neonB,localEye;
uniform float seed,bgBright,bgVoid,swirl,steps,cloudThick,cloudRadius,cloudScale,density,detail,voidAmount,neon,lanes,edgeSharp;
varying vec2 v;
float noiseAt(vec3 p){return texture(tex,p/64.).r;}
float field(vec3 p){
 float a=0.;float w=.51;
 for(int i=0;i<7;i++){
 a+=noiseAt(p)*w;p=p.yzx*2.08+13.3;w*=.5;
 }return a;
}
void main(){
 vec3 d=rot*normalize(vec3((v*2.-1.)*screen,-1.));
 vec3 q=d*3.1+vec3(fract(seed*.017)*14.,4.7,1.9);
 float warp=field(q*.83)-.5;
 float band=abs(d.y-.34*d.x+.06+warp*.85*swirl);
 // Reef arcs, diffuse strata, turbulent filaments and a narrow debris plane.
 band=mix(band,abs(length(d.xy)-.56+warp*.45),regions.x);
 band=mix(band,abs(d.y+warp*.28)*.52,regions.y);
 band=mix(band,abs(warp)*.45,regions.z);
 band=mix(band,abs(d.y+.23*d.x+warp*.14)*2.6,regions.w);
 float cloud=field(q*1.6+warp*swirl*2.6);
 float ridge=field(q*3.5+cloud*3.7);
 float mist=exp(-band*(3.+voidAmount))*smoothstep(.21-.12*regions.z,.76-.05*regions.z,cloud);
 float filament=exp(-abs(ridge-.52)*(12.+detail*8.));
 float light=mist*mist*3.4*density*exp(-max(0.,.49-ridge)*lanes*10.);
 light*=pow(max(.01,cloud*1.8),bgVoid*2.);
 vec3 col=mix(colorA,colorB,smoothstep(.31,.67,noiseAt(q+warp)));
 col=mix(col,colorC,clamp(filament*cloud*.85+light*.13,0.,.95));
 vec3 result=vec3(.0015,.002,.009)+bgBright*(col*light*.54+colorA*mist*.085);
 result+=mix(neonA,neonB,cloud)*neon*mist*exp(-abs(ridge-.52)*edgeSharp);
 result*=.23+.77*dot(regions,vec4(1.,.9,1.35,1.));
 result+=colorC*regions.z*filament*mist*.38*bgBright;
 float radius=max(1.,cloudRadius);
 vec3 eye=localEye/radius;
 float b=dot(eye,d),disc=b*b-dot(eye,eye)+1.;
 if(disc>0. && b<sqrt(disc)){
 float start=max(0.,-b-sqrt(disc)),stride=2.*sqrt(disc)/steps;
 float fog=0.;
 for(int i=0;i<48;i++){
 if(float(i)>=steps)break;
 vec3 p=eye+d*(start+(float(i)+.5)*stride);
 float f=noiseAt(p*5.*cloudScale+20.)*.7+noiseAt(p*12.+7.)*.3;
 fog+=max(0.,1.-dot(p,p))*smoothstep(.3,.78,f)*stride;
 }
 result+=mix(colorB,colorC,cloud)*fog*cloudThick*.63;
 }
 gl_FragColor=vec4(result,1.);
}`,
})
const quad = new T.PlaneGeometry(2, 2),
  pass = new T.Mesh(quad, shader)
const backdrop = new T.Mesh(
  quad,
  new T.ShaderMaterial({
    vertexShader,
    uniforms: { image: { value: target.texture } },
    fragmentShader:
      'uniform sampler2D image;varying vec2 v;void main(){gl_FragColor=texture2D(image,v);}',
    depthTest: false,
    depthWrite: false,
  }),
)
pass.frustumCulled = backdrop.frustumCulled = false
backdrop.renderOrder = -99
layers.sky.add(backdrop)
updates.push(() => {
  if (!g.sky || g.gallery !== 'Flight') return
  uniforms.regions.value.fromArray(environment.weights, 1)
  const divisor = g.fullClouds ? 1 : 2
  target.setSize(Math.ceil(canvas.width / divisor), Math.ceil(canvas.height / divisor))
  uniforms.rot.value.setFromMatrix4(new T.Matrix4().makeRotationFromQuaternion(camera.quaternion))
  uniforms.screen.value.set(camera.aspect, 1).multiplyScalar(Math.tan((camera.fov * Math.PI) / 360))
  for (const [key, u] of Object.entries(uniforms)) {
    const value = palette[key] ?? g[key]
    if (typeof value === 'string') u.value.set(value)
    else if (typeof value === 'number') u.value = value
  }
  // Fade before the nearest repeating volume changes cells.
  uniforms.cloudThick.value *=
    1 -
    T.MathUtils.smoothstep(
      Math.max(...environment.offset.toArray().map(Math.abs)) / g.cloudSpacing,
      0.36,
      0.5,
    )
  flight.steps = uniforms.steps.value = Math.max(4, Math.round(g.steps * (flight.stepScale || 1)))
  renderer.setRenderTarget(target)
  renderer.render(pass, camera)
  renderer.setRenderTarget(null)
})
