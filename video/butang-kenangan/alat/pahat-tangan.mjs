// Pahat tangan kanan memegang pensel (SDF) -> public/model/tangan_pensel.json. Mata pensel di (0,0,0); kertas = satah y=0.
import {writeFileSync,mkdirSync} from 'fs';import {bola,kapsul,rantai,cantum} from '../src/tiga/ukir.js';
const H=Math.hypot,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)},hx=c=>[c>>16&255,c>>8&255,c&255].map(v=>(v/255)**2.2),lrp=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
export const PAKSI=(v=>{const l=H(...v);return v.map(q=>q/l)})([.42,.72,.50]);
const A=PAKSI,di=(d,o=[0,0,0])=>A.map((v,i)=>v*d+o[i]);
// jari: [pangkal, sendi tengah, sendi hujung, hujung], jejari
const J={telunjuk:[[[3.95,3.85,3.05],[2.55,4.25,1.75],[1.62,3.35,1.02],[1.18,2.35,.80]],[.66,.60,.55,.47]],
 hantu:[[[4.75,3.55,2.75],[3.55,3.70,1.15],[2.35,2.65,.62],[1.72,1.72,1.02]],[.66,.60,.56,.50]],
 manis:[[[5.45,2.95,2.75],[4.55,2.60,1.05],[3.35,1.45,.75],[3.05,.72,1.45]],[.62,.58,.54,.48]],
 kelingking:[[[6.0,2.25,3.0],[5.35,1.55,1.45],[4.35,.75,1.15],[4.05,.52,1.80]],[.54,.50,.46,.42]],
 ibu:[[[5.05,1.75,5.7],[3.35,1.95,4.05],[2.20,2.75,2.75],[1.50,2.42,1.72]],[.95,.74,.62,.50]]};
const jari=Object.values(J).map(([p,r])=>rantai(p,r,6));
const tapak=cantum(.9,kapsul([4.2,3.35,3.5],[6.3,2.6,6.2],.86,1.0),kapsul([5.0,3.05,3.3],[6.8,2.45,6.2],.86,1.0),kapsul([5.75,2.2,3.5],[7.1,2.1,6.2],.78,.92),kapsul([4.9,2.0,5.3],[6.6,2.3,6.8],.9,.95),kapsul([6.6,2.4,6.2],[8.6,2.7,9.4],1.02,1.05));
const kulitF=(x,y,z)=>{let d=tapak(x,y,z);for(const j of jari){const e=j(x,y,z),h=Math.max(0,1-Math.abs(d-e)/.34);d=Math.min(d,e)-h*h*.34*.25}return d};
const lengan=cantum(.25,kapsul([8.2,2.65,8.7],[11.6,3.2,14.2],1.42,1.75),(()=>{const f=kapsul([8.15,2.64,8.6],[8.65,2.72,9.4],1.58,1.60);return f})());const lenganF=(x,y,z)=>{const p=[x-8.2,y-2.65,z-8.7],u=(p[0]*.52+p[1]*.085+p[2]*.85);return Math.max(lengan(x,y,z)+.05*Math.sin(u*2.3)*ss(1,3,u),-u-.1)};
// kuku: lempeng nipis di hujung telunjuk dan ibu jari
function mesh(f,lo,hi,S,warna){const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/S)+1),[a,b,c]=N,V=new Float32Array(a*b*c),id=(i,j,k)=>i+a*(j+b*k);for(let k=0;k<c;k++)for(let j=0;j<b;j++)for(let i=0;i<a;i++)V[id(i,j,k)]=f(lo[0]+i*S,lo[1]+j*S,lo[2]+k*S);const P=[],I=[],M=new Int32Array(a*b*c).fill(-1),E=[];for(let p=0;p<8;p++)for(let q=0;q<3;q++)if(!(p>>q&1))E.push([p,p|1<<q]);
 for(let k=0;k<c-1;k++)for(let j=0;j<b-1;j++)for(let i=0;i<a-1;i++){const v=[];let m=0;for(let q=0;q<8;q++){v[q]=V[id(i+(q&1),j+(q>>1&1),k+(q>>2&1))];if(v[q]<0)m|=1<<q}if(!m||m===255)continue;let x=0,y=0,z=0,n=0;for(const[p,q]of E){if((v[p]<0)===(v[q]<0))continue;const u=v[p]/(v[p]-v[q]);x+=(p&1)+((q&1)-(p&1))*u;y+=(p>>1&1)+((q>>1&1)-(p>>1&1))*u;z+=(p>>2&1)+((q>>2&1)-(p>>2&1))*u;n++}M[id(i,j,k)]=P.length/3;P.push(lo[0]+(i+x/n)*S,lo[1]+(j+y/n)*S,lo[2]+(k+z/n)*S)}
 const q=(w,x,y,z,s)=>{if(w<0||x<0||y<0||z<0)return;s?I.push(w,x,y,w,y,z):I.push(w,y,x,w,z,y)};for(let k=1;k<c-1;k++)for(let j=1;j<b-1;j++)for(let i=1;i<a-1;i++){const o=V[id(i,j,k)]<0;if(o!==V[id(i+1,j,k)]<0)q(M[id(i,j-1,k-1)],M[id(i,j,k-1)],M[id(i,j,k)],M[id(i,j-1,k)],o);if(o!==V[id(i,j+1,k)]<0)q(M[id(i-1,j,k-1)],M[id(i-1,j,k)],M[id(i,j,k)],M[id(i,j,k-1)],o);if(o!==V[id(i,j,k+1)]<0)q(M[id(i-1,j-1,k)],M[id(i,j-1,k)],M[id(i,j,k)],M[id(i-1,j,k)],o)}
 const G=[],W=[],e=S*.4;for(let i=0;i<P.length;i+=3){let[x,y,z]=[P[i],P[i+1],P[i+2]];for(let r=0;r<2;r++){const d=f(x,y,z),g=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)],l=H(...g)||1;x-=g[0]/l*d*.9;y-=g[1]/l*d*.9;z-=g[2]/l*d*.9}P[i]=x;P[i+1]=y;P[i+2]=z;const g=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)],l=H(...g)||1,n=g.map(v=>v/l);G.push(...n);let ao=0;for(const[h,w]of[[.25,.35],[.7,.35],[1.5,.30]])ao+=w*cl(f(x+n[0]*h,y+n[1]*h,z+n[2]*h)/h);W.push(...warna(x,y,z).map(v=>v*(.38+.62*ao)))}
 const b3=(A,k)=>A.map(v=>+v.toFixed(k));return{P:b3(P,3),N:b3(G,3),C:b3(W,3),I}}
const S=hx(0xf6c49c),R=hx(0xe8705a),hj=Object.values(J).map(([p])=>p[3]);
const w=(x,y,z)=>lrp(S,R,.26*Math.max(...hj.map(q=>Math.exp(-(((x-q[0])**2+(y-q[1])**2+(z-q[2])**2)/.5)))));
mkdirSync('public/model',{recursive:true});const o={paksi:A,jari:J,kulit:mesh(kulitF,[.2,-.1,-.4],[10.2,5.2,11],.11,w),lengan:mesh(lenganF,[6.4,.4,6.8],[13.6,5.4,16.2],.16,()=>[1,1,1])};writeFileSync('public/model/tangan_pensel.json',JSON.stringify(o));console.log('tangan',o.kulit.P.length/3,o.lengan.P.length/3);
