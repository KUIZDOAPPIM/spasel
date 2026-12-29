// Pentas bersama: watak, set, bahan masakan dan pembantu untuk semua babak
import {T,PI,mix,ss,clamp,U} from '../components/bina.js';import {watak} from '../components/pakaian.js';import * as D from '../components/dapur.js';import * as BM from '../components/bahan_masak.js';import {laman} from '../components/laman.js';import {ilmu} from '../components/ilmu.js';import {box,mat,M,cyl,grp,sph} from '../components/asas.js';import {gaya,jalan,joging,diam,G,campur,S1,C1,kelip,J,KL,lompat} from '../animations/gerak.js';
await Promise.all([700,800].map(w=>document.fonts.load(`${w} 40px Baloo`)));
export const W={};for(const n of['ayah','ibu','nabila','nasri'])W[n]=await watak(n);
export const set={dapur:D.dapur(),laman:laman(),ilmu:ilmu()};const dp=set.dapur;
export const TK=D.TK,TM=D.TM,SK=D.SINKI;
// ---- bahan (setiap satu disorok melainkan dipanggil) ----
export const A={ikan:BM.ikan(),ikan2:BM.ikan(),ikan3:BM.ikan(),papan:BM.papanKayu(),dulang:BM.dulang(),daging:BM.daging(),ayam:BM.ayam(),bakul:BM.bakul(),kubis:BM.kubis(),sawi:BM.sawi(),sawi2:BM.sawi(),lobak:BM.lobak(),lobak2:BM.lobak(),tomato:BM.tomato(),tomato2:BM.tomato(),
 kotak:BM.kotak(),telur:BM.telur(),begHijau:BM.begKain(0x35b45a),beras:BM.beg('BERAS','#f7d774','#2f7a35',.62,.84),gula:BM.beg('GULA','#f7fbff','#1f6fd0'),tepung:BM.beg('TEPUNG','#fbeedd','#c0392b'),kacang:BM.tin('KACANG','#2f8f4e','#1c6a3c'),susu:BM.tin('SUSU','#2f7fe0','#174a9c'),jagung:BM.tin('JAGUNG','#f4b41a','#8a5200'),kicap:BM.botol('KICAP','#ffd23f','#7a1a10'),minyak:BM.botol('MINYAK','#ffffff','#c47a00',0xf5b92a,0xf2c21a),
 pingganIkan:grp(cyl(.62,.44,.07,mat(0xf7fbff,{roughness:.15}),0,.035,0,40)),bangku:grp(box(1.15,.10,.86,mat(0xf0943a,{roughness:.5}),0,.57,0,.04),...[-1,1].flatMap(a=>[-1,1].map(b=>box(.12,.54,.12,mat(0xd97c24,{roughness:.6}),a*.46,.27,b*.32,.03))),box(.9,.08,.10,mat(0xd97c24),0,.26,.32,.02))};
