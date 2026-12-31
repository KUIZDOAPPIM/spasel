// Pengukir: bentuk daripada medan jarak (SDF) dengan cantuman licin, ditukar kepada mesh melalui "surface nets".
import {T} from './asas.js';
const H=Math.hypot;
export const bola=(x,y,z,r,sx=1,sy=1,sz=1)=>(a,b,c)=>{if(sx===1&&sy===1&&sz===1)return H(a-x,b-y,c-z)-r;const X=(a-x)/(sx*r),Y=(b-y)/(sy*r),Z=(c-z)/(sz*r),k=H(X,Y,Z),q=H(X/(sx*r),Y/(sy*r),Z/(sz*r));return q<1e-6?-r*Math.min(sx,sy,sz):k*(k-1)/q};
export const kapsul=(p,q,r0,r1=r0)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],L=dx*dx+dy*dy+dz*dz;return(a,b,c)=>{const u=Math.min(1,Math.max(0,((a-p[0])*dx+(b-p[1])*dy+(c-p[2])*dz)/L));return H(a-p[0]-dx*u,b-p[1]-dy*u,c-p[2]-dz*u)-(r0+(r1-r0)*u)}};
export const rantai=(pts,rs,n=6)=>{const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),N=(pts.length-1)*n,P=[];for(let i=0;i<=N;i++){const v=c.getPoint(i/N),u=i/N*(rs.length-1),k=Math.min(rs.length-2,Math.floor(u));P.push([[v.x,v.y,v.z],rs[k]+(rs[k+1]-rs[k])*(u-k)])}const S=[];for(let i=0;i<N;i++)S.push(kapsul(P[i][0],P[i+1][0],P[i][1],P[i+1][1]));return(a,b,c)=>{let d=1e9;for(const s of S){const e=s(a,b,c);if(e<d)d=e}return d}};
const smin=(a,b,k)=>{const h=Math.max(0,1-Math.abs(a-b)/k);return Math.min(a,b)-h*h*k*.25};
export const cantum=(k,...f)=>(a,b,c)=>{let d=f[0](a,b,c);for(let i=1;i<f.length;i++)d=smin(d,f[i](a,b,c),k);return d};
export const korek=(k,f,...g)=>(a,b,c)=>{let d=f(a,b,c);for(const q of g)d=-smin(-d,q(a,b,c),k);return d};
export const potong=(f,y)=>(a,b,c)=>Math.max(f(a,b,c),y-b);
// f medan, lo/hi kotak, n sel pada sisi terpanjang, warna(x,y,z,c) mengisi T.Color
// kembar(kunci,buat): bina haiwan yang sama berulang kali dengan geometri yang dikongsi (ukiran hanya dikira sekali)
const KB={k:null,i:0,m:{}};export const kembar=(k,buat)=>{KB.k=k;KB.i=0;try{return buat()}finally{KB.k=null}};
export function ukir(f,lo,hi,n,warna,mt={}){const kk=KB.k&&KB.k+':'+KB.i++;if(kk&&KB.m[kk]){const a=KB.m[kk],o=new T.Mesh(a.geometry,a.material);o.castShadow=o.receiveShadow=true;return o}const S=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/n,N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/S)+1),[A,B,C]=N,V=new Float32Array(A*B*C),id=(i,j,k)=>i+A*(j+B*k);for(let k=0;k<C;k++)for(let j=0;j<B;j++)for(let i=0;i<A;i++)V[id(i,j,k)]=f(lo[0]+i*S,lo[1]+j*S,lo[2]+k*S);
 const P=[],I=[],M=new Int32Array(A*B*C).fill(-1),E=[];for(let a=0;a<8;a++)for(let b=0;b<3;b++)if(!(a>>b&1))E.push([a,a|1<<b]);
 for(let k=0;k<C-1;k++)for(let j=0;j<B-1;j++)for(let i=0;i<A-1;i++){const v=[];let m=0;for(let q=0;q<8;q++){v[q]=V[id(i+(q&1),j+(q>>1&1),k+(q>>2&1))];if(v[q]<0)m|=1<<q}if(m===0||m===255)continue;let x=0,y=0,z=0,c=0;for(const[a,b]of E){if((v[a]<0)===(v[b]<0))continue;const u=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*u;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*u;z+=(a>>2&1)+((b>>2&1)-(a>>2&1))*u;c++}M[id(i,j,k)]=P.length/3;P.push(lo[0]+(i+x/c)*S,lo[1]+(j+y/c)*S,lo[2]+(k+z/c)*S)}
 const sisi=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let k=1;k<C-1;k++)for(let j=1;j<B-1;j++)for(let i=1;i<A-1;i++){const o=V[id(i,j,k)]<0;if(o!==V[id(i+1,j,k)]<0)sisi(M[id(i,j-1,k-1)],M[id(i,j,k-1)],M[id(i,j,k)],M[id(i,j-1,k)],o);if(o!==V[id(i,j+1,k)]<0)sisi(M[id(i-1,j,k-1)],M[id(i-1,j,k)],M[id(i,j,k)],M[id(i,j,k-1)],o);if(o!==V[id(i,j,k+1)]<0)sisi(M[id(i-1,j-1,k)],M[id(i,j-1,k)],M[id(i,j,k)],M[id(i-1,j,k)],o)}
 const G=[],W=[],q=new T.Color(),e=S*.35;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2],a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=H(a,b,c)||1;G.push(a/l,b/l,c/l);warna(x,y,z,q);W.push(q.r,q.g,q.b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(G,3));g.setAttribute('color',new T.Float32BufferAttribute(W,3));g.setIndex(I);const o=new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.45,...mt}));o.castShadow=o.receiveShadow=true;if(kk)KB.m[kk]=o;return o}
