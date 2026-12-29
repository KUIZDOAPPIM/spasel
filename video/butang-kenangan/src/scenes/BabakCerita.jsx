// Babak 1 (pengenalan) dan Babak 2 (cerita Butang Kenangan) di Kota A Famosa, Melaka
import React from 'react';import {AbsoluteFill} from 'remotion';import {Syot} from '../components/Syot.jsx';import {useT} from '../components/Dunia.jsx';import {T,mix,ss,clamp,S1,C1} from '../tiga/dunia.js';import {diam,jalan,G,campur} from '../tiga/gerak.js';import {TK,GX,GZ,butang} from '../tiga/kota.js';import {Pil,Teks,Jenama,Lencana,belon,pop,BB,KL,WB,Kilau,back} from '../components/Ui.jsx';
const V=(x,y,z)=>new T.Vector3(x,y,z),PJ=[7.25,6.45],NB=[4.45,6.42],IB=[3.05,6.05],K=KL;
const penjual=(D,t,p={})=>D.org('penjual',t,{...diam(t,4),x:PJ[0],z:PJ[1],ry:-.35,senyum:.85,...p});
const ibu=(D,t,p={})=>D.org('ibu',t,{...diam(t,2),x:IB[0],z:IB[1],ry:.22,senyum:.8,...p});
const nabila=(D,t,p={})=>D.org('nabila',t,{...diam(t,1),x:NB[0],y:.36,z:NB[1],ry:0,senyum:.9,...p});
// pelawat di belakang
const pelawat=(D,t,x0=-8,v=.8)=>{const k=D.W.ayah,q=D.W.nasri;if(!k)return;D.org('ayah',t,{...jalan(k,t,v),x:x0+v*(t%60),z:.6,ry:Math.PI/2,senyum:.7});D.org('nasri',t,{...jalan(q,t,v,.3),x:x0-1.9+v*(t%60),z:1.0,ry:Math.PI/2,senyum:.8})};
const kepala=(D,n)=>{const v=new T.Vector3();D.W[n].HD.getWorldPosition(v);const p=D.proj(v.x,v.y,v.z),q=D.proj(v.x,v.y+.74,v.z);return[p[0],p[1],p[1]-q[1]]};
const tn=(d,w,o={})=>({w,pol:[d*.8,-.7,-.4],tapak:[0,-.8,.4],b:'buka',...o});
// dulang: kedudukan butang n (huruf kecil) dalam dunia
const bh=BB.cerita,bj=BB.c_jual,bn=BB.c_nabila,bi=BB.c_ibu,bp=BB.c_pilih,bz=BB.kenal;
const n2=K.n2.mula-.25,n3=K.n3.mula-.15;
const tiba=t=>ss(bh,bh+5.2,t);
const jln=(D,t)=>{const u=clamp((t-bh)/5.0),x=q=>mix(-6.4,q,u);for(const[n,X,z0,z,q]of[['ibu',IB[0],7.4,IB[1],0],['nabila',NB[0],8.6,NB[1],.35]]){const k=D.W[n],a=ss(4.6,5.0,t-bh),w=n==='nabila'?-6.4+1.25:-6.4,X1=mix(w,X-.1,u),p={...campur(jalan(k,t,1.9,q),diam(t,q*4),a),x:X1,z:mix(z0,z,ss(.35,1,u)),ry:mix(Math.PI/2-.25,n==='nabila'?0:.22,a),senyum:.9,y:0};if(n==='nabila'){p.y=0;p.kepala=[.05,-.2*(1-a),0]}else p.kepala=[.05,.35*(1-a),0];if(u<1&&n==='ibu')p.kepala=[.08,.3,0];D.org(n,t,p)}};
export const senaraiIntro=[
 [0,n2,[-15,13.5,36,-3,7,-6,38],[-9.5,5.4,27,-1.5,4.6,0,40],(D,t)=>{penjual(D,t);pelawat(D,t+3,-9)},{sh:[-1,3,2,24]}],
 [n2,n3,[-6,3.6,24,1.5,3.6,2,40],[1.5,3.0,17.4,5,2.9,7,38],(D,t)=>{penjual(D,t,{R:G.lambai(1,t),kepala:[0,-.1,0]});pelawat(D,t+3,-9)},{sh:[2,2,6,15],larut:.4}],
 [n3,bh,[2.9,3.9,11.4,3.7,1.5,8.2,36],[6.6,3.7,11.2,5.9,1.5,8.2,36],(D,t)=>{penjual(D,t)},{sh:[5,1.5,8,7],larut:.4}]];
