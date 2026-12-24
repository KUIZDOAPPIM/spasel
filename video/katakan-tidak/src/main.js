// Katakan TIDAK! – garis masa, kamera, aksi, karaoke. window.lukis(t) melukis satu bingkai pada saat t.
import {T,clamp,mix,ss,pop,back,rng} from './asas.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {murid,katak} from './watak.js';import * as S from './set.js';import * as Z from './set2.js';
await Promise.all([700,800].map(w=>document.fonts.load(`${w} 40px Baloo`)));
const L=await(await fetch('lagu.json')).json(),W=1920,HH=1080,BP=.43966,B0=12.4489,PI=Math.PI;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.02;
const env=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture,cam=new T.PerspectiveCamera(35,W/HH,.1,140);
const buat={halaman:Z.halaman,kolam:Z.kolam,komik:Z.komik,langit:Z.langit,pentas:S.pentas},ada={},set=k=>ada[k]||(ada[k]=buat[k](env));
const G=murid({gaya:'panjang',shirt:0xf0559f,trim:0xff9ccb,jubah:0x7b5cd6}),B=murid({gaya:'jambul',jubah:0xe5342f}),G2=murid({gaya:'tudung',shirt:0xb6a3e0,trim:0x8f78c9,jubah:0x20b2aa}),B2=murid({gaya:'songkok',shirt:0xb6a3e0,trim:0xffffff,tag:true,jubah:0xff922b}),CG=murid({gaya:'tudung',shirt:0x1fa39a,trim:0x137a73,tdg:0xffe0a3,dewasa:true});
const K=[katak(),katak(0xffc93c,0xfff3c4,0x4dabf7),katak(0x38bdb0,0xd9fff5,0xffa94d)],ORG=[G,B,G2,B2,CG,...K];
const tgn=Z.tangan(),lrg=Z.larang(1),crg=Z.corong(),per=[0,1,2,3].map(i=>Z.perisai([0xff7ac0,0x59b8ff,0xb79bff,0xffc457][i])),gel=[0,1,2,3,4].map(()=>Z.gelang()),PROP=[tgn,lrg,crg,...per,...gel];
const bt=t=>(t-B0)/BP,kelip=(t,s)=>{const c=2.7+s*.6,u=(t+s*1.3)%c;return u<.16?Math.abs(u-.08)/.08:1};
const mulut=t=>{const i=Math.max(0,t*30),a=i|0;return mix(L.mulut[a]||0,L.mulut[a+1]||0,i-a)};
const jerit=t=>{for(const[a,b]of L.jerit)if(t>=a-.02&&t<b+.35)return[t-a,b-a];return null};
const kuasa=t=>{const j=jerit(t);return j?(1-ss(j[1]*.7,j[1]+.35,j[0]))*ss(-.02,.05,j[0]):0};
const muncul=(t,a)=>Math.max(.001,pop(t,a));
// ---- gaya badan ----
const XX={hL:[.33,1.72,.82],hR:[-.33,1.77,1.02],sh:[.1,.26],pL:[-1,-1,0],pR:[1,-1,0]};
const pinggang={hL:[-.6,1.0,.2],hR:[.6,1.0,.2],pL:[-1,.1,-.2],pR:[1,.1,-.2],rL:[1,0,.3],rR:[-1,0,.3]};
const henti=i=>i?{hR:[.3,1.62,1.12],w:[0,-1.35],rR:[0,1,.2]}:{hL:[-.3,1.62,1.12],w:[-1.35,0],rL:[0,1,.2]};
const henti2={hL:[-.38,1.6,1.1],hR:[.38,1.6,1.1],w:[-1.35,-1.35],rL:[0,1,.2],rR:[0,1,.2]};
const angkat=(t,s=0)=>{const b=bt(t);return{hL:[-.85-.1*Math.sin(PI*b+s),2.5,.35],hR:[.85+.1*Math.sin(PI*b+s),2.5,.35],pL:[-1,0,-.2],pR:[1,0,-.2]}};
const lambai=(t,i)=>i?{hR:[.95+.16*Math.sin(t*9),2.25,.45],pR:[1,-.6,0]}:{hL:[-.95+.16*Math.sin(t*9),2.25,.45],pL:[-1,-.6,0]};
const ajak=(t,i)=>{const s=.5+.5*Math.sin(PI*bt(t));const v=[(i?1:-1)*(.75-.2*s),1.75+.25*s,.75];return i?{hR:v,rR:[-.4,0,-1]}:{hL:v,rL:[.4,0,-1]}};
const joget=(t,s=0)=>{const b=bt(t),h=Math.abs(Math.sin(PI*b)),d=Math.sin(PI*b/2+s*PI);return{y:.09*h,sq:.05*(1-h)*(1-h),lean:.07*d,hz:.05*d,hy:.1*d,hL:[-.66,1.18+.14*d,.42],hR:[.66,1.18-.14*d,.42],l:[.1*d,-.1*d],mouth:mulut(t),blink:kelip(t,s)}};
const cam0=(t,s=0)=>{const q=Math.sin(t*1.8+s);return{y:0,sq:.012*q,lean:.02*q,hz:.03*Math.sin(t*1.3+s),hy:.08*Math.sin(t*.9+s),blink:kelip(t,s),mouth:mulut(t)}};
// letak: gabung tarian + gaya; semasa jeritan semua silang tangan dan marah
function L1(k,t,s,p={},q={}){const u=kuasa(t);let o={...joget(t,s),...p,...q};if(u>.02&&!q.tetap)o={...o,...XX,w:[0,0],rL:undefined,rR:undefined,marah:1,mouth:u>.3?1:0,sq:-.05*u,y:(p.y||0)+.18*Math.sin(PI*clamp((jerit(t)[0])/.3)),lean:0,hz:0,hx:-.08*u,blink:1};o.y+=(q.dy||0);k.g.visible=true;k.pose(o)}
function kk(k,t,s,p={}){const b=bt(t)*.5+s*.5,h=Math.abs(Math.sin(PI*b)),u=kuasa(t);k.g.visible=true;k.pose({ y:.55*h,sq:.16*Math.pow(1-h,3)-.05*h,a:[.6+.9*h,.6+.9*h],blink:kelip(t,s+4),mouth:u>.3?1:0,marah:u>.3?1:0,...p,...(p.dy?{y:.55*h+p.dy}:{})})}
const letak=(o,x,y,z,s=1,ry=0)=>{o.visible=true;o.position.set(x,y,z);Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.rotation.set(0,ry,0);return o};
const q1=new T.Quaternion(),e1=new T.Euler();
function pegang(k,i,o,s,rot,off){const h=k.hold[i];h.add(o);o.visible=true;h.updateWorldMatrix(true,false);h.getWorldQuaternion(q1).invert();o.scale.setScalar(s);o.quaternion.copy(q1).multiply(new T.Quaternion().setFromEuler(e1.set(...rot)));o.position.set(...off).applyQuaternion(q1)}
// cerita sentuhan: ikon tangan menghampir, dihalang perisai dan tanda larangan sebelum sampai
function cerita(t,a,k,d,s){const u=t-a,tegas=ss(1.95,2.2,u),kn=d>0;letakTangan(u,d,tegas);
 L1(k,t,s,{x:-d*1.35,z:1.0,ry:d*mix(.28,.42,tegas)},tegas<.5?{marah:-.8,lean:-d*.09*ss(.4,1.4,u),mouth:0,hL:[-.24,1.35,.62],hR:[.24,1.38,.66],look:[d*.9,0],y:0,sq:0}:{...henti2,marah:.95,y:0,look:[d*.4,0],hx:-.04});
 const pk=pop(t,a+2.0,.35);if(pk>0){const q=letak(per[k===G?0:1],-d*1.35,1.75,1.0,1.95*Math.max(.001,pk));q.set(t,1)}}