A.bakul.traverse(o=>{if(o.isMesh)o.castShadow=true});
const sis=[];for(const n in A){A[n].rotation.order='YXZ';dp.add(A[n])}
export const sorok=()=>{for(const n in W)W[n].g.visible=false;for(const n in A){A[n].visible=false;A[n].scale.setScalar(1);A[n].rotation.set(0,0,0)}dp.peti(0);dp.almari(0);dp.air(0,0);dp.meja(true);dp.rakAtas.visible=true};
let SC=dp;export const pentas=n=>SC=set[n];
export const org=(n,t,p,o={})=>{if(n==='ayah')p={...p,kening:(p.kening||0)+.55,risau:(p.risau||0)+1.1,buka:Math.max(p.buka||0,(p.senyum??0)>=.7?.20:0)};const k=W[n];SC.add(k.g);k.g.visible=true;k.pose(gaya(k,n,t,p,o));return k};
export const letak=(n,x,y,z,ry=0,s=1,rx=0,rz=0)=>{const o=A[n];o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s);return o};
// tangan memegang titik dunia
export const V3=(x,y,z)=>new T.Vector3(x,y,z);
export const cekup=(d,w,o={})=>({w,pol:[d*.8,-.7,-.4],tapak:[-d,.25,.1],b:'buka',...o});
// kedua-dua tangan membawa benda di hadapan badan: r jarak, y tinggi pusat pegangan, w separuh lebar
export const bawa=(x,z,ry,{r=.8,y=2,w=.5,tp}={})=>{const f=[S1(ry),C1(ry)],k=[C1(ry),-S1(ry)],P=V3(x+f[0]*r,y,z+f[1]*r),h=d=>cekup(d,V3(P.x+k[0]*w*d,y,P.z+k[1]*w*d),tp?{tapak:tp(d)}:{});return{P,L:h(-1),R:h(1),ry}};
// benda bergerak dari P ke Q mengikut lengkung
export const lalu=(P,Q,u,h=.4)=>{const e=u*u*(3-2*u);return V3(mix(P.x,Q.x,e),mix(P.y,Q.y,e)+h*S1(PI*clamp(u)),mix(P.z,Q.z,e))};
export const letakV=(n,P,ry=0,s=1,dy=0,rx=0,rz=0)=>letak(n,P.x,P.y+dy,P.z,ry,s,rx,rz);
// ---- susunan kaunter dan meja ----
export function bakulPenuh(x,y,z,k=1,ry=0,ada={}){const p=(n,dx,dy,dz,r=0,s=1,rx=0,rz=0)=>{if(ada[n]===0)return;const c=C1(ry),q=S1(ry);letak(n,x+k*(dx*c+dz*q),y+k*dy,z+k*(-dx*q+dz*c),ry+r,k*s,rx,rz)};letak('bakul',x,y,z,ry,k);p('kubis',-.28,.18,.04,.4,.95);p('sawi',.34,.28,-.10,.2,.85,-.15,-1.15);p('lobak2',.10,.30,.30,.3,.8,.1,1.45);p('lobak',.05,.36,.20,-.2,.8,.1,1.35);p('tomato',.36,.42,.30,0,1);p('tomato2',.02,.50,-.05,1,1)}
export function dulangPenuh(x,y,z,k=1,ry=0,ada={}){const c=C1(ry),q=S1(ry),p=(n,dx,dy,dz,r=0,s=1)=>{if(ada[n]===0)return;letak(n,x+k*(dx*c+dz*q),y+k*dy,z+k*(-dx*q+dz*c),ry+r,k*s)};letak('dulang',x,y,z,ry,k);p('daging',-.32,.24,.02,.4,.72);p('ayam',.36,.27,0,-.3,.68)}
export const kaunter=(o={})=>{if(o.bakul!==0)bakulPenuh(2.45,TK,.55,.92,.15,o);if(o.dulang!==0)dulangPenuh(7.35,TK,.50,1,-.1,o);if(o.papan!==0){letak('papan',5.95,TK,.52,.05);if(o.ikan2!==0)letak('ikan2',5.92,TK+.21,.40,.05);if(o.ikan3!==0)letak('ikan3',5.98,TK+.21,.70,.10)}};
export const meja=(o={})=>{const L={kotak:[-5.55,-1.15,.04],telur:[-6.35,-.15,.2],beras:[-3.55,-1.05,-.2],gula:[-4.05,-.25,.1],tepung:[-3.45,-.35,-.25],kacang:[-4.55,.02,0],susu:[-5.0,-.1,.0],jagung:[-4.6,-1.25,0],kicap:[-5.4,.05,0],minyak:[-4.95,-.62,0]};for(const n in L)if(o[n]!==0&&(o.semua||o[n]))letak(n,L[n][0],TM+.01,L[n][1],L[n][2])};
export const airOn=(t,y)=>dp.air(t,1,y);
export const lap=(t,a,b,d=.3)=>ss(a,a+d,t)*(1-ss(b-d,b,t));
export {T,PI,mix,ss,clamp,G,campur,S1,C1,jalan,joging,diam,kelip,J,KL,lompat,dp};