const pilih=t=>{const a=bp+.15,u1=ss(0,.5,t-a),u2=ss(.75,1.35,t-a);return{u1,u2}};
const hd=new T.Vector3();
export const senaraiCerita=[
 [bh,bh+3.7,[-3.5,2.9,18.5,-2.6,2.2,6,36],[1.6,2.9,16.6,2.6,2.3,6,36],(D,t)=>{jln(D,t);penjual(D,t,{kepala:[.02,-.35,0]});pelawat(D,t,-14,.7)},{sh:[1,2,6,14]}],
 [bh+3.7,bj,[4.6,4.0,12.6,4.3,2.05,7.0,38],[4.3,3.5,11.7,4.1,2.25,6.8,38],(D,t)=>{ibu(D,t,{kepala:[.25,.25,0]});nabila(D,t,{kepala:[.28,.25*S1((t-bh)*1.6),0],mata:[.3*S1((t-bh)*1.6),-.4],buka:.25,kening:.7,L:tn(-1,V(NB[0]-.42,TK+.22,GZ-1.0)),R:tn(1,V(NB[0]+.42,TK+.22,GZ-1.0))});penjual(D,t,{kepala:[.1,-.3,0]})},{sh:[5,1.5,7,8]}],
 [bj,bn,[5.9,3.3,14.0,5.5,2.75,6.4,33],[6.0,3.2,12.7,5.8,2.8,6.4,33],(D,t)=>{const c=ss(bj+.4,bj+.8,t);penjual(D,t,{ry:-.5,L:{...G.buka(-1,-.30),v:[-.62,-.26,.62]},R:G.buka(1),kepala:[.04,-.12,.05]});nabila(D,t,{kepala:[.0,.45,0],kening:.4});ibu(D,t,{kepala:[.02,.4,0]})},{sh:[5,1.5,7,9],atas:(D,t,g)=>belon(g,t,'d0',640,150,kepala(D,'penjual'),'#1f9e86',62,['Selamat datang!','Silakan lihat butang huruf ini.'])}],
 [bn,bi,[4.3,3.25,11.4,4.35,2.9,6.4,34],[4.35,3.1,10.8,4.4,2.95,6.4,34],(D,t)=>{const u=ss(bn+.15,bn+.55,t);ibu(D,t,{kepala:[.06,.35,0]});nabila(D,t,{kening:1,buka:0,senyum:1,L:{v:[-.34,-.02+.02*S1(t*7),.42],pol:[-1,-.6,.1],tapak:[.6,.1,.4],arah:[.35,1,0],b:'buka'},R:{v:[.34,-.02+.02*S1(t*7),.42],pol:[1,-.6,.1],tapak:[-.6,.1,.4],arah:[-.35,1,0],b:'buka'},kepala:[.02,.05*S1(t*3),.07*S1(t*2.4)],y:.36})},{sh:[4.5,1.5,7,6],atas:(D,t,g)=>belon(g,t,'d1',1330,170,kepala(D,'nabila'),'#e8496b',74)}],
 [bi,bp,[4.1,3.5,11.6,3.8,2.85,6.2,33],[4.0,3.4,11.0,3.75,2.9,6.2,33],(D,t)=>{ibu(D,t,{ry:.45,kepala:[.14,.30,.06],R:{v:[.48,-.34,.62],pol:[.6,-1,-.3],tapak:[0,.95,.3],b:'buka'}});nabila(D,t,{ry:-.25,kepala:[-.14,-.45,-.05],senyum:1,kening:.5})},{sh:[4,1.5,7,7],atas:(D,t,g)=>belon(g,t,'d2',1330,170,kepala(D,'ibu'),'#2b8f92',74)}],
 [bp,bz,[4.5,3.4,11.2,4.4,2.6,6.6,34],[4.3,3.2,11.0,4.05,2.95,6.4,36],(D,t)=>{const{u1,u2}=pilih(t),A=V(4.15,TK+.36,GZ-.32),B=V(4.92,2.62,7.42);hd.lerpVectors(V(4.9,TK+.4,GZ-1.0),A,u1);const P=hd.clone().lerp(B,u2);P.y+=.25*S1(Math.PI*u2);const tq=t>K.d3.mula-.3;ibu(D,t,{ry:.42,kepala:[.12,.32,.04],senyum:1,R:campur(diam(t,2).R,{w:V(NB[0]-.32,2.42,NB[1]-.05),pol:[.6,-1,-.3],tapak:[0,-1,.2],b:'buka'},ss(K.d3.tamat,K.d3.tamat+.5,t))});nabila(D,t,{kepala:tq?[-.10,-.42*ss(K.d3.mula-.4,K.d3.mula,t),.05*S1(t*3)]:[mix(.3,.05,u2),mix(-.05,.10,u2),0],mata:tq?[-.2,.1]:[0,mix(-.5,0,u2)],senyum:1,kening:.5,R:{w:P,pol:[.9,-.6,-.2],tapak:[mix(0,-.3,u2),mix(-1,.0,u2),mix(.2,1,u2)],arah:u2>.02?[mix(0,-.12,u2),mix(-.3,1,u2),mix(1,.15,u2)]:undefined,b:'genggam'},L:tn(-1,V(NB[0]-.42,TK+.22,GZ-1.0))});const b=D.set.kota.pilihan;b.visible=u1>.95;b.position.copy(P);b.position.y+=mix(-.14,.24,u2);b.position.z+=mix(0,.12,u2);b.rotation.set(mix(0,Math.PI/2-.12,u2),0,0);b.scale.setScalar(mix(.18,.30,u2))},{sh:[4.4,1.5,7,6],atas:(D,t,g)=>{D.set.kota.pilihan.visible=false;belon(g,t,'d3',1330,165,kepala(D,'nabila'),'#e8496b',74)}}]];
