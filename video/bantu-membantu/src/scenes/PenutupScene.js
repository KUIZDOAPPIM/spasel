// Babak 9 (260.8-281 s): keluarga bahagia, keluarga saling membantu
import {org,W,diam,G,S1,C1,mix,ss,PI,kaunter,meja,jalan} from './pentas.js';import {barisan} from './BacaScene.js';
export default [
[260.8,266.8,'dapur',[1.2,3.1,13.2,0,3.0,2,34],[-.6,3.0,12.4,0,3.0,2,34],t=>{kaunter();meja({semua:1});barisan(t,2)},{sh:[0,1,0,14],larut:.5}],
[266.8,281,'laman',[-3.5,3.4,19.5,0,3.7,3,36],[1.5,3.2,17.2,0,3.6,3,36],t=>{[['ayah',-2.5,2],['nabila',-.85,3],['nasri',.8,4],['ibu',2.4,1]].forEach(([n,x,s],i)=>org(n,t,{...diam(t,s),x,z:6.4,ry:-x*.06,senyum:1,...(i%2?{R:G.lambai(1,t+i*.3)}:{L:G.lambai(-1,t+i*.3)})}))},{sh:[0,2,3,17],larut:.7,sinar:.10}]];
