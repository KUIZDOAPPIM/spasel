// Semua lukisan: muka emosi, budak, hati, kucing, alam dan benda
import {PI,D,ln,el,dot,limb,di,clamp,mix,ss,rnd,kry,tulis} from './doodle.js';
const S=Math.sin,C=Math.cos;
export const WE={gembira:'#ffd43b',sedih:'#74b9ff',marah:'#ff6b6b',takut:'#b197fc',malu:'#ffa8d0',cemas:'#ffa94d',tenang:'#8ce99a'};
// ---- muka: emo gembira|senyum|sedih|marah|takut|malu|cemas|tenang ----
export function muka(emo='gembira',o={}){const{m=0,bl=1,lk=[0,0],pipi=true,t=D.t}=o,I=D.ink,g=D.g,gelap=D.kapur&&!o.cerah?'#fffdf2':'#3a3150';D.ink=gelap;const X=44,L={w:6.5,c:gelap,satu:1};
 if(pipi){const q=emo==='malu'?1.45:emo==='marah'?1.25:1,c=emo==='marah'?'#ff5a4d':'#ff8fab';for(const d of[-1,1]){dot(d*70,24,18*q,12*q,c,.6);if(q>1)for(let i=-1;i<2;i++)ln([[d*70+i*9-3,30],[d*70+i*9+3,19]],{w:3,c:'#e8476a',satu:1})}}
 const mata=(d,rx=13,ry=18)=>{dot(d*X+lk[0]*6,lk[1]*5,rx,ry,gelap);const h=D.kapur&&!o.cerah?'#2f5d54':'#fff';dot(d*X-4+lk[0]*6,-7+lk[1]*5,5.6,6.4,h);dot(d*X+5+lk[0]*6,6+lk[1]*5,2.6,2.6,h)};
 const tutup=(d,v)=>ln([[d*X-16,-v*4],[d*X,v*9],[d*X+16,-v*4]],L);
 for(const d of[-1,1]){if(emo==='tenang')tutup(d,1);else if(emo==='senyum')tutup(d,-1);else if(bl<.45)tutup(d,.7);
  else if(emo==='takut'||emo==='cemas'){el(d*X,-2,22,24+(emo==='cemas'&&d>0?5:0),{f:'#ffffff',w:5.5,satu:1});dot(d*X+lk[0]*7+2*S(t*31),lk[1]*6,6.5,7.5,'#3a3150')}
  else if(emo==='malu')mata(d,11,14);else mata(d)}
 if(emo==='sedih'){for(const d of[-1,1]){ln([[d*66,-26],[d*48,-35],[d*30,-42]],L);dot(d*X,15,11,4.5,'#8fd3ff',.95)}const u=(t*.55)%1;if(o.air!==0)for(const d of[-1,1]){const v=(u+(d>0?.5:0))%1;tetes(d*52,16+v*62,.55*ss(0,.15,v)*(1-ss(.85,1,v)))}}
 if(emo==='marah')for(const d of[-1,1])ln([[d*68,-44],[d*46,-32],[d*26,-20]],{...L,w:8});
 if(emo==='takut')for(const d of[-1,1])ln([[d*64,-40],[d*48,-46],[d*32,-48]],L);
 if(emo==='cemas'){for(const d of[-1,1])ln([[d*64,-38],[d*46,-46],[d*30,-52]],L);tetes(92,-34+5*S(t*7),.75);tetes(-96,-14+5*S(t*7+2),.55)}
 const buka=m>.14;if(buka){const h=(emo==='marah'?34:emo==='sedih'?22:40)*m+7,w=emo==='sedih'||emo==='takut'?15:emo==='marah'?24:18+7*m,y=24,tr=emo==='marah'||emo==='sedih'||emo==='cemas'||emo==='takut';ln(tr?[[-w*.7,y+4],[0,y],[w*.7,y+4],[w,y+h*.75],[0,y+h],[-w,y+h*.75]]:[[-w,y],[0,y+3],[w,y],[w*.78,y+h*.72],[0,y+h],[-w*.78,y+h*.72]],{f:'#c9304e',w:5.5,c:gelap,satu:1});if(h>16)dot(0,y+h*.76,w*.46,h*.17,'#ff8fa3')}
 else if(emo==='gembira'||emo==='senyum')ln([[-19,24],[-9,34],[0,37],[9,34],[19,24]],L);else if(emo==='tenang')ln([[-14,26],[0,34],[14,26]],L);else if(emo==='malu')ln([[-13,30],[-6,25],[0,30],[7,25],[13,30]],L);else if(emo==='sedih')ln([[-16,40],[-7,31],[0,29],[7,31],[16,40]],L);else if(emo==='marah')ln([[-20,40],[-9,30],[0,28],[9,30],[20,40]],{...L,w:7.5});else ln([[-22,34],[-14,28],[-6,36],[2,28],[10,36],[20,29]],L);
 D.ink=I}