const siap=async D=>{const s=D.set.kota;if(!s.pilihan){s.pilihan=butang('N','#f2495c',.3);s.pilihan.visible=false;s.add(s.pilihan)}};
export const Intro=()=>{const t=useT(),o=1-ss(bh-.45,bh-.1,t),q=n2;return <AbsoluteFill><Syot watak={['penjual','ayah','nasri']} senarai={senaraiIntro}/>
 <svg width={1920} height={1080} style={{position:'absolute'}} opacity={o}><Jenama x={300} y={86} k={pop(t,.8,.5)}/>
 <g opacity={1-ss(n3-.3,n3,t)}><Pil x={960} y={250} w={1010} h={118} s={66} f="#2f7fe6" c="#fff" k={pop(t,q+.05,.5)}>BAHASA MELAYU TAHUN 3 KSSR</Pil><Pil x={960} y={392} w={900} h={106} s={60} f="#ffb52b" c="#5a2200" k={pop(t,q+2.0,.5)}>UNIT 1: KELUARGA CERGAS</Pil></g>
 {t>n3-.05&&<g><Pil x={960} y={150} w={760} h={104} s={60} f="#1ba58c" c="#fff" k={pop(t,n3+.05,.5)}>✎ KEMAHIRAN MENULIS</Pil>
  <g transform={`translate(960,318) scale(${pop(t,n3+1.35,.6)}) rotate(-1.2)`}><rect x={-700} y={-98} width={1400} height={206} rx={64} fill="#e8354f" stroke="#fff" strokeWidth={12} style={{filter:'drop-shadow(0 14px 18px rgba(25,20,70,.4))'}}/><rect x={-678} y={-76} width={1356} height={162} rx={48} fill="none" stroke="rgba(255,255,255,.65)" strokeWidth={4} strokeDasharray="16 11"/></g>
  {[...'BUTANG KENANGAN'].map((c,i)=>{const k=pop(t,n3+1.5+i*.05,.4),X=[-640,-548,-458,-372,-282,-186][i]??(-46+(i-7)*92);return c===' '?null:<Teks key={i} x={960+X*.92+30} y={326+8*S1(t*3+i*.6)} s={138} f="#ffe14a" st="#8a0f24" lw={.14} k={k} r={-1.2}>{c}</Teks>})}
  {['a','b','c','A','B','C'].map((c,i)=><Lencana key={c} c={c} x={i<3?[150,120,215][i]:[1770,1800,1705][i-3]} y={[300,500,680][i%3]+10*S1(t*2+i)} r={68} w={WB[(i*3)%8]} rot={10*S1(t*1.4+i*2)} k={pop(t,n3+1.8+i*.08,.45)}/>)}</g>}</svg></AbsoluteFill>};
export const Cerita=()=><Syot watak={['penjual','ayah','nasri','ibu','nabila']} siap={siap} senarai={senaraiCerita}/>;
