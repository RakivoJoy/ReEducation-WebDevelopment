import * as T from 'three'
import { canvas, renderer, camera, flight } from './engine.js'
import { palette } from './sky.js'
import { g } from './lab.js'
const hdr = new T.WebGLRenderTarget(1, 1, {
  type: T.HalfFloatType,
  samples: 4,
  minFilter: T.LinearMipmapLinearFilter,
  generateMipmaps: true,
})
const uniforms = {
  image: { value: hdr.texture },
  exposure: { value: 1 },
  bloom: { value: 0 },
  vignette: { value: 0 },
  saturation: { value: 1 },
  warp: { value: 0 },
  lens: { value: 1 },
}
const quad = new T.Mesh(
  new T.PlaneGeometry(2, 2),
  new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;uniform sampler2D image;uniform float exposure,bloom,vignette,saturation,warp,lens;
void main(){
 vec2 p=v-.5;
 float r=dot(p,p);
 vec2 uv=.5+p*(1.+warp*(r-.5));
 vec3 c=texture2D(image,uv).rgb;
 if(bloom>0.){
 vec3 blur=vec3(0.);
 vec2 texel=1./vec2(textureSize(image,0));
 for(int i=0;i<8;i++){
   float a=float(i)*.785398;
   vec2 offset=vec2(cos(a),sin(a))*texel;
   blur+=(textureLod(image,uv+offset*6.,3.).rgb*.6+textureLod(image,uv+offset*15.,4.).rgb*.4)/8.;
 }
 c+=max(vec3(0.),blur-.028)*bloom*lens;
 }
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation);
 c=max(vec3(.0),c*exposure*max(.15,1.-vignette*r*3.));
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 gl_FragColor=vec4(pow(c,vec3(.4545)),1.);
}`,
  }),
)
quad.frustumCulled = false
flight.begin = () => {
  hdr.setSize(canvas.width, canvas.height)
  renderer.setRenderTarget(hdr)
}
flight.finish = () => {
  renderer.setRenderTarget(null)
  for (const key of ['exposure', 'vignette', 'saturation']) uniforms[key].value = palette[key]
  uniforms.bloom.value = g.bloom
  uniforms.lens.value = g.lens
  uniforms.warp.value = g.reduced ? 0 : g.distortion * Math.min(1, flight.sl / 40)
  renderer.render(quad, camera)
}
