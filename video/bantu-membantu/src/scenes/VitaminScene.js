// Babak 4 dan 5 (45-79.6 s): perbualan tentang vitamin + ilustrasi tenaga, badan sihat, minda cerdas
import {org,W,diam,G,S1,C1,mix,ss,PI,clamp,kaunter,letak,campur,joging,dp,set,cekup,V3,lompat} from './pentas.js';import {ibuBasuh,nabilaBangku,ayahLetak} from './AdeganDapur.js';
const o={sh:[0,1,-2,13]},oi={sh:[0,2,0,8]};
const ibuSawi=(t,p={})=>{const y=2.42+.04*S1(t*2),P=V3(3.62,y,-.05);letak('sawi2',P.x,P.y-.35,P.z,0,.80,.2,.18+.06*S1(t*2));return org('ibu',t,{...diam(t,1),x:4.2,z:-.80,ry:-.30,senyum:.85,L:{w:V3(P.x-.04,P.y-.20,P.z),pol:[-1,-.6,-.2],tapak:[.6,0,.3],b:'genggam'},R:campur(G.buka(1,-.25),G.jari(1),ss(47.6,48,t)*(1-ss(49.8,50.2,t))),...p})};
export const tenaga=(t,m=1)=>{set.ilmu.atur(t,{mod:0,makan:m});const l=n=>joging(W[n],t,2.6,n==='nabila'?.3:0);org('nabila',t,{...l('nabila'),x:-1.15,y:.2,z:.4,ry:.25,senyum:1,buka:.3});org('nasri',t,{...l('nasri'),x:1.15,y:.2,z:.4,ry:-.25,senyum:1,buka:.3})};
export const sihat=t=>{set.ilmu.atur(t,{mod:1});const q=.5+.5*S1(t*4.2);for(const[n,d]of[['nabila',-1],['nasri',1]])org(n,t,{...diam(t,d),x:d*1.15,y:.2,z:.5,ry:-d*.15,naik:-.02-.03*q,kL:[-.10,0,0,0],kR:[.10,0,0,0],L:G.kuat(-1,q,.55),R:G.kuat(1,q,.55),senyum:1,buka:.15})};
export const cerdas=(t,ny=1)=>{set.ilmu.atur(t,{mod:2,nyala:ny,buku:1});const y=1.42+.02*S1(t*2),b=set.ilmu.buku;b.position.set(0,y,1.05);b.rotation.set(.55,0,0);b.scale.setScalar(.85);org('nabila',t,{...diam(t,3),x:0,y:.2,z:.40,ry:0,L:{w:V3(-.42,y-.05,1.02),pol:[-1,-.6,-.2],tapak:[.7,.6,0],b:'buka'},R:{w:V3(.42,y-.05,1.02),pol:[1,-.6,-.2],tapak:[-.7,.6,0],b:'buka'},kepala:[mix(.22,-.10,ny),0,.04*S1(t*1.4)],mata:[0,mix(-.12,.35,ny)],senyum:1,kening:ny*.7,buka:ny*.2})};
const NM=(t,p={})=>org('nabila',t,{...diam(t,3),x:-2.55,z:-2.35,ry:-.85,kepala:[-.14,-.12,0],senyum:.95,...p});
export default [
[45,50.2,'dapur',[3.0,3.3,4.6,3.6,3.0,-.8,34],[3.1,3.3,4.1,3.6,3.05,-.8,34],t=>{kaunter({sawi:0});ibuSawi(t);nabilaBangku(t,{ry:.85,kepala:[-.16,.1,0]})},{...o,larut:.5}],
[50.2,53.9,'dapur',[3.7,3.4,3.4,4.0,3.1,-.6,32],[3.75,3.4,3.0,4.0,3.15,-.6,32],t=>{kaunter({sawi:0});ibuSawi(t,{ry:-.12});nabilaBangku(t,{ry:.85})},o],
[53.9,58.3,'dapur',[3.6,3.2,2.9,2.45,2.95,-.75,32],[3.45,3.2,2.6,2.45,2.98,-.75,32],t=>{kaunter({sawi:0});ibuSawi(t);nabilaBangku(t,{ry:.55,L:{v:[.02,.02,.34],pol:[-1,-.5,.2],tapak:[0,.3,-1],arah:[.4,1,0],b:'tunjuk'},R:G.dada(1),kepala:[-.05,.05,.12],mata:[.15,.2],kening:.6,senyum:.7})},o],
[58.3,61.6,'dapur',[-4.0,3.1,5.4,-4.2,2.75,-2.2,35],[-4.1,3.1,4.9,-4.2,2.8,-2.2,35],t=>{ayahLetak(t,t-58.3+.4,{ry:.45,bongkok:.08});NM(t)},o],
[61.6,66.9,'ilmu',[-1.6,2.9,8.6,0,2.2,0,38],[1.2,2.8,8.0,0,2.2,0,38],t=>tenaga(t,(t-61.6)/2.2),{...oi,larut:.4,label:['TENAGA','#ff7a12',62.1]}],
[66.9,73.4,'ilmu',[1.4,3.1,11.2,0,3.1,0,38],[-1.2,3.1,10.6,0,3.1,0,38],t=>sihat(t),{...oi,larut:.4,label:['BADAN SIHAT','#1fa35a',69.1]}],
[73.4,78.4,'ilmu',[-1.0,3.0,10.4,0,3.1,0,38],[.8,3.1,9.8,0,3.15,0,38],t=>cerdas(t,ss(75.2,75.7,t)),{...oi,larut:.4,label:['MINDA CERDAS','#5b3fd0',75.5]}],
[78.4,80.0,'dapur',[-4.0,3.1,5.3,-4.2,2.75,-2.2,35],[-4.05,3.1,5.0,-4.2,2.8,-2.2,35],t=>{ayahLetak(t,9,{ry:.45,bongkok:.0,senyum:1,R:G.buka(1),L:G.pinggang(-1)});NM(t,{L:G.sorak(-1,t,.24),R:G.sorak(1,t,.24),senyum:1,ry:-.5})},{...o,larut:.4}]];
