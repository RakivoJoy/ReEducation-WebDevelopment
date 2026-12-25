import * as T from 'three'
import { factories } from './population.js'
import { flight } from './engine.js'
import { g } from './lab.js'
const globe = new T.SphereGeometry(1, 56, 40),
  rings = new T.RingGeometry(1.24, 1.94, 128),
  moon = new T.SphereGeometry(0.12, 16, 12)
const vertexShader = `varying vec3 p,n,eye;
void main(){
 p=position;n=normalMatrix*normal;
 vec4 mv=modelViewMatrix*vec4(position,1.);eye=-mv.xyz;
 gl_Position=projectionMatrix*mv;
}`
factories.Planet = () => {
  const root = new T.Group()
  const uniforms = { style: { value: 0 }, glow: { value: 1 } }
  const planet = new T.Mesh(
    globe,
    new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: `
 varying vec3 p,n,eye;uniform float style,glow;
 float hash(vec3 v){v=fract(v*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 float noiseAt(vec3 v){
 vec3 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
 vec3 a=vec3(1.,0.,0.);
 return mix(mix(mix(hash(i),hash(i+a),f.x),mix(hash(i+a.yxz),hash(i+a+a.yxz),f.x),f.y),
 mix(mix(hash(i+a.yzx),hash(i+a+a.yzx),f.x),mix(hash(i+a.yzx+a.yxz),hash(i+1.),f.x),f.y),f.z);
 }
 float field(vec3 v){
 // Fade noise octaves smaller than a pixel toward their mean.
 float footprint=length(fwidth(v));
 float f=0.,w=.52;for(int i=0;i<6;i++){
 f+=mix(noiseAt(v),.5,smoothstep(.45,1.6,footprint))*w;footprint*=2.15;v=v.yzx*2.15+.81;w*=.5;}return f;
 }
 void main(){
 vec3 N=normalize(n);float light=dot(N,normalize(vec3(-.84,.5,.18)));
 float rim=1.-abs(dot(N,normalize(eye)));
 float f=field(p*4.);
 vec3 col,air=vec3(.18,.56,1.);float fire=0.;
 if(style<.5){
 float bands=field(vec3(p.x*3.,p.y*26.+f*4.,p.z*3.));
 col=mix(vec3(.11,.055,.24),vec3(.94,.49,.28),smoothstep(.2,.8,bands));
 col=mix(col,vec3(1.,.79,.61),smoothstep(.48,.72,bands));
 }else if(style<1.5){
 col=mix(vec3(.016,.14,.42),vec3(.19,.42,.18),smoothstep(.48,.51,f));
 col=mix(col,vec3(.91),smoothstep(.53,.71,field(p*9.+f)));
 }else if(style<2.5){
 col=vec3(.06,.018,.01)*f;fire=exp(-abs(f-.51)*49.);air=vec3(1.,.28,.05);
 }else{col=vec3(.58,.47,.42)*f*f;air=vec3(.72,.58,.41);}
 col*=.028+1.6*max(0.,light);
 col+=glow*(air*pow(rim,3.)*(.25+max(0.,light))+vec3(2.,.28,.01)*fire);
 gl_FragColor=vec4(col+vec3(.002,.003,.012),1.);
 }`,
    }),
  )
  const disk = new T.Mesh(
    rings,
    new T.ShaderMaterial({
      vertexShader,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      fragmentShader: `
 varying vec3 p;
 void main(){
 float r=length(p);
 float width=fwidth(r);
 float a=.44+.13*sin(r*170.)*exp(-width*85.)+.11*sin(41.*r)*exp(-width*20.)+.06*sin(311.*r)*exp(-width*155.);
 if(r>1.63&&r<1.69)a*=.1;
 gl_FragColor=vec4(mix(vec3(.37,.23,.42),vec3(.98,.7,.53),a),a);
 }`,
    }),
  )
  disk.rotation.x = 1.28
  const satellite = new T.Mesh(moon, new T.MeshBasicMaterial({ color: 0xaba7c6 }))
  root.add(planet, disk, satellite)
  root.userData.tick = (phase) => {
    const t = flight.time * 0.055 + phase
    uniforms.style.value = Math.floor(phase) % 4
    uniforms.glow.value = g.midGlow
    planet.rotation.y = t
    root.rotation.z = 0.38 + Math.sin(phase) * 0.36
    disk.visible = uniforms.style.value === 0
    satellite.position.set(Math.cos(t) * 2.2, 0.35, Math.sin(t) * 2.2)
  }
  return root
}