function letakTangan(u,d,tegas){const m=ss(.1,1.7,u),lari=ss(2.0,2.35,u),x=d*(mix(5.6,2.3,m)+lari*.35),g=.05*Math.sin(u*22)*lari*(1-ss(2.5,3.2,u));letak(tgn,x+g,2.0+.08*Math.sin(u*3),1.1,1.15);tgn.rotation.set(0,d>0?0:PI,.06*Math.sin(u*4));const p=back((u-2.35)/.35);if(u>2.35)letak(lrg,x,2.0,1.75,.98*Math.max(.001,p))}
function suara(t,a,x,y,z,d){for(let i=0;i<5;i++){const u=((t-a)*.95+i/5)%1;if(t<a+i*.12)continue;const o=letak(gel[i],x+d*u*3.6,y+u*.35,z+u*.7,.35+u*1.45,d*1.15);o.material.opacity=(1-u)*.9;o.material.color.set([0xffd43b,0xff8a1f,0xff5d8f,0x4dabf7,0x51cf66][i])}}
const duaK=(t,dx,z,A={},C={})=>{L1(G,t,0,{x:-dx,z,ry:.1},A);L1(B,t,1,{x:dx,z,ry:-.1},C)};
const empat=(t,z,A=[{},{},{},{}])=>{[[G,-1.25,.4],[B,1.25,.4],[G2,-3.35,-.5],[B2,3.35,-.5]].forEach(([k,x,dz],i)=>L1(k,t,i%2+i*.1,{x,z:z+dz,ry:-x*.07},A[i]))};
const tigaKatak=(t,f=()=>({}))=>K.forEach((k,i)=>kk(k,t,i%2,{x:(i-1)*3.1,z:i===1?.7:.2,dy:.14,...f(i)}));
const hero=(t,ks,f=1)=>ks.forEach((k,i)=>k.jubah(true,t+i*.7,f));
const HC='#8fd0ff';
const SY=[
[0,3.6,'halaman',[-.5,3.0,8.0,-.1,2.55,1,32],[-.2,2.95,7.1,.05,2.55,1,32],t=>{G.g.visible=B.g.visible=true;G.pose({...cam0(t,0),x:-1.25,z:1.1,ry:.14,...lambai(t,0),hR:[.6,1.2,.6]});B.pose({...cam0(t,1),mouth:0,x:1.35,z:.8,ry:-.2,...lambai(t+.4,1),look:[-.4,0]})}],
[3.6,11.62,'halaman',[0,3.7,13.6,0,3.0,0,33],[0,3.4,11.9,0,2.9,0,33],t=>{const x=t>6.5&&t<8.6;[[G,-4.35,.28,0],[B,4.35,-.28,1]].forEach(([k,X,ry,s])=>{k.g.visible=true;k.pose({...cam0(t,s),mouth:s?0:mulut(t),x:X,z:1.4,ry,...(x?{...XX,marah:.9}:s?{hL:[-1.0,1.75,.55],pL:[-.3,-1,0]}:{hR:[1.0,1.75,.55],pR:[.3,-1,0]}),y:.16*Math.sin(PI*clamp((t-6.5)/.35))})})}],
[11.62,14.95,'kolam',[-1.6,3.0,11,0,1.7,0,34],[1.0,2.5,9,0,1.75,0,34],t=>tigaKatak(t,i=>({mouth:.55,x:(i-1)*3.1,...(t<12.4+i*.44?{y:mix(6,.14,Math.min(1,Math.pow(clamp((t-11.75-i*.44)/.65),2))),a:[2.2,2.2]}:{})}))],
[14.95,18.46,'halaman',[-1.2,3.1,9.4,0,2.45,.8,33],[.3,2.9,8.6,0,2.4,.8,33],t=>duaK(t,1.5,1)],
[18.46,22.0,'halaman',[3.2,2.6,9.0,.3,2.5,.8,33],[1.4,2.5,8.5,.1,2.45,.8,33],t=>duaK(t,1.55,1,{...henti(1),marah:.75},{...henti(0),marah:.75})],
[22.0,24.85,'halaman',[0,3.4,11.6,0,2.55,0,34],[0,3.2,10.4,0,2.45,0,34],t=>{const m=(k,a,d)=>({dy:0,x:d*mix(8,3.35,ss(a,a+.8,t)),l:t<a+.8?[.6*Math.sin(t*16),-.6*Math.sin(t*16)]:[0,0],...(t>a+.8?lambai(t,d>0?1:0):{})});empat(t,.6,[ajak(t,0),ajak(t,1),m(G2,22.3,-1),m(B2,22.75,1)])}],
[24.85,28.95,'halaman',[-2.2,1.7,10.6,0,2.7,0,34],[1.6,1.9,10.2,0,2.6,0,34],t=>{empat(t,.6,[pinggang,pinggang,pinggang,pinggang]);[[-1.25,1.0],[1.25,1.0],[-3.35,.1],[3.35,.1]].forEach(([x,z],i)=>{const k=pop(t,25.6+i*.42);if(k>0)letak(per[i],x,1.85+.05*Math.sin(t*3+i),z,[1.32*k,2.15*k,1.32*k]).set(t+i,1)})}],
[28.95,30.25,'kolam',[0,2.6,8.6,0,1.75,0,34],[0,2.5,7.8,0,1.75,0,34],t=>tigaKatak(t,()=>({mouth:.5,a:[2.3,2.3]}))],
[30.25,34.25,'halaman',[.2,3.0,8.8,.35,2.35,.8,33],[.5,2.9,8.0,.5,2.3,.8,33],t=>cerita(t,30.25,G,1,0)],
[34.25,38.22,'halaman',[-2.4,3.0,9,.5,2.45,.6,33],[-.8,2.8,8.4,.7,2.45,.6,33],t=>corongan(t,34.35,B,1)],
[38.22,40.02,'komik',[0,2.6,7.8,0,2.3,1,32],[0,2.6,6.9,0,2.3,1,32],t=>{ada.komik.latar('#ff5fa2','#ff86ba','#ffe066',t,puk(t));tegas(G,t,0)}],
[40.02,41.78,'komik',[0,2.6,7.8,0,2.3,1,32],[0,2.6,6.9,0,2.3,1,32],t=>{ada.komik.latar('#2f7be8','#5ea2ff','#ffe066',t,puk(t));tegas(B,t,1)}],
[41.78,44.88,'komik',[0,2.7,9.0,0,2.35,1,33],[0,2.6,8.1,0,2.3,1,33],t=>{ada.komik.latar('#ff9f1c','#ffc145','#ff5d5d',t,kuasa(t));duaK(t,1.45,1,{...geleng(t),marah:.9},{...geleng(t),marah:.9})}],
// ulangan: wira cilik
[44.88,48.36,'pentas',[0,3.4,10.4,0,2.75,0,33],[0,3.0,8.4,0,2.7,0,33],t=>{panggung();hero(t,[G,B],.8);duaK(t,1.55,.9,{dy:.34,...pinggang},{dy:.34,...pinggang})}],
[48.36,51.9,'pentas',[-3,2.9,10.8,0,2.6,0,34],[-1.0,2.9,10.0,0,2.6,0,34],t=>{panggung();hero(t,[G,B],.8);duaK(t,1.3,1.2,{dy:.34,...henti(1),marah:.75},{dy:.34,...henti(0),marah:.75});kk(K[0],t,0,{x:-3.9,z:-.2,dy:.34,ry:.2,s:.95});kk(K[2],t,1,{x:3.9,z:-.2,dy:.34,ry:-.2,s:.95})}],
[51.9,54.75,'langit',[0,3.2,11,0,2.4,0,36],[0,2.8,9.6,0,2.4,0,36],t=>terbang(t,0)],
[54.75,58.85,'langit',[-3,1.8,9.6,0,2.5,0,36],[2.4,2.2,9.6,0,2.5,0,36],t=>{terbang(t,1);[0,1,2,3].forEach(i=>{const k=pop(t,55.5+i*.42);if(k>0){const o=[G,B,G2,B2][i].g.position;letak(per[i],o.x,o.y+1.75,o.z+.2,[1.4*k,2.1*k,1.4*k]).set(t+i,1)}})}],
[58.85,60.15,'kolam',[1.2,2.4,8.8,0,1.75,0,34],[-.8,2.4,8.0,0,1.75,0,34],t=>tigaKatak(t,i=>({mouth:.5,ry:bt(t)*PI/2*(i-1||1)*.0+Math.sin(PI*bt(t)/2+i)*.4}))],
[60.15,64.15,'pentas',[-.2,3.3,8.9,-.35,2.65,.8,33],[-.5,3.1,8.1,-.5,2.6,.8,33],t=>{panggung();cerita(t,60.15,B,-1,1);[B.g,tgn,lrg,...per].forEach(o=>{if(o.visible)o.position.y+=.34})}],
[64.15,68.12,'kolam',[2.6,3.0,10.2,-.6,2.2,0,34],[.9,2.8,9.6,-.5,2.2,0,34],t=>{corongan(t,64.25,G,-1,2.7,1.0,.2);kk(K[0],t,0,{x:-1.0,z:-1.4,dy:.1,s:.9,mouth:.8,ry:.4,a:[2,2]});kk(K[1],t,1,{x:-3.5,z:-.4,dy:.1,s:.9,mouth:.8,ry:.4,a:[2,2]})}],
[68.12,69.92,'komik',[0,2.2,7.6,0,1.5,0,34],[0,2.1,6.6,0,1.5,0,34],t=>{ada.komik.latar('#2fb36b','#5ed190','#ffe066',t,puk(t));K.forEach((k,i)=>{const p=puk(t);kk(k,t,0,{x:(i-1)*2.45,z:i===1?.6:0,y:.45*p,sq:-.08*p,mouth:Math.max(.12,mulut(t)*1.1),marah:p>.02?1:.5,a:[.6+1.5*p,.6+1.5*p]})})}],
[69.92,71.68,'komik',[0,2.8,9.6,0,2.4,0,33],[0,2.7,8.6,0,2.4,0,33],t=>{ada.komik.latar('#7b5cd6','#9d83ea','#ffe066',t,puk(t));const g={...XX,marah:.95};empat(t,.6,[g,g,g,g].map(o=>({...o,dy:.3*puk(t)})))}],
[71.68,74.95,'komik',[0,2.7,9.0,0,2.35,1,33],[0,2.6,8.0,0,2.3,1,33],t=>{ada.komik.latar('#e5342f','#ff6b57','#ffe066',t,kuasa(t));hero(t,[G,B],1);duaK(t,1.45,1,{...geleng(t),marah:.9},{...geleng(t),marah:.9})}],
// tiga langkah
[74.95,77.45,'halaman',[0,2.9,8.6,0,2.35,.8,33],[0,2.8,8.0,0,2.35,.8,33],t=>duaK(t,1.5,1,{...XX,marah:.9,mouth:t<76.3?.9:0},{...XX,marah:.9,mouth:t<76.3?.9:0})],
[77.45,79.6,'halaman',[-1,2.7,10.4,-.5,2.3,0,34],[1.6,2.7,10.2,1.1,2.3,0,34],t=>{const u=(t-77.45)/2.15,a=t*15;[[G,0,0],[B,1.4,-2.7]].forEach(([k,f,x])=>L1(k,t,0,{x:mix(-2.6,4.2,u)+x+1,z:.8-f*.2,ry:1.0,y:.2*Math.abs(Math.cos(a+f)),lean:0,bow:.16,l:[.95*Math.sin(a+f),-.95*Math.sin(a+f)],hL:[-.5,1.25,.55*Math.sin(-a-f)],hR:[.5,1.25,.55*Math.sin(a+f)],mouth:.5,hz:0,hy:-.45,sq:0},{tetap:1}))}],
[79.6,81.95,'halaman',[1.2,3.2,9.8,0,2.65,0,33],[.2,3.1,9.0,0,2.6,0,33],t=>{CG.g.visible=true;const n=Math.sin(PI*bt(t)/2);CG.pose({x:1.55,z:.1,ry:-.45,s:1.3,hx:.14+.05*n,hy:-.1,blink:kelip(t,3),bow:.06,hL:[-.7,1.35,.75],hR:[.4,1.45,.6],mouth:0});L1(G,t,0,{x:-.75,z:1.1,ry:.75,y:0},{hR:[.45,1.75,.8+.1*n],hL:[-.3,1.45,.6],mouth:0,marah:-.6,hx:-.12});L1(B,t,1,{x:-2.65,z:.7,ry:.75,y:0},{hR:[.5,1.5,.8],marah:-.3,hx:-.12,mouth:0})}],
[81.95,84.4,'halaman',[0,3.7,13.0,0,3.0,0,34],[0,3.5,11.9,0,2.95,0,34],t=>{CG.g.visible=true;const J=joget(t,.3);CG.pose({...J,...angkat(t,1),x:0,z:-1.3,s:1.62,mouth:.4});empat(t,.8,[0,1,2,3].map(i=>({...(i<2?lambai(t+i*.3,i):angkat(t,i)),mouth:.55,marah:0})));kk(K[0],t,0,{x:-5.6,z:1.0,s:.85,mouth:.6,a:[2.2,2.2],ry:.25});kk(K[1],t,1,{x:5.6,z:1.0,s:.85,mouth:.6,a:[2.2,2.2],ry:-.25})}]
];
const panggung=()=>{ada.pentas.besar.visible=false};
const geleng=t=>({...pinggang,hy:.38*Math.sin(PI*bt(t)),hz:0,lean:0});
// denyut pada setiap "tidak!"
const TK=[];for(const l of L.baris)if(l.n===6||l.n===7)l.w.forEach(w=>TK.push(w[1]));
const puk=t=>{let m=0;for(const a of TK)if(t>=a)m=Math.max(m,Math.exp(-(t-a)*5.5)*ss(0,.05,t-a));return m};
function tegas(k,t,s){const l=L.baris.find(l=>(l.n===6||l.n===7)&&t<l.e+.12&&t>l.w[0][1]-.4),i=l?l.w.filter(w=>t>=w[1]-.05).length:1,p=puk(t);L1(k,t,s,{x:0,z:1},{...(i<2?pinggang:i===2?henti(s?0:1):XX),marah:1,y:.16*p,sq:-.05*p,lean:0,hz:(i%2?-1:1)*.07,hy:0,mouth:mulut(t)})}
function corongan(t,a,k,d,x=1.75,z=1,dy=0){const b=bt(t),i=d>0?1:0,m=Math.max(mulut(t),t>a+2?.7:0);const h=[d*.18,1.86,1.12];L1(k,t,0,{x:-d*x,z,ry:d*.85},{y:dy+.05*Math.abs(Math.sin(PI*b)),marah:.6,mouth:m,hx:-.1,hy:-d*.12,sq:-.04*m,...(i?{hR:h,hL:[-.55,1.05,.3]}:{hL:h,hR:[.55,1.05,.3]})});const o=pegang;o(k,i,crg,1.15,[-.12,d*.85,0],[d*.1,.18,.12]);const v=crg.localToWorld(new T.Vector3(0,0,1.0));if(m>.15||t>a+.3)suara(t,a,v.x,v.y,v.z,d)}
function terbang(t,m){ada.langit.gerak(t);const ks=[G,B,G2,B2];hero(t,ks,1.6);ks.forEach((k,i)=>{const x=[-1.35,1.35,-3.7,3.7][i],o=Math.sin(t*2.1+i*1.4),d=i%2?1:-1;k.g.visible=true;k.pose({x:x+(m?0:mix(d*5,0,ss(51.7,52.6,t))),y:.45+.22*o+(i>1?.35:0),z:i>1?-.6:.7,ry:-x*.07,rx:.62,lean:.08*Math.sin(t*1.7+i),hx:-.5,mouth:mulut(t),blink:kelip(t,i),l:[.35+.1*o,.55-.1*o],...(d>0?{hR:[1.0,2.6,.3],hL:[-.6,1.0,.2],pL:[-1,.1,-.2],pR:[1,0,0]}:{hL:[-1.0,2.6,.3],hR:[.6,1.0,.2],pR:[1,.1,-.2],pL:[-1,0,0]})})})}
// ---------- 2D ----------
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=240;sm.height=135;const sg=sm.getContext('2d',{willReadFrequently:true});
const WR=['#ff5d8f','#ffb703','#3fc1c9','#7b5cd6'];
function pil(x,y,w,h,f,st,lw=8){g.beginPath();g.roundRect(x,y,w,h,h/2);g.fillStyle=f;g.fill();if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function label(s,x,y,sz,k,c='#7b5cd6',fg='#fff'){if(k<=0.02)return;g.save();g.translate(x,y);g.scale(k,k);g.font=`800 ${sz}px Baloo`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(s).width+sz*1.1,h=sz*1.45;g.shadowColor='rgba(40,20,80,.35)';g.shadowBlur=22;g.shadowOffsetY=8;pil(-w/2,-h/2,w,h,c,null);g.shadowColor='transparent';pil(-w/2,-h/2,w,h,c,'#fff',sz*.1);g.fillStyle=fg;g.fillText(s,0,sz*.08);g.restore()}
function tajuk(s,x,y,sz,k,c1,c2,rot=0,luar='#1f2f7a'){if(k<=0.02)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`800 ${sz}px Baloo`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(20,10,50,.4)';g.shadowBlur=24;g.shadowOffsetY=10;g.strokeStyle=luar;g.lineWidth=sz*.3;g.strokeText(s,0,0);g.shadowColor='transparent';g.strokeStyle='#fff';g.lineWidth=sz*.14;g.strokeText(s,0,0);const q=g.createLinearGradient(0,-sz*.4,0,sz*.4);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillText(s,0,0);g.restore()}
function bintang(x,y,rx,ry,n,rot,f,st,lw,sd=1){const R=rng(sd);g.beginPath();for(let i=0;i<n*2;i++){const a=i*PI/n+rot,k=i%2?.7:.94+.14*R();g.lineTo(x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k)}g.closePath();g.fillStyle=f;g.lineJoin='round';if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}g.fill()}
function letupan(t){const j=jerit(t);if(!j)return;const[u,d]=j,i=L.jerit.findIndex(q=>t<q[1]+.35),k=back(u/.22)*(1-ss(d+.12,d+.33,u)),C=[['#ffe14d','#ff8a00'],['#7df0ff','#1f8fe0'],['#ffd1e6','#ff3d8b']][i%3];if(k<=.02)return;
 g.save();const R=rng(31+Math.floor(t*15));g.globalAlpha=.75*(1-ss(d*.6,d+.2,u));g.fillStyle='#fff';for(let q=0;q<34;q++){const a=q/34*PI*2+R()*.12,w=.012+.022*R(),r0=.72+.22*R();g.beginPath();g.moveTo(W/2+Math.cos(a)*1100*r0,HH/2+Math.sin(a)*640*r0);g.lineTo(W/2+Math.cos(a-w)*1500,HH/2+Math.sin(a-w)*900);g.lineTo(W/2+Math.cos(a+w)*1500,HH/2+Math.sin(a+w)*900);g.fill()}g.restore();
 g.save();g.translate(W/2,868);g.rotate(-.05+.02*Math.sin(u*40)*(1-ss(0,.5,u)));g.scale(k,k);g.shadowColor='rgba(20,10,50,.45)';g.shadowBlur=30;g.shadowOffsetY=14;bintang(0,0,650,235,17,.1,C[1],'#fff',26,3);g.shadowColor='transparent';bintang(0,0,560,190,17,.1,C[0],null,0,3);g.restore();
 tajuk('TIDAK!',W/2,882,250,k*(1+.03*Math.sin(u*38)*(1-ss(.1,.6,u))),'#ff5a4f','#d1121f',-.05,'#5c0a14')}
function nota(t,a,b){const k=ss(a,a+.5,t)*(1-ss(b-.4,b,t));if(k<=0)return;const R=rng(77);g.save();for(let i=0;i<14;i++){const u=(R()+t*.13*(.7+R()*.6))%1,x=R()<.5?R()*.2:1-R()*.2,s=.6+R()*.7;g.save();g.translate(W*x+30*Math.sin(t*2+i),HH*(1.05-u*1.1));g.rotate(.25*Math.sin(t*2.4+i));g.scale(s,s);g.globalAlpha=k*Math.sin(u*PI)*.95;g.strokeStyle='#fff';g.lineWidth=12;g.lineJoin='round';g.fillStyle=WR[i%4];
 const dbl=i%2;g.beginPath();g.ellipse(-22,30,20,15,-.35,0,7);if(dbl){g.moveTo(58,22);g.ellipse(38,22,20,15,-.35,0,7)}g.rect(-9,-48,9,76);if(dbl){g.rect(50,-56,9,76);g.moveTo(-9,-48);g.lineTo(59,-60);g.lineTo(59,-40);g.lineTo(-9,-28);g.closePath()}else{g.moveTo(0,-48);g.quadraticCurveTo(10,-22,32,-16);g.quadraticCurveTo(16,-32,0,-30)}g.stroke();g.fill();g.restore()}g.restore()}
function konfeti(t,a){if(t<a)return;const R=rng(5),d=t-a+.8;g.save();for(let i=0;i<130;i++){const x=R()*W,sp=260+R()*300,y=-60-R()*900+d*sp,w=14+R()*16,q=R();g.save();g.translate(x+40*Math.sin(d*2+i),y);g.rotate(d*(1+q*4)+i);g.scale(1,Math.cos(d*5+i));g.fillStyle=['#ff5d8f','#ffd43b','#51cf66','#4dabf7','#b197fc'][i%5];if(y<HH+40)g.fillRect(-w/2,-w/3,w,w*.62);g.restore()}g.restore()}
const PENTING=/^(tidak|tegas|ayuhlah|semua|jaga|diri|disentuh|suka|sekuat|tidaklah)/i;
function lirik(t){for(const l of L.baris){const a=l.w[0][1]-(l.n===6||l.n===7||l.n===8?.16:.36),z=l.e+.06;if(t<a||t>z)continue;const k=back((t-a)/.28)*(1-ss(z-.1,z,t));if(k<=.02)continue;const s=l.w.map(w=>w[0]);g.save();g.font='800 104px Baloo';const sp=30,ws=s.map(w=>g.measureText(w).width),tw=ws.reduce((x,y)=>x+y,0)+sp*(s.length-1),bw=tw+130;g.translate(W/2,955);g.scale(k,k);g.shadowColor='rgba(40,20,80,.35)';g.shadowBlur=26;g.shadowOffsetY=10;pil(-bw/2,-76,bw,152,'#fffdf7',null);g.shadowColor='transparent';pil(-bw/2,-76,bw,152,'#fffdf7',l.n<4?'#7b5cd6':'#ff8a1f',10);
 let x=-tw/2;g.textBaseline='middle';s.forEach((w,i)=>{const t0=l.w[i][1],t1=i<s.length-1?l.w[i+1][1]:l.e,p=clamp((t-t0)/Math.max(.22,(t1-t0)*.75)),on=t>=t0&&t<t1,u=clamp((t-t0)/.3),j=on?1+(/^tidak/i.test(w)?.15:.09)*Math.sin(PI*u):1;g.save();g.translate(x+ws[i]/2,7-(on?10*Math.sin(PI*u):0));g.scale(j,j);g.textAlign='left';g.fillStyle=PENTING.test(w)?'#2456e6':'#2b2f55';g.fillText(w,-ws[i]/2,0);if(p>0){g.beginPath();g.rect(-ws[i]/2-8,-90,(ws[i]+16)*p,180);g.clip();g.fillStyle='#f0203f';g.fillText(w,-ws[i]/2,0)}g.restore();x+=ws[i]+sp});g.restore()}}
function langkah(t,a,z,n,s,c,sub){const k=pop(t,a)*(1-ss(z-.22,z-.06,t));if(k<=.02)return;const y=sub?890:930;g.save();g.font='800 120px Baloo';const w=g.measureText(s).width;g.restore();label(s,W/2+80,y,120,k,c);g.save();g.translate(W/2+80-w/2-66-95,y);g.scale(k,k);g.beginPath();g.arc(0,0,104,0,7);g.fillStyle='#fff';g.shadowColor='rgba(40,20,80,.35)';g.shadowBlur=20;g.fill();g.shadowColor='transparent';g.beginPath();g.arc(0,0,88,0,7);g.fillStyle=c;g.fill();g.fillStyle='#fff';g.font='800 140px Baloo';g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,12);g.restore();if(sub)label(sub,W/2,1018,54,pop(t,a+.25)*(1-ss(z-.22,z-.06,t)),'#fff',c)}
const SAPU=[3.6,11.62,14.95,28.95,30.25,44.88,51.9,58.85,60.15,64.15,74.95,81.95];
function sapu(t){for(const c of SAPU){const u=(t-c+.24)/.48;if(u<=0||u>=1)continue;const k=u*u*(3-2*u);g.save();WR.forEach((w,i)=>{const X=mix(-W*1.75,W*1.25,k)+i*150;g.fillStyle=w;g.beginPath();g.moveTo(X+260,0);g.lineTo(X+260+W*1.45-i*300,0);g.lineTo(X+W*1.45-i*300,HH);g.lineTo(X,HH);g.fill()});g.restore()}}
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]);if(i<0)i=SY.length-1;const[a,b,n,c0,c1,act]=SY[i],sc=set(n);
 ORG.forEach(k=>{k.g.visible=false;k.jubah?.(false);sc.add(k.g)});PROP.forEach(p=>{p.visible=false;sc.add(p)});
 if(sc.langit)sc.langit('tengah',t);if(n==='kolam')sc.gerak(t);if(n==='pentas')sc.lampu.forEach((l,j)=>{l.material.emissiveIntensity=(Math.floor(bt(t))+j)%2?1.3:.25});act(t);
 const u=clamp((t-a)/(b-a)),e=u*.7+.3*u*u*(3-2*u),c=c0.map((v,j)=>mix(v,c1[j],e)),kz=kuasa(t),p=n==='komik'?puk(t):0;cam.fov=c[6]*(1-.07*kz-.05*p);cam.position.set(c[0]+.09*kz*Math.sin(t*71),c[1]+.07*kz*Math.sin(t*83+1),c[2]);cam.lookAt(c[3],c[4]-.34,c[5]);cam.rotateZ(.012*kz*Math.sin(t*57));cam.updateProjectionMatrix();r.render(sc,cam);
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(r.domElement,0,0);sg.clearRect(0,0,240,135);sg.filter='blur(5px) brightness(1.1) contrast(1.8)';sg.drawImage(o,0,0,240,135);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.1;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<3.6)label('Alam dan Manusia Tahun 1',W/2,940,72,pop(t,.3)*(1-ss(3.15,3.35,t)),'#1f4fb5');
 if(t>=3.6&&t<11.4){const q=1-ss(11.1,11.3,t),d=1+.012*Math.sin(t*4);label('Nada dan Rasa',W/2,170,70,pop(t,3.95)*q,'#e02b3c','#ffe94d');tajuk('Katakan',W/2,375,215,pop(t,4.3)*q*d,'#ffffff','#bfe3ff',-.02,'#1f4fb5');const z=pop(t,6.45,.35)*q;if(z>.02){g.save();g.translate(W/2,640);g.scale(z,z);g.rotate(-.03);bintang(0,0,590,200,17,.1,'#ff8a00','#fff',22,3);bintang(0,0,510,160,17,.1,'#ffe14d',null,0,3);g.restore()}tajuk('TIDAK!',W/2,652,240,z*d,'#ff5a4f','#d1121f',-.03,'#5c0a14');label('Melodi: Lagu Katak Si Katak Lompat',W/2,920,58,pop(t,7.6)*q,'#2f9e44')}
 nota(t,11.7,15.1);nota(t,28.9,30.3);nota(t,58.8,60.2);
 langkah(t,75.15,77.45,'1','Kata TIDAK!','#e02b3c');langkah(t,77.55,79.6,'2','Lari','#e8710a');langkah(t,79.75,81.95,'3','Lapor','#2b8a3e','kepada orang dewasa yang dipercayai');
 if(t>=81.95){konfeti(t,81.95);tajuk('Berani katakan TIDAK!',W/2,135,138,pop(t,82.05),'#fff27a','#ffa412',0,'#a3121f');label('Alam dan Manusia Tahun 1  •  KP2027',W/2,985,62,pop(t,82.35),'#1f4fb5')}
 lirik(t);letupan(t);sapu(t);const f=1-ss(0,.3,t);if(f>0){g.globalAlpha=f;g.fillStyle='#fff';g.fillRect(0,0,W,HH);g.globalAlpha=1}return{syot:i,set:n}};
window.siap=true;
