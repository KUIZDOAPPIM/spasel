// Babak 2 (14-33.6 s): Nabila masuk ke dapur dan melihat keluarganya
import {dp,org,W,diam,jalan,G,S1,C1,mix,ss,PI,clamp,kaunter,meja,letak,lap} from './pentas.js';import {ibuBasuh,nabilaBangku,ayahBawa,nasriBawa,ayahLetak,BK} from './AdeganDapur.js';
const SH=[0,1,-2,13],o={sh:SH};
export default [
[14,17.3,'dapur',[-4.4,2.7,.6,-7.0,2.1,-6.0,38],[-4.8,2.5,1.0,-6.6,1.8,-5.0,36],t=>{dp.meja(false);const u=t-14,k=clamp(u/3.0),z=mix(-9.6,-4.3,k);org('nabila',t,{...jalan(W.nabila,t,5.3/3.0),x:mix(-7.3,-6.5,k),z,ry:.15,senyum:.95,kepala:[0,.25,0]})},{sh:SH,larut:.7}],
[17.3,19.5,'dapur',[1.2,3.2,7.6,3.0,2.6,-1,36],[1.7,3.1,6.9,3.3,2.6,-1,36],t=>{kaunter();ibuBasuh(t,'ikan');const k=clamp((t-17.3)/1.7);org('nabila',t,{...(k<1?jalan(W.nabila,t,1.5):diam(t,3)),x:mix(-1.3,1.15,k),z:mix(-2.6,-1.5,k),ry:mix(1.15,.95,k),senyum:.95});letak('bangku',2.3,0,-.8)},o],
[19.5,21.1,'dapur',[3.1,3.5,3.6,4.25,2.72,0,38],[3.4,3.45,3.3,4.25,2.72,0,37],t=>{kaunter();ibuBasuh(t,'ikan')},o],
[21.1,22.6,'dapur',[5.7,3.5,3.5,4.5,2.72,0,38],[5.5,3.5,3.2,4.5,2.72,0,37],t=>{kaunter({daging:0});ibuBasuh(t,'daging')},o],
[22.6,24.6,'dapur',[3.4,3.4,3.5,3.8,2.45,.1,36],[3.9,3.5,4.6,4.0,2.6,-.1,36],t=>{kaunter({sawi:0});ibuBasuh(t,'sayur');nabilaBangku(t,{ry:.7,kepala:[.10,.2,0],R:G.dada(1)})},o],
[24.6,29.2,'dapur',[-3.6,2.7,2.6,-6.6,2.4,-5,40],[-3.9,2.8,3.2,-5.6,2.4,-3,38],t=>{ayahBawa(t,t-24.6,4.2)},o],
[29.2,31.5,'dapur',[-4.0,2.2,1.6,-6.4,1.65,-4.6,38],[-4.2,2.3,2.0,-6.0,1.6,-3.4,38],t=>{dp.meja(false);const u=t-29.2,k=clamp(u/2.4);nasriBawa(t,mix(-6.9,-6.0,k),mix(-6.9,-3.4,k),.25,1.5)},o],
[31.5,33.6,'dapur',[-4.9,3.0,5.4,-4.9,2.65,-2,36],[-4.8,3.0,4.9,-4.9,2.65,-2,36],t=>{const u=t-31.5;ayahLetak(t,u+2.2,{kepala:[.1,.3,0]});letak('begHijau',-3.1,1.76,-.55,.1,.75);const q=clamp(u/1.5);letak('susu',mix(-3.75,-3.95,q),1.76+.42*Math.sin(Math.PI*Math.min(1,.3+q*.7)),mix(-1.35,-1.1,q));org('nasri',t,{...diam(t,4),x:-3.85,z:-2.1,ry:-.15,senyum:.95,L:{v:[-.10,.10,.85],pol:[-1,-.4,-.2],tapak:[1,0,.2],b:'buka'},R:{v:[.05,.10,.85],pol:[1,-.4,-.2],tapak:[-1,0,.2],b:'buka'},kepala:[.05,-.25,0]})},o]];
