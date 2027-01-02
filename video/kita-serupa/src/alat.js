import * as T from 'three';
export const k01=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=k01((v-a)/(b-a));return v*v*(3-2*v)},pt=(a,b,c,d,t)=>ss(a,b,t)*(1-ss(c,d,t));
export const lenting=u=>{u=k01(u);return u>=1?1:1-Math.pow(1-u,3)*Math.cos(u*6.5)};
let sd=7;export const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
// gabung banyak bentuk berwarna menjadi satu jaring
export class Gab{constructor(){this.p=[];this.n=[];this.c=[]}
 t(g,w,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){g=g.index?g.toNonIndexed():g;const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)),nm=new T.Matrix3().getNormalMatrix(m),P=g.attributes.position,K=g.attributes.normal,q=new T.Color(w),v=new T.Vector3;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(K,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.c.push(q.r,q.g,q.b)}return this}
 j(mat,b=true){const g=new T.BufferGeometry();for(const[n,a]of[['position',this.p],['normal',this.n],['color',this.c]])g.setAttribute(n,new T.Float32BufferAttribute(a,3));const M=new T.Mesh(g,mat||mt);M.castShadow=b;M.receiveShadow=true;return M}}
export const mt=new T.MeshStandardMaterial({vertexColors:true,roughness:.62});
export const bola=(r=1,a=24,b=16)=>new T.SphereGeometry(r,a,b),sil=(r1,r2,h,n=24)=>new T.CylinderGeometry(r2,r1,h,n),kap=(r,h)=>new T.CapsuleGeometry(r,h,6,16),tor=(R,r,arc=6.2832,a=10,b=36)=>new T.TorusGeometry(R,r,a,b,arc);
// kotak bucu bulat
export const kot=(w,h,d,r=.06)=>{r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const s=new T.Shape(),x=w/2-r,y=h/2-r;s.absarc(x,y,r*.0001+0,0,0);const q=new T.Shape();q.moveTo(-x,-h/2+r);q.absarc(x,-y,.0001,-Math.PI/2,0);q.absarc(x,y,.0001,0,Math.PI/2);q.absarc(-x,y,.0001,Math.PI/2,Math.PI);q.absarc(-x,-y,.0001,Math.PI,Math.PI*1.5);const g=new T.ExtrudeGeometry(q,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:1,steps:1});g.translate(0,0,-(d-2*r)/2);return g};
export function kanvas(w,h,f){const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
