// Babak 6 (80-102 s): Nabila dan ibu menyimpan bahan di peti sejuk; Nasri menyusun barang kering di almari
import {org,W,diam,G,S1,mix,ss,PI,clamp,kaunter,meja,letak,letakV,lalu,V3,cekup,campur,dp,dulangPenuh,airOn} from './pentas.js';import {nabilaPeti,ibuPeti,nasriAlmari,ayahAlmari,nabilaBangku} from './AdeganDapur.js';
const o={sh:[0,1,-2,13]};
export const hulur=(t,u)=>{kaunter({dulang:0});const q=ss(.6,2.0,u),P=V3(mix(3.95,3.10,q),mix(2.55,2.50,q)+.05*S1(PI*q),mix(-.10,-.55,q)*1-.0);dulangPenuh(P.x,P.y,P.z,.72,.25);org('ibu',t,{...diam(t,1),x:4.2,z:-.80,ry:-.45,senyum:.95,L:cekup(-1,V3(P.x-.05,P.y+.10,P.z+.34)),R:cekup(1,V3(P.x+.52,P.y+.10,P.z-.05)),kepala:[.05,-.15,0]});const k=ss(.9,1.7,u);nabilaBangku(t,{ry:1.0,senyum:1,L:campur(diam(t).L,cekup(-1,V3(P.x-.52,P.y+.08,P.z+.20)),k>.5?1:0),R:campur(diam(t).R,cekup(1,V3(P.x-.45,P.y+.08,P.z-.22)),k>.5?1:0)})};
export default [
[80,83.3,'dapur',[2.6,3.4,4.9,3.3,2.8,-.7,34],[2.8,3.4,4.5,3.3,2.8,-.7,34],t=>hulur(t,t-80),{...o,larut:.3}],
[83.3,85.4,'dapur',[-3.5,3.0,-.2,.0,2.3,-4.8,37],[-3.3,3.0,-.5,.0,2.3,-4.8,37],t=>{dp.peti(1.95*ss(83.2,84.1,t));nabilaPeti(t,t-84.2,'dulang')},o],
[85.4,88.4,'dapur',[-.12,2.95,-6.02,-.25,2.40,-3.6,70],[-.18,2.95,-6.02,-.25,2.44,-3.6,68],t=>{dp.peti(1.95);dp.rakAtas.visible=false;nabilaPeti(t,t-84.2,'dulang')},o],
[88.4,90.7,'dapur',[-3.7,3.3,-.2,.0,2.75,-4.9,37],[-3.4,3.3,-.5,.0,2.75,-4.9,37],t=>{dp.peti(1.95);dulangPenuh(-.34,2.09,-5.22,.72,0);nabilaPeti(t,t-88.6,'kubis');ibuPeti(t,t-88.6)},o],
[90.7,92.3,'dapur',[.2,2.9,2.8,.15,2.6,-4,36],[.2,2.9,2.4,.15,2.6,-4,36],t=>{dp.peti(1.95*(1-ss(90.7,91.6,t)));org('ibu',t,{...diam(t,1),x:-.85,z:-3.5,ry:.30,senyum:1,L:G.dada(-1),R:G.buka(1,-.3),kepala:[.12,.25,.04]});org('nabila',t,{...diam(t,3),x:.75,z:-3.2,ry:-.25,senyum:1,L:G.tepuk(-1,t),R:G.tepuk(1,t),kepala:[-.10,-.15,0]})},o],
[92.3,96.9,'dapur',[-1.9,2.9,.0,-3.2,2.35,-5.2,38],[-2.2,2.8,-.4,-3.2,2.35,-5.2,38],t=>{dp.almari(2.25*ss(92.1,92.8,t));nasriAlmari(t,t-92.9);},o],
[96.9,99.3,'dapur',[-3.15,2.92,-6.05,-3.1,2.62,-3.8,70],[-3.05,2.92,-6.05,-3.0,2.62,-3.8,68],t=>{dp.almari(2.25);nasriAlmari(t,t-95.2,1)},o],
[99.3,102,'dapur',[-2.4,3.1,2.4,-2.95,2.95,-5,40],[-2.6,3.1,1.9,-2.95,2.95,-5,40],t=>{dp.almari(2.25);letakV('kacang',dp.rakAlmari(-1.02,1,.16));letakV('susu',dp.rakAlmari(-.58,1,.16));letakV('jagung',dp.rakAlmari(-.1,1,.16));ayahAlmari(t,t-99.5);org('nasri',t,{...diam(t,4),x:-3.95,z:-3.6,ry:.35,senyum:1,L:G.sorak(-1,t,.24),R:G.sorak(1,t,.24)})},o]];
