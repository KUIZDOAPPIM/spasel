// Fungsi asas: hingar, tetulang masa, pembina geometri berlapis masa, bahan tersuai
import * as T from 'three';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,k)=>a+(b-a)*k;
export const ss=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
export const win=(t,a,b,f=.6)=>ss(a,a+f,t)*(1-ss(b-f,b,t));
export function rngOf(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
 return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)}
export const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let k=0;k<o;k++){s+=a*noise(x,y);x=x*2.03+17.1;y=y*2.03+9.2;a*=.5}return s};
// kunci masa -> nilai licin (Hermite Catmull-Rom tak seragam)
export function track(keys){return t=>{const n=keys.length;if(t<=keys[0][0])return keys[0].slice(1);if(t>=keys[n-1][0])return keys[n-1].slice(1);
 let i=0;while(t>keys[i+1][0])i++;const p1=keys[i],p2=keys[i+1],p0=keys[Math.max(0,i-1)],p3=keys[Math.min(n-1,i+2)],d=p2[0]-p1[0],u=(t-p1[0])/d,u2=u*u,u3=u2*u,o=[];
 for(let k=1;k<p1.length;k++){const m1=i===0?0:(p2[k]-p0[k])/(p2[0]-p0[0])*d,m2=i+2>=n?0:(p3[k]-p1[k])/(p3[0]-p1[0])*d;o.push((2*u3-3*u2+1)*p1[k]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*p2[k]+(u3-u2)*m2)}return o}}
export const lin=keys=>t=>{if(t<=keys[0][0])return keys[0][1];for(let i=0;i<keys.length-1;i++)if(t<keys[i+1][0])return mix(keys[i][1],keys[i+1][1],(t-keys[i][0])/(keys[i+1][0]-keys[i][0]));return keys[keys.length-1][1]};

export const U={clock:{value:1000},time:{value:0},J:{value:0},soil:{value:0}};
const NOISE=`float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
`;
export {NOISE};
// tambah kod pada bahan three.js
export function patch(m,{v='',vh='',f='',fh='',noflip=false}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uClock:U.clock,uTime:U.time,uJ:U.J,uSoil:U.soil});
 s.vertexShader='uniform float uClock,uTime;varying vec3 vWP;varying vec3 vWN;\n'+vh+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 ${v}
 {vec4 q=vec4(transformed,1.);vec3 nn=vec3(0.,1.,0.);
 #ifndef DEPTH_ONLY
 nn=normal;
 #endif
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;nn=mat3(instanceMatrix)*nn;
 #endif
 vWP=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*nn);}`);
 if(m.isMeshDepthMaterial)s.vertexShader='#define DEPTH_ONLY\n'+s.vertexShader;
 s.fragmentShader='uniform float uClock,uTime,uJ,uSoil;varying vec3 vWP;varying vec3 vWN;\n'+NOISE+fh+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+f);
 if(noflip)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'));
 };m.customProgramCacheKey=()=>v+vh+f+fh+noflip;return m}

const PV='attribute vec2 aPT;attribute vec3 aPiv;\n', PB=`float k0=clamp((uClock-aPT.x)/1.6,0.,1.);k0=1.-pow(1.-k0,3.);float o0=clamp((uClock-aPT.y)/1.2,0.,1.);
 float s0=k0*(1.-o0);transformed=aPiv+(transformed-aPiv)*s0+vec3(0.,(1.-k0)*7.,0.);`;
const col=new T.Color();
// Pembina: himpun kotak/bumbung/silinder jadi satu jaringan; setiap bahagian ada masa bina (tin) dan masa hilang (tout)
export class Bina{constructor(){this.p=[];this.n=[];this.c=[];this.t=[];this.q=[]}
 add(geo,color,tin=-10,tout=1e6,piv=null){const g=geo.index?geo.toNonIndexed():geo;const P=g.attributes.position,N=g.attributes.normal;if(!piv){g.computeBoundingBox();const b=g.boundingBox;piv=[(b.min.x+b.max.x)/2,b.min.y,(b.min.z+b.max.z)/2]}
  col.set(color);for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.c.push(col.r,col.g,col.b);this.t.push(tin,tout);this.q.push(...piv)}return this}
 frame(x,y,z,r=0){this.f=new T.Matrix4().makeRotationY(r).setPosition(x,y,z);return this}
 _(g,...a){if(this.f)g.applyMatrix4(this.f);return this.add(g,...a)}
 box(x,y,z,w,h,d,c,ti,to){return this._(new T.BoxGeometry(w,h,d).translate(x,y+h/2,z),c,ti,to)}
 cyl(x,y,z,r1,r2,h,c,ti,to,s=10){return this._(new T.CylinderGeometry(r2,r1,h,s).translate(x,y+h/2,z),c,ti,to)}
 dome(x,y,z,r,c,ti,to,sy=1){return this._(new T.SphereGeometry(r,20,10,0,7,0,Math.PI/2).scale(1,sy,1).translate(x,y,z),c,ti,to)}
 // bumbung: w sepanjang x, d sepanjang z, hip = potongan limas di hujung
 roof(x,y,z,w,h,d,c,ti,to,hip=0){const a=w/2,b=d/2,r=a-hip;const V=[[-a,0,b],[a,0,b],[a,0,-b],[-a,0,-b],[-r,h,0],[r,h,0]],F=[[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4],[0,3,2],[0,2,1]];const p=[];F.forEach(f=>f.forEach(i=>p.push(...V[i])));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();g.translate(x,y,z);return this._(g,c,ti,to)}
 mesh(opt={}){const g=new T.BufferGeometry();const A=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));A('position',this.p,3);A('normal',this.n,3);A('color',this.c,3);A('aPT',this.t,2);A('aPiv',this.q,3);
  const m=new T.Mesh(g,patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.75,...opt}),{v:PB,vh:PV,f:'diffuseColor.rgb*=.93+.12*vn(vWP.xz*1.7+vWP.y*2.3);'}));
  m.customDepthMaterial=patch(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),{v:PB,vh:PV});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m}}
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