export function tetes(x,y,s=1,c='#7cc8ff'){if(s<.02)return;di(x,y,s,0,()=>ln([[0,-20],[11,2],[9,13],[0,18],[-9,13],[-11,2]],{f:c,w:5,satu:1}))}
// ---- hati ----
const HP=[[0,-34],[-16,-62],[-52,-74],[-88,-48],[-90,-4],[-58,44],[0,92],[58,44],[90,-4],[88,-48],[52,-74],[16,-62]];
export const hatiKecil=(x,y,s,c='#ff6b81',r=0,o={})=>di(x,y,s,r,()=>ln(HP,{f:c,w:9,satu:1,...o}));
export function hati(x,y,s,c,emo,o={}){const t=D.t,q=o.sq||0;return di(x,y,[s*(1+q*.5)*(o.lebar||1),s*(1-q)*(o.lebar||1)],o.r||0,()=>{const e=o.kaki===0;if(!e){for(const d of[-1,1]){const l=(o.l||0)*d;ln([[d*24,72],[d*27,98],[d*28+l*14,122]],{w:8,satu:1});el(d*34+l*14,126,16,9,{f:'#ffffff',w:6,satu:1})}}
  if(o.tangan!==0){const h=o.h||[[-128,20+10*S(t*5)],[128,20-10*S(t*5)]];h.forEach((p,i)=>{const d=i?1:-1;ln([[d*84,14],[(d*84+p[0])/2+d*8,(14+p[1])/2+10],p],{w:8,satu:1});el(p[0],p[1],11,11,{f:c,w:6,satu:1})})}
  ln(HP,{f:c,w:9});const g=D.g;g.save();g.globalAlpha=.75;g.strokeStyle='#fff';g.lineWidth=11;g.lineCap='round';g.beginPath();g.arc(-50,-32,24,PI*1.02,PI*1.5);g.stroke();g.restore();di(0,-8,.8,0,()=>muka(emo,{cerah:1,...o}))})}
