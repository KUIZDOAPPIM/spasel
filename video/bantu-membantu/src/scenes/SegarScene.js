// Babak 3 (33.6-45 s): "Wah, segarnya sayuran dan ikan-ikan ini!"
import {org,W,diam,G,S1,mix,ss,kaunter,letak,campur,cekup,V3} from './pentas.js';import {ibuBasuh,nabilaBangku} from './AdeganDapur.js';
const o={sh:[0,1,-2,13]};const ibu=(t,p={})=>org('ibu',t,{...diam(t,1),x:4.2,z:-.80,ry:-.35,senyum:.9,L:G.dada(-1),...p});
const wah=(t,p={})=>nabilaBangku(t,{ry:.12,L:G.sorak(-1,t,.24),R:G.sorak(1,t,.24),kepala:[.10,.12,.03],senyum:1,kening:.8,...p});
export default [
[33.6,36.5,'dapur',[2.5,3.4,4.6,2.7,2.75,-.7,32],[2.6,3.3,4.1,2.7,2.8,-.7,32],t=>{kaunter();ibu(t);wah(t)},o],
[36.5,38.8,'dapur',[3.2,3.4,5.0,3.5,2.8,-.5,34],[3.6,3.4,4.5,3.6,2.8,-.5,34],t=>{kaunter({ikan2:0});const y=2.62+.05*S1(t*2.2);letak('ikan',4.35,y,.05,-.12,1,.15,.10);ibu(t,{ry:-.05,L:cekup(-1,V3(4.0,y-.06,.02),{tapak:[.3,1,0]}),R:cekup(1,V3(4.68,y-.02,.02),{tapak:[-.3,1,0]}),senyum:1});wah(t,{ry:.6,kepala:[-.02,.12,.03]})},{...o,kilau:[[2.0,2.75,.9],[2.9,2.85,.8],[4.0,2.85,.2],[4.8,2.75,.2],[4.5,3.0,.2]]}],
[38.8,41.9,'dapur',[4.3,3.4,3.7,2.95,2.95,-.75,32],[4.2,3.4,3.4,2.95,2.95,-.75,32],t=>{kaunter();ibu(t);nabilaBangku(t,{ry:.75,L:G.dada(-1),R:campur(G.dada(1),G.tunjuk(1,.5,.0,.55),ss(39,39.4,t)),senyum:1,kepala:[-.14,.1,0]})},o],
[41.9,45,'dapur',[3.5,3.6,3.2,3.95,3.45,-.8,32],[3.55,3.6,2.6,3.95,3.5,-.8,32],t=>{kaunter();ibu(t,{ry:-.15,senyum:1,kepala:[.05,-.25+.05*S1(t*1.5),.06*S1(t*1.3)],L:G.dada(-1)});nabilaBangku(t,{ry:.75})},o]];
