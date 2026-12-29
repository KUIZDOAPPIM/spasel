// Babak 8 (184.8-260.8 s): soalan kefahaman. Anak-anak berfikir semasa soalan; jawapan disertai babak asal.
import {org,W,diam,G,S1,mix,ss,PI,kaunter,meja,letak,campur,dp,dulangPenuh,KL} from './pentas.js';import {ibuBasuh,nabilaBangku,ayahLetak,ayahBawa,nabilaPeti,ibuPeti} from './AdeganDapur.js';import {tenaga,sihat,cerdas} from './VitaminScene.js';
const K=KL,sh=[0,1,0,13],P=(d,x=.02)=>({v:[-d*x,.02,.36],pol:[d,-.5,.2],tapak:[0,.3,-1],arah:[-d*.4,1,0],b:'tunjuk'});
const fikir=i=>t=>{kaunter();meja({semua:1});const a=i%2,q=S1(t*1.1);org('nabila',t,{...diam(t,3),x:-1.25,z:4.2,ry:.18,...(a?{L:G.pinggang(-1),R:P(1)}:{L:P(-1),R:G.dada(1)}),kepala:[-.08,.12*q,.10],mata:[.3*q,.32],kening:.6,senyum:.8});org('nasri',t,{...diam(t,4),x:1.25,z:4.2,ry:-.18,...(a?{L:P(-1),R:G.pinggang(1)}:{L:G.pinggang(-1),R:P(1)}),kepala:[-.08,-.12*q,-.08],mata:[-.3*q,.32],kening:.5,senyum:.8})};
const F0=[.3,2.6,11.4,0,1.7,3,33],F1=[-.3,2.6,11.0,0,1.7,3,33];
const T0=[184.8,201.7,215.1,227.2,245.0,260.8],J=[null,
 [[201.7,[2.8,3.3,6.2,3.8,2.45,-.6,37],[3.0,3.3,5.8,3.8,2.45,-.6,37],t=>{kaunter();ibuBasuh(t,'ikan')}]],
 [[215.1,[-3.6,2.7,2.6,-6.2,1.7,-4.6,40],[-3.8,2.7,3.0,-5.6,1.6,-3,40],t=>ayahBawa(t,t-211,4.0)]],
 [[227.2,[-4.8,3.2,6.0,-4.6,2.2,-1.8,38],[-4.7,3.2,5.6,-4.6,2.2,-1.8,38],t=>{ayahLetak(t,t-223.9+2,{kepala:[.1,.25,0]});letak('begHijau',-3.1,1.76,-.55,.1,.75);letak('susu',-4.05,2.1+.10*S1(t*3),-.95);org('nasri',t,{...diam(t,4),x:-3.95,z:-2.2,ry:.05,senyum:1,L:{v:[-.28,.15+.12*S1(t*3),.78],pol:[-1,-.4,-.2],tapak:[1,0,.2],b:'buka'},R:{v:[.06,.15+.12*S1(t*3),.78],pol:[1,-.4,-.2],tapak:[-1,0,.2],b:'buka'}})}]],
 [[239.7,[-1.0,2.4,9.2,0,1.25,0,38],[0,2.4,8.9,0,1.25,0,38],t=>tenaga(t,1),1],[242.0,[.8,2.7,10.8,0,2.0,0,41],[.2,2.7,10.6,0,2.0,0,41],t=>sihat(t),1],[245.0,[-.6,2.6,10.6,0,2.0,0,41],[0,2.6,10.4,0,2.0,0,41],t=>cerdas(t,ss(242.6,243,t)),1]],
 [[260.8,[-3.7,3.0,.2,.0,1.3,-4.8,42],[-3.4,3.0,-.2,.0,1.3,-4.8,42],t=>{dp.peti(1.95);nabilaPeti(t,t-256.0,'dulang')}]]];
const B=[];for(let i=1;i<=5;i++){const a=T0[i-1],w=K['w'+i].mula-.25;B.push([a,w,'dapur',F0,F1,fikir(i),{sh,larut:.45,soal:i}]);let z=w;J[i].forEach(([e,c0,c1,f,il],n)=>{B.push([z,e,il?'ilmu':'dapur',c0,c1,f,{sh:il?[0,2,0,8]:[0,1,-2,13],larut:n?.3:.35,soal:i}]);z=e})}
export default B;