// ---- bola emosi (macam dalam buku) ----
export const bola=(x,y,s,c,emo,o={})=>di(x,y,s,o.r||0,()=>{el(0,0,82,80,{f:c,w:8});di(0,-8,.72,0,()=>muka(emo,{cerah:1,pipi:false,...o}))});
// ---- budak ----
const KL='#ffe0c2';
export const ORG={B:{baju:'#c9e6e1',lengan:'#c9e6e1',seluar:'#7ea8e6',rambut:'#4a3a48'},G:{baju:'#b8dc86',lengan:'#b8dc86',seluar:'#a5d8f8',tudung:'#f6e3b0',dada:1},K:{baju:'#5cc9bd',lengan:'#5cc9bd',kain:'#3aa79b',tudung:'#ffc9de',cermin:1},M:{baju:'#c9a7f2',lengan:'#c9a7f2',kain:'#a77fe0',tudung:'#ffb3a1'},A:{baju:'#8ecae6',lengan:'#8ecae6',seluar:'#5b6b9a',songkok:'#3f3a52',misai:1},R:{baju:'#ffb86b',lengan:'#ffb86b',seluar:'#6a8f6b',rambut:'#6b4430',lurus:1},N:{baju:'#ff9ec4',lengan:'#ff9ec4',kain:'#f277a8',tocang:'#5a3d33'}};
export function budak(jn,o={}){const P=ORG[jn],{x=0,y=0,s=1,r=0,sq=0,lean=0,emo='gembira',m=0,bl=1,lk=[0,0],kaki='diri',l=0,tilt=0,hL=[-92,-92],hR=[92,-92],kulit=KL}=o;
 return di(x,y,[s*(1+sq*.45)*(o.balik?-1:1),s*(1-sq)],r,()=>{const g=D.g,dn=kaki==='duduk'?34:kaki==='peluk'?36:0,sh=-138+dn,tg=()=>{};
  if(o.bayang!==0){g.save();g.globalAlpha=.13*(D.kd===null?1:ss(.5,1,D.kd));g.fillStyle=D.kapur?'#000':'#3a3150';g.beginPath();g.ellipse(0,4,kaki==='diri'?78:104,13,0,0,7);g.fill();g.restore()}
  g.save();g.translate(0,dn);g.rotate(lean);
  const celana=P.seluar||P.kain;
  if(kaki==='diri')for(const d of[-1,1]){const a=l*d;limb([[d*23,-72],[d*25,-40],[d*26+a*16,-14-Math.max(0,a)*12]],27,celana);el(d*33+a*18,-7-Math.max(0,a)*14,25,13,{f:'#ffffff',w:6.5,satu:1})}
  // badan
  if(P.kain)ln([[-40,sh+dn*-1],[0,-150],[40,-138],[56,-70],[64,-26],[0,-18],[-64,-26],[-56,-70]],{f:P.baju});else ln([[-38,-142],[0,-148],[38,-142],[50,-96],[52,-58],[0,-52],[-52,-58],[-50,-96]],{f:P.baju});
  if(P.dada){ln([[-51,-84],[-31,-90],[-30,-122],[30,-122],[31,-90],[51,-84],[53,-56],[0,-50],[-53,-56]],{f:P.seluar,w:6});ln([[-13,-104],[13,-104],[11,-82],[-11,-82]],{cl:true,w:4.5,satu:1})}
  if(jn==='B')hatiKecil(2,-100,.2,'#ff7a8a');
  if(jn==='A')ln([[0,-140],[1,-100],[0,-60]],{w:4,satu:1});
  if(kaki==='duduk')for(const d of[-1,1]){limb([[d*20,-60],[d*54,-56],[d*72,-46]],27,celana);el(d*88,-44,15,22,{f:'#ffffff',w:6.5,satu:1})}
  if(kaki==='peluk')for(const d of[-1,1]){limb([[d*24,-62],[d*34,-104],[d*32,-54]],27,celana);el(d*40,-42,24,13,{f:'#ffffff',w:6.5,satu:1})}
  const lengan=(d,h)=>{const a=[d*42,-128],n=o.lentik??16,mx=(a[0]+h[0])/2,my=(a[1]+h[1])/2,L=Math.hypot(h[0]-a[0],h[1]-a[1])||1,nx=-(h[1]-a[1])/L,ny=(h[0]-a[0])/L,q=[mx-nx*n*d*-1,my-ny*n*d*-1+4];limb([a,q,h],17,kulit,{lw:6});limb([a,[mix(a[0],q[0],.55),mix(a[1],q[1],.55)],[mix(a[0],q[0],.95),mix(a[1],q[1],.95)]],22,P.lengan,{lw:6});el(h[0],h[1],15,15,{f:kulit,w:6,satu:1})};
  const dpn=o.depan||hL[1]<-170||hR[1]<-170;if(!dpn&&kaki!=='peluk'){lengan(-1,hL);lengan(1,hR)}
  // kepala
  g.save();g.translate(0,-226);g.rotate(tilt);
  if(P.tudung){ln([[-6,-112],[-74,-88],[-112,-24],[-108,42],[-84,84],[-52,112],[0,122],[52,112],[84,84],[108,42],[112,-24],[74,-88]],{f:P.tudung,w:8});el(0,2,83,77,{f:kulit,w:6.5});ln([[-64,82],[-20,98],[34,92]],{w:4.5,satu:1})}
  else{if(P.tocang)for(const d of[-1,1])ln([[d*88,-28],[d*138,-44],[d*150,4],[d*128,48],[d*102,22]],{f:P.tocang});for(const d of[-1,1])el(d*96,10,17,21,{f:kulit,w:6.5});el(0,0,98,88,{f:kulit,w:8});
   if(P.songkok){ln([[-92,-32],[-84,-92],[-60,-118],[0,-124],[60,-118],[84,-92],[92,-32],[0,-46]],{f:P.songkok,tajam:false})}
   else if(P.lurus)ln([[-101,6],[-106,-54],[-62,-108],[6,-118],[72,-100],[106,-48],[101,8],[84,-34],[44,-50],[20,-36],[-14,-54],[-40,-34],[-82,-36]],{f:P.rambut});
   else if(P.tocang){ln([[-100,2],[-100,-54],[-56,-102],[0,-110],[56,-102],[100,-54],[100,2],[78,-38],[0,-62],[-78,-38]],{f:P.tocang});for(const d of[-1,1])hatiKecil(d*98,-34,.2,'#ffd43b')}
   else{const q=[],n=8;for(let i=0;i<n;i++){const a=PI*1.02+(i+.5)/n*PI*.96,X=C(a)*106,Y=S(a)*96-6;for(const b of[-1.25,-.62,0,.62,1.25])q.push([X+C(a+b)*27,Y+S(a+b)*27])}q.push([86,-24],[66,-52],[40,-38],[16,-60],[-12,-42],[-38,-60],[-62,-40],[-84,-26]);ln(q,{f:P.rambut});for(const[a,b]of[[-52,-88],[2,-98],[54,-84]])ln([[a-12,b+4],[a-2,b-9],[a+9,b],[a+1,b+7]],{w:4,c:D.kapur?'#fffdf2':'#8a7488',satu:1})}}
  di(0,14,P.tudung?.78:.86,0,()=>muka(emo,{m,bl,lk,cerah:1,air:o.air}));
  if(P.cermin)for(const d of[-1,1]){el(d*35,14,26,25,{w:5.5,satu:1})}if(P.cermin)ln([[-9,12],[9,12]],{w:5.5,satu:1});if(P.misai&&m<.14)ln([[-24,33],[-10,28],[0,31],[10,28],[24,33]],{w:9,satu:1});
  o.kepala&&o.kepala();g.restore();
  if(dpn&&kaki!=='peluk'){lengan(-1,hL);lengan(1,hR)}if(kaki==='peluk'&&o.peluk!==0)limb([[-54,-112],[-52,-84],[0,-72],[52,-84],[54,-112]],19,P.lengan,{lw:6});
  o.lepas&&o.lepas();g.restore()})}
