import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
export const back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}; // muncul melantun
export const pop=(t,a,d=.45)=>t<a?0:back((t-a)/d);
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const cache={};
export const mat=(c,o={})=>{const k=c+JSON.stringify(o);return cache[k]||(cache[k]=new T.MeshStandardMaterial({color:c,roughness:.62,...o}))};
export const M=(g,m,x=0,y=0,z=0,s)=>{const o=new T.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(x,y,z);if(s)Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.castShadow=o.receiveShadow=true;return o};
export const LOD={k:1}; // <1 = watak ringkas untuk orang ramai
export const sph=(r,m,x,y,z,s,seg=28)=>{seg=Math.max(8,Math.round(seg*LOD.k));return M(new T.SphereGeometry(r,seg,Math.ceil(seg*.7)),m,x,y,z,s)};
export const cyl=(a,b,h,m,x,y,z,seg=36)=>M(new T.CylinderGeometry(b,a,h,Math.max(8,Math.round(seg*LOD.k))),m,x,y,z);
export const box=(w,h,d,m,x,y,z,r=.06)=>M(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),m,x,y,z);
export const cap=(r,h,m,x,y,z)=>M(new T.CapsuleGeometry(r,h,6,16),m,x,y,z);
export const tube=(pts,r,m,seg=28)=>M(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),seg,r,8),m);
export const grp=(...c)=>{const g=new T.Group();c.flat().forEach(o=>g.add(o));return g};
export function tex(w,h,d){const c=document.createElement('canvas');c.width=w;c.height=h;d(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