// ---- kucing ----
export function kucing(x,y,s,o={}){const t=D.t,c=o.c||'#ffc48a',{m=0,emo='gembira',bl=1,balik=1}=o;di(x,y,[s*balik*(1+(o.sq||0)*.4),s*(1-(o.sq||0))],0,()=>{const e=S(t*3.2);limb([[46,-20],[88,-18],[104,-62],[92+20*e,-104]],15,c);ln([[-46,-6],[-52,-60],[-26,-96],[26,-96],[54,-56],[50,-6]],{f:c});dot(0,-34,22,26,'#fff3e2',.9);for(const d of[-1,1])el(d*22,-5,17,10,{f:'#fffaf0',w:6,satu:1});ln([[-70,-150],[-68,-212],[-32,-184],[0,-190],[32,-184],[68,-212],[70,-150]],{f:c,tajam:true});el(0,-134,82,64,{f:c,w:8});for(const i of[-1,0,1])ln([[i*15,-192],[i*12,-174]],{w:6,c:'#d9853b',satu:1});di(0,-134,.74,0,()=>muka(emo,{m,bl,cerah:1}));for(const d of[-1,1])for(const i of[0,1])ln([[d*70,-126+i*13],[d*104,-132+i*19]],{w:4,satu:1})})}
// ---- alam ----
export function matahari(x,y,s,o={}){const t=D.t;di(x,y,s,0,()=>{for(let i=0;i<12;i++){const a=i*PI/6+t*.25,r=i%2?152:168;ln([[C(a-.13)*112,S(a-.13)*112],[C(a)*r,S(a)*r],[C(a+.13)*112,S(a+.13)*112]],{f:'#ffb84d',w:6,satu:1,tajam:true})}el(0,0,98,98,{f:'#ffe066',w:8});di(0,0,.95,0,()=>muka(o.emo||'gembira',{cerah:1,...o}))})}
export const awan=(x,y,s,o={})=>di(x,y,s,0,()=>{ln([[-130,44],[-158,8],[-128,-32],[-84,-34],[-56,-82],[6,-88],[44,-52],[92,-62],[136,-24],[150,18],[122,48],[0,56]],{f:o.c||'#ffffff',w:o.w??7});if(o.emo)di(0,-4,.72,0,()=>muka(o.emo,{cerah:1,...o}))});
export const bunga=(x,y,s,c,o={})=>di(x,y,s,o.r||0,()=>{const h=o.h??120;ln([[0,0],[5,-h*.5],[0,-h]],{w:9,c:D.kapur?'#a8f0b0':'#4fae5a',satu:1});ln([[2,-h*.4],[34,-h*.62],[44,-h*.4],[16,-h*.3]],{f:'#8fdc7c',w:5.5,satu:1});di(0,-h,1,.1*S(D.t*2+x),()=>{for(let i=0;i<6;i++){const a=i*PI/3+.3;el(C(a)*40,S(a)*40,25,19,{f:c,w:6,r:a,satu:1})}el(0,0,25,25,{f:'#ffe066',w:5.5,satu:1});if(o.emo){dot(-8,-2,3,4);dot(8,-2,3,4);ln([[-6,6],[0,10],[6,6]],{w:3.5,satu:1})}})});
export const bintang=(x,y,s,c='#ffd43b',r=0,o={})=>di(x,y,s,r,()=>{const p=[];for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?26:56;p.push([C(a)*q,S(a)*q])}ln(p,{f:c,w:6.5,tajam:true,satu:1});if(o.emo)di(0,2,.36,0,()=>muka(o.emo,{pipi:false,cerah:1}))});
export function nota(x,y,s,c,r=0,dbl=0){di(x,y,s,r,()=>{el(-14,30,18,14,{f:c,w:6,r:-.3,satu:1});ln([[2,26],[3,-46]],{w:7,satu:1});if(dbl){el(40,22,18,14,{f:c,w:6,r:-.3,satu:1});ln([[56,18],[57,-54]],{w:7,satu:1});ln([[3,-46],[57,-54]],{w:13,satu:1})}else ln([[3,-46],[16,-26],[32,-18],[26,-2]],{w:7,satu:1})})}
export function pelangi(x,y,R,k=1,o={}){const g=D.g,c=['#ff6b81','#ff9f43','#ffe066','#7bed8f','#62b6ff','#b48cf2'],n=Math.max(2,Math.round(34*k)),w=o.w||R*.075;if(k<=.01)return;c.forEach((q,i)=>{const r=R-i*w*.93,p=[];for(let j=0;j<=n;j++){const a=PI+j/34*PI;p.push([x+C(a)*r+1.6*S(j*1.7+i+D.f),y+S(a)*r+1.6*C(j*2.1+i+D.f)])}g.save();g.lineCap='round';g.lineJoin='round';g.lineWidth=w*1.04;g.strokeStyle=kry(q);g.beginPath();p.forEach((v,j)=>j?g.lineTo(...v):g.moveTo(...v));g.stroke();g.restore()});for(const r of[R+w*.5,R-5.45*w*.93-w*.05]){const p=[];for(let j=0;j<=n;j++){const a=PI+j/34*PI;p.push([x+C(a)*r,y+S(a)*r])}ln(p,{w:7,satu:1})}}
export const krayon=(x,y,s,c,r=0,o={})=>di(x,y,s,r,()=>{if(o.kaki)for(const d of[-1,1]){ln([[d*18,120],[d*20,146],[d*22,160]],{w:8,satu:1});el(d*28,164,15,8,{f:'#fff',w:6,satu:1})}if(o.h)o.h.forEach((h,i)=>{const d=i?1:-1;ln([[d*46,20],[d*76,24],h],{w:8,satu:1});el(h[0],h[1],10,10,{f:c,w:5.5,satu:1})});ln([[-24,-104],[-9,-152],[9,-152],[24,-104]],{f:c,w:7,tajam:true,satu:1});ln([[-46,-104],[46,-104],[46,122],[-46,122]],{f:c,w:8,tajam:true});for(const v of[-84,104])ln([[-45,v],[0,v+5],[45,v]],{w:5.5,satu:1});if(o.emo)di(0,4,.6,0,()=>muka(o.emo,{cerah:1,...o}))});
export const pokok=(x,y,s,c='#8fdc7c',o={})=>di(x,y,s,0,()=>{ln([[-22,0],[-16,-120],[18,-120],[26,0]],{f:'#c08a5a',w:7});ln([[-30,-110],[-98,-128],[-118,-196],[-82,-246],[-44,-300],[28,-308],[78,-262],[116,-210],[104,-140],[40,-108]],{f:c,w:8});if(o.emo)di(0,-200,.8,0,()=>muka(o.emo,{cerah:1,...o}));else ln([[-40,-210],[-22,-196],[-4,-212]],{w:5,satu:1})});
export const rumah=(x,y,s)=>di(x,y,s,0,()=>{ln([[-130,0],[-130,-150],[130,-150],[130,0]],{f:'#ffe9b8',tajam:true,w:8});ln([[-168,-140],[0,-268],[168,-140]],{f:'#ff8a80',tajam:true,w:8});ln([[-34,0],[-34,-88],[0,-108],[34,-88],[34,0]],{f:'#c08a5a',w:7});dot(20,-46,5);for(const d of[-1,1])ln([[d*84-24,-116],[d*84+24,-116],[d*84+24,-70],[d*84-24,-70]],{f:'#bfe8ff',tajam:true,w:6});hatiKecil(0,-186,.26,'#ffffff')});
export const payung=(c='#ff8fab')=>{ln([[0,0],[0,-190]],{w:9,satu:1});ln([[0,0],[4,16],[18,16],[20,2]],{w:9,satu:1});ln([[-170,-176],[-140,-262],[-60,-318],[0,-330],[60,-318],[140,-262],[170,-176],[116,-194],[58,-172],[0,-194],[-58,-172],[-116,-194]],{f:c,w:8});for(const d of[-1,1])ln([[0,-326],[d*36,-260],[d*58,-174]],{w:5,satu:1})};
export const hadiah=(x,y,s,o={})=>di(x,y,s,0,()=>{const b=o.buka||0;ln([[-70,0],[-70,-96],[70,-96],[70,0]],{f:o.c||'#8ecbff',tajam:true,w:8});ln([[-13,0],[-13,-96],[13,-96],[13,0]],{f:'#ff8fab',tajam:true,w:5.5});di(0,-98-b*90,1,b*.5,()=>{ln([[-82,0],[-82,-34],[82,-34],[82,0]],{f:o.c||'#8ecbff',tajam:true,w:8});for(const d of[-1,1])ln([[0,-34],[d*48,-74],[d*56,-38]],{f:'#ff8fab',w:6.5})})});
export const mikrofon=()=>{ln([[-8,8],[-6,60],[6,60],[8,8]],{f:'#8a86a8',w:6,tajam:true,satu:1});el(0,-8,21,22,{f:'#d6d3ea',w:6.5,satu:1});ln([[-14,-14],[12,2]],{w:3,satu:1});ln([[-6,-26],[18,-8]],{w:3,satu:1})};
export const belon=(x,y,s,c,o={})=>di(x,y,s,.06*S(D.t*1.6+x),()=>{ln([[0,96],[8,150],[-6,200],[4,250]],{w:4.5,satu:1});ln([[-9,104],[0,90],[9,104]],{f:c,w:6,tajam:true,satu:1});el(0,0,78,92,{f:c,w:7.5});const g=D.g;g.save();g.globalAlpha=.7;g.strokeStyle='#fff';g.lineWidth=10;g.lineCap='round';g.beginPath();g.arc(-20,-24,36,PI*1.0,PI*1.4);g.stroke();g.restore();if(o.emo)di(0,0,.72,0,()=>muka(o.emo,{cerah:1,...o}))});
export const rama=(x,y,s,c)=>{const k=.35+.65*Math.abs(S(D.t*9+x));di(x,y,s,.2*S(D.t*2+x),()=>{for(const d of[-1,1]){ln([[0,-4],[d*26*k,-50],[d*66*k,-46],[d*60*k,-6],[d*20*k,4]],{f:c,w:6,satu:1});ln([[0,4],[d*36*k,10],[d*42*k,40],[d*14*k,36]],{f:'#fff3a3',w:6,satu:1})}ln([[0,-16],[0,26]],{w:10,satu:1});for(const d of[-1,1])ln([[0,-16],[d*8,-34],[d*18,-42]],{w:4,satu:1})})};
export function coret(x,y,R,k,c,w=11,sd=1){const g=D.g;if(k<=0)return;const n=Math.floor(150*k);g.save();g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<=n;i++){const a=i*.62+rnd(sd,D.f%3)*2,r=R*(.35+.65*Math.abs(S(i*.137+sd+D.f%3*.7)));const X=x+C(a)*r*1.3+R*.16*S(i*.21),Y=y+S(a)*r*.66+R*.12*C(i*.17);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.restore()}
export function pensel(x,y,s=1){di(x,y,s,.62,()=>{ln([[0,0],[-17,-46],[17,-46]],{f:'#ffe2bd',w:6,tajam:true,satu:1});dot(0,-6,5,8);ln([[-17,-46],[-17,-210],[17,-210],[17,-46]],{f:'#ffd43b',w:6.5,tajam:true,satu:1});ln([[-17,-210],[-17,-232],[17,-232],[17,-210]],{f:'#cfd4e6',w:6,tajam:true,satu:1});ln([[-17,-232],[-14,-258],[14,-258],[17,-232]],{f:'#ff8fab',w:6,satu:1})})}
