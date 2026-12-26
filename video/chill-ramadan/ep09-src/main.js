// Chill Ramadan Episod 9 "Nikmat Hidayah": suara asal penuh + dunia 3D (taman, kampung, surau, rumah, dataran buku). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=64,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(D[n]||J[n]||P6[n]||P7[n]||P5[n]||P8[n]||P9[n])());
// ---- watak ----
const O=(gaya,shirt,o={})=>murid({gaya,shirt,pants:shirt,...o}),DW={dewasa:true,pipi:.28},DY={...DW,lengan:0xf0e4cc,trim:0xe8b84a,kolar:0xe8b84a,pants:0xf0e4cc};
const Q={
 U:O('songkok',0x2b3a66,{...DW,pants:0x23263a,trim:0xa9c0ff,kulit:0xc98f62}), // penceramah (ilustrasi, bukan potret)
 A:O('songkok',0x18988c,{sampin:0x7a2f5a,kulit:0xe8ae80}),S:O('tudung',0xb9a4ec,{tdg:0xf07fa6,trim:0xf3dca6}),
 I:O('tudung',0x2f8f83,{...DW,tdg:0xf0c46a,trim:0xf3dca6}),Y:O('songkok',0x33509e,{...DW,sampin:0x8c2f4a,kulit:0xd69a6c}),
 L:O('jambul',0x5d7a3a,{...DW,lengan:0x5d7a3a,trim:0xffd45e,kolar:0xffd45e,pants:0x2f2b45,kulit:0xe0a878}),
 C:O('ekor',0xe23b43,{lengan:0xe23b43,trim:0xffd45e,kolar:0xffd45e,skirt:0xe23b43,pants:0x2b3a6b,kulit:0xf9cda6}),N:O('jambul',0xf0a022,{lengan:0xf0a022,trim:0xfff0c0,kolar:0xfff0c0,pants:0x5a2d82,kulit:0x8f5a38}),
 R:O('songkok',0xe6ecf8,{...DW,sampin:0x2f5fa8,kulit:0xe0a878})}; // R = L selepas berubah
const KW=Object.values(Q),TG={U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
const AIR=[0,1].map(()=>{const a=sph(.075,new T.MeshStandardMaterial({color:0xbfe6ff,roughness:.08,emissive:0x8fd0ff,emissiveIntensity:.55}),0,0,.9);a.visible=false;Q.R.hg.add(a);return a});
// ---- prop ----
const BK=P7.belon,PR={kitab:B.rehal(null,1),pancar:E.pancar(),pancar2:E.pancar(),rama:J.rama(24),telefon:P8.telefon(),jam:P8.jam(),pasir:P5.jamPasir(),nur:P9.nur(),asap:P9.asap(),juadah:P9.juadah(),sj1:E.sejadah(),sj2:E.sejadah(),sj3:E.sejadah(),sj4:E.sejadah(),
 ...Object.fromEntries([1,2,3,4,5,6,7].map(i=>['lt'+i,P7.lentera()])),
 q1:BK('?',{warna:0xffe0a0}),q2:BK('?',{warna:0xffc8d8,ek:-1}),g1:BK('Tahu!',{warna:0xffe6b0}),g2:BK('Tahu!',{warna:0xffdfe8,ek:-1}),g3:BK('Tahu!',{warna:0xe6dcff}),g4:BK('Aku tahu…',{warna:0xe6dcff,saiz:.85})};
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{AIR.forEach(a=>a.visible=false);TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>53.3?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
const tenang=(t,s)=>{const q=S1(t*1.6+s*1.3);return{sq:.010*q,lean:.018*q,hz:.03*S1(t*1.1+s),hy:.06*S1(t*.8+s*2),blink:kelip(t,s),mouth:0}};
let SC=null;const org=(n,t,p={})=>{const k=Q[n];SC.add(k.g);k.g.visible=true;const s=(TG[n]||1)*(p.s||1);k.pose({...tenang(t,KW.indexOf(k)),...p,s})};
const jalan=(t,f=5.2)=>({l:[.42*S1(t*f),-.42*S1(t*f)],y:.09*Math.abs(S1(t*f)),hL:[-.62,.82,-.42*S1(t*f)],hR:[.62,.82,.42*S1(t*f)]});
const doa={hL:[-.24,1.62,.86],hR:[.24,1.62,.86],pL:[-1,-.5,.1],pR:[1,-.5,.1],rL:[0,1,-.3],rR:[0,1,-.3]},dada={hR:[-.12,1.42,.62],pR:[.8,-.5,.2],rR:[-.4,0,-1]},duduk={duduk:true},pangku={hL:[-.4,1.0,.8],hR:[.4,1.0,.8]};
const syarah=t=>({hL:[-.62-.1*S1(t*1.9),1.5+.18*S1(t*2.3),.85],hR:[.66+.12*S1(t*1.6+1),1.66+.22*S1(t*2.1+2),.8],pL:[-1,-.7,0],pR:[1,-.7,0],mouth:mulut(t),hy:.12*S1(t*.9),hx:.05*S1(t*1.7),brow:.4*S1(t*1.3)});
const lx=D.lorongX,W1=0xffbf78,W2=0xffd9a0,lw=(x,y,z,c,k,j)=>[x,y,z,c,k,j],AP=0xff9a4a;
const jx=J.jx,GY=(x,z)=>(set('gurun'),ada.gurun.Y(x,z)),dunia=(x,z,ry,s,h)=>[x+s*(h[0]*Math.cos(ry)+h[2]*S1(ry)),s*h[1],z+s*(-h[0]*S1(ry)+h[2]*Math.cos(ry))];
const rama=(t,f)=>letak('rama',0,0,0).set(t,f);
let TAG=[];
const PX=P6.px,WL=0xffd9a0,BR=0x8fa0ff,tx=P7.tx;
const HL=(k=1)=>[lw(0,8.5,-8.5,W1,34*k,34),lw(-6,7,4,W1,16*k,34),lw(6,7,4,W1,16*k,34)]; // halaman
const TL=(k=1)=>[lw(1,8,9,W2,34*k,34),lw(-7,6,1,W1,20*k,28),lw(7,6,1,W1,20*k,28),lw(0,8,-14,W1,26*k,36)]; // taman
const SL=[lw(0,9,3,W2,42,44),lw(0,4,-2,W1,10,24)],DL=[lw(0,9,1,W1,40,44),lw(0,3.4,-1,WL,10,18)];
const back=k=>{k=clamp(k);return 1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2)};
const bl=(n,t,m,x,y,z,s=1,ry=0,o={})=>{const u=(t-m)/.38;if(u<=0)return;const p=letak(n,x,y+.09*S1(t*2.1+x*2),z,s,ry);p.set(Math.max(0,(u<1?back(u):1)*(1-ss(0,1,(t-(o.h??999))/.28))),(o.rz||0)+(o.g?.05*S1(t*31)*o.g:0));return p};
const beri={hL:[-.34,1.30,.98],hR:[.34,1.30,.98]},pegang=(b,x,z,ry,sk,y=0,s=.5)=>{const d=dunia(x,z,ry,sk,[0,1.02,1.12]);letak(b,d[0],d[1]+y,d[2],s*sk,ry)};
const cakap=(t,f=7,k=.55)=>.1+k*Math.abs(S1(t*f)*S1(t*f*.37+1)),lompat=(t,k=.3)=>({y:k*Math.abs(S1(t*6.4))}),sorak={hL:[-.8,2.2,.3],hR:[.8,2.2,.3]},tutup={hL:[-.92,2.62,.12],hR:[.92,2.62,.12],pL:[-1,.2,0],pR:[1,.2,0]};
const sesal={hL:[-.5,.95,.4],hR:[.10,2.0,.96],pR:[1,-.4,0],hx:.2,marah:-.5,brow:.6,mouth:0};
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const pegangL=(n,t,k,x,z,ry,sk,s=.40,u=1,y=1.02)=>{const d=dunia(x,z,ry,sk,[u*(y>1.5?.78:.62),y,y>1.5?.86:.72]);letak(n,d[0],d[1]-3.02*s,d[2],s,ry).set(k);return[d[0],d[1]-1.9*s,d[2]]}; // lentera digantung pada tangan (u=1 kanan)
const PL=u=>u>0?{hR:[.62,1.10,.72]}:{hL:[-.62,1.10,.72]},PT=u=>u>0?{hR:[.78,1.95,.80]}:{hL:[-.78,1.95,.80]},nur=(t,x,y,z,k=1,s=1,ek=1)=>letak('nur',x,y,z,s).set(t,k,ek);
const KM=(z,e=1)=>[lw(lx(z)+2,7,z+8,W2,32*e,30),lw(-8,9,-24,W1,40*e,44),lw(8,9,-46,W1,46*e,50),lw(0,8,z-10,W1,30*e,40)];
const SY=[
[0,3.5,'taman',[1.8,5.0,35,.6,9.6,0,46],[1.0,4.8,32,.5,9.1,0,46],t=>{const x=tx(15)-3.6,ry=.30;org('L',t,{x,z:15,ry,...PT(1),hx:-.26,look:[.4,.9],brow:.7,mouth:.10});pegangL('lt1',t,.0,x,15,ry,1.3,.52,1,1.88);const u=ss(.3,3.4,t);nur(t,mix(5.8,3.9,u)+.3*S1(t*1.6),mix(11,5.6,u)+.2*S1(t*2.3),13,ss(.3,1.0,t),1.05)},{sh:[0,4,13,26],bl:[-.26,.74,-1],br:.05,g:t=>({tl:.20}),lpT:t=>[lw(1,7,24,W2,30,30),lw(-7,6,8,W1,16,28),lw(4,8,14,WL,10*ss(.3,1.5,t),18),lw(0,8,-14,W1,22,36)]}],
[3.5,5.35,'kampung',null,null,t=>{const u=(t-3.5)/1.85,z=mix(-10,-4,u);for(const[n,X,d,f]of[['A',-1.5,0,0],['S',1.5,.2,1.3],['N',-3.6,-1.6,2.4],['C',3.6,-1.4,.6]])org(n,t+f*.2,{x:lx(z+d)+X,z:z+d,ry:.05,...jalan(t+f*.2,5.4),y:.07*Math.abs(S1((t+f*.2)*5.4)),mouth:.25,brow:.5});return[lx(z)+mix(2.6,.8,u),4.9,z+mix(17.5,16.5,u),lx(z)*.7,mix(4.0,4.4,u),z-6,44]},{sh:[0,3,-6,24],bl:[.22,.70,-1],br:.06,nyala:t=>i=>ss(3.4,4.3,t),lpT:t=>KM(mix(-10,-4,(t-3.5)/1.85))}],
[5.35,6.25,'halaman',[1.6,5.7,20.4,0,4.4,2,43],[.6,5.5,19.0,0,4.4,2,43],t=>{for(const[n,x,z,ry,b,m0,bx]of[['A',-2.5,2.0,.3,'g1',5.4,-2.2],['C',0,2.8,0,'g3',5.6,.1],['N',2.5,2.0,-.3,'g2',5.5,2.2]]){org(n,t,{x,z,ry,hR:[.7,2.45+.1*S1(t*9+x),.35],mouth:cakap(t+x,8,.6),brow:.8,...lompat(t+x*.1,.16)});bl(b,t,m0,bx,b==='g3'?6.3:5.15,z-.4,.70)}},{sh:[0,3,3,13],bl:[-.40,.64,-1],br:.04,g:t=>({buka:1,sinar:.4}),lp:[...HL(1.2),lw(0,7,13,W2,30,30)]}],
[6.25,7.15,'dalam',[1.6,6.6,11.8,.1,3.1,-4.0,41],[.8,6.3,10.8,.1,3.2,-4.0,41],t=>{letak('jam',2.5,.05,-7.4,.70,-.14).set(4.7*2*PI,.35,t);letak('juadah',0,.05,-2.7,.52);org('A',t,{...duduk,x:-1.75,z:-5.0,ry:.3,hL:[-.4,1.0,.8],hR:[.22,1.72,.98],blink:.35,hz:.10+.04*S1(t*3),mouth:.3+.2*S1(t*8)});org('S',t,{...duduk,x:1.35,z:-5.2,ry:-.25,hL:[-.24,1.70,.98],hR:[.4,1.0,.8],mouth:.3+.2*S1(t*8+1),brow:.5})},{sh:[0,2,-3,12],bl:[.33,.42,-1],br:.07,lp:DL}],
[7.15,8.45,'halaman',[-1.8,7.2,18.8,0,3.0,2,41],[-.8,6.8,17.4,0,3.1,2,41],t=>{letak('juadah',0,.05,3.6,.66);for(const[n,x,z,ry,f]of[['Y',-3.3,2.2,.75,0],['I',-1.25,.9,.25,.6],['N',1.2,.9,-.25,1.2],['C',3.0,2.0,-.75,1.8]])org(n,t+f,{...duduk,x,z,ry,hL:[-.4,1.0,.8],hR:[.24,mix(1.2,1.72,ss(7.4,7.9,t)),.98],mouth:.35+.2*S1((t+f)*7),brow:.7})},{sh:[0,3,3,13],bl:[-.40,.46,-1],br:.05,g:t=>({buka:1,sinar:.5}),lp:[...HL(1.25),lw(0,6,9,W2,30,30)]}],
[8.45,9.65,'surau',[2.0,5.8,12.4,0,3.5,-3,41],[1.0,5.5,11.2,0,3.5,-3,41],t=>{for(const[n,x,f]of[['A',-1.6,.3],['S',1.6,.9]])org(n,t+f,{...duduk,x,z:-3.0,ry:-x*.08,...doa,blink:0,hx:.06,mouth:.10+.12*Math.abs(S1((t+f)*5))});TITIK=[0,4.6,-3.4,.22]},{sh:[0,2,-3,12],bl:[-.33,.40,-1],br:.05,lp:[lw(0,9,4,W2,42,44),lw(0,5,1,W1,12,24)]}],
[9.65,10.5,'surau',[-2.0,9.2,18.0,0,3.6,-4,43],[-1.0,8.8,17.0,0,3.6,-4,43],t=>{[['Y',-3.0,0],['L',0,0],['N',3.0,0],['A',-1.6,4.0],['R',1.7,4.0]].forEach(([n,x,z],i)=>{letak('sj'+(i%4+1),x,.03,z-.4,.62).visible=i<4;org(n,t+i,{x,z,ry:PI,hL:[-.12,1.38,.62],pL:[-.8,-.5,.2],rL:[.4,0,-1],hR:[.12,1.46,.64],pR:[.8,-.5,.2],rR:[-.4,0,-1],hx:.14})})},{sh:[0,2,0,14],bl:[.20,.44,-1],br:.06,lp:[lw(0,9,6,W2,40,44),lw(0,7,-6,W1,22,30)]}],
[10.5,11.6,'dalam',[1.4,5.6,9.4,0,3.0,-4.4,41],[.4,5.3,8.2,0,3.1,-4.4,41],t=>{org('S',t,{...duduk,x:0,z:-5.0,ry:-.05,hL:[-.45,1.15,.95],hR:[.45+.2*S1(t*2),1.2,.98],hx:.22,look:[.4*S1(t*2),-.7],mouth:cakap(t,6,.35),brow:.4});letak('kitab',0,0,-2.5,.74);letak('lt2',-2.6,0,-4.0,.95).set(1);TITIK=[0,1.7,-2.7,.24]},{sh:[0,2,-4,12],bl:[.33,.42,-1],br:.07,lp:[lw(0,9,1,W1,34,44),lw(0,3.4,-1,WL,10,18),lw(-2.6,3,-2.6,W1,10,16)]}],
[11.6,14.85,'dalam',[-1.6,5.4,12.4,.4,4.0,-4.6,42],[-.2,5.1,10.2,.4,4.0,-4.6,42],t=>{const y=ss(13.6,13.95,t)*(1-ss(14.5,14.8,t)),ry=.12;org('L',t,{...duduk,x:-.35,z:-4.4,ry,hL:[-.34,1.30,1.0],hR:[mix(.34,.10,y),mix(1.30,2.0,y),mix(1.0,.95,y)],pR:[1,-.4,0],hx:mix(.34,-.10,y),look:[0,-.7*(1-y)],blink:mix(.62,.05,y),mouth:.75*y,brow:.5*y,sq:-.03*y});const d=dunia(-.35,-4.4,ry,1.3,[0,1.30,1.16]);letak('telefon',d[0],d[1]-.65,d[2],.62,ry+PI,.35).set(1);letak('lt1',2.35,.05,-3.4,1.05).set(0);bl('g4',t,12.0,.35,6.05,-4.6,.92,0,{h:13.5})},{sh:[0,2,-4,12],bl:[.33,.42,-1],br:.07,lp:[lw(0,9,2,W1,15,44),lw(-.2,2.6,-1.8,0x6aa0ff,8,16),lw(4,7,2,0x8a80ff,14,30)]}],
[14.85,18.2,'kampung',null,null,t=>{const u=ss(14.85,18.2,t),_=0;[['pancar',[2,16.0]],['pancar2',[3,16.7]]].forEach(([n,[i,m]])=>{const h=D.RUMAH[i],p=letak(n,h[0]*.74,2,h[1],.95);p.u.k.value=.95*ss(m,m+.6,t)});return[mix(4,0,u),mix(20,25,u),mix(30,38,u),0,mix(8,9,u),-46,50]},{sh:[0,4,-30,60],bl:[-.18,.44,-1],br:.055,nyala:t=>i=>i===2?mix(.04,1.3,ss(16.0,16.5,t)):i===3?mix(.04,1.3,ss(16.7,17.2,t)):mix(.55,.02,ss(14.9,15.6,t)),lamp:t=>i=>.12,lpT:t=>[lw(11,9,-40,W2,60*ss(16,16.5,t),36),lw(-12,9,-54,W2,60*ss(16.7,17.2,t),38),lw(0,16,10,0x8a90ff,26,60)]}],
[18.2,19.6,'surau',[1.6,5.2,8.6,0,3.4,-6.4,39],[.8,5.0,7.2,0,3.4,-6.4,39],t=>{org('U',t,{...duduk,z:-6.6,hR:[-.10,1.42,.66],pR:[.8,-.5,.2],rR:[-.4,0,-1],hL:[-.5,1.0,.8],mouth:mulut(t),blink:t>18.45&&t<19.2?0:1,hx:.08*S1(t*2),hy:.10*S1(t*2.6),brow:.8});TITIK=[0,3.0,-5.6,.2]},{sh:[0,2,-5,12],bl:[.33,.40,-1],br:.05,lp:[lw(0,9,3,W2,42,44),lw(0,4,-1.4,W1,12,24)]}],
[19.6,21.55,'surau',[-3.4,7.4,16.8,.1,3.4,-6,41],[-2.2,7.0,14.6,.1,3.5,-6,41],t=>{org('U',t,{...duduk,z:-6.6,...syarah(t)});letak('kitab',0,0,-3.6,.8);org('A',t,{...duduk,x:-2.2,z:.2,ry:PI-.35,...pangku,hz:.10});org('S',t,{...duduk,x:2.2,z:.2,ry:PI+.35,...pangku,hz:-.10});bl('q1',t,20.6,-2.1,4.5,.0,.72);bl('q2',t,20.8,1.9,4.6,.0,.72)},{sh:[0,2,-3,16],bl:[-.33,.40,-1],br:.05,lp:SL}],
[21.55,25.3,'taman',null,null,t=>{const u=(t-21.55)/3.75,e=ss(21.7,24.9,t),ry=.25;org('L',t,{x:-1.0,z:4,ry,...PL(1),hx:mix(-.34,-.06,e),look:[.4,mix(.9,.1,e)],brow:mix(.4,1,e),mouth:.12+.12*e});pegangL('lt1',t,0,-1.0,4,ry,1.3,.46);const L=dunia(-1.0,4,ry,1.3,[.62,1.02,.72]);nur(t,mix(3.6,L[0]+.9,e)+.5*S1(t*1.4)*(1-e*.7),mix(16.5,L[1]+1.4,e)+.15*S1(t*2.4),mix(-2,L[2]+.5,e),ss(21.6,22.2,t),mix(1.3,.95,e));return[mix(-2.0,-.6,u),mix(6.4,5.2,u),mix(23,18.5,u),mix(.4,.2,u),mix(6.6,4.4,u),2,43]},{sh:[0,4,3,15],bl:[-.34,.88,-1],br:.045,g:t=>({tl:.22}),lpT:t=>{const e=ss(21.7,24.9,t);return[lw(-2,7,14,W2,18,30),lw(mix(3.4,1.6,e),mix(12,5,e),6,WL,mix(6,18,e),20),lw(-7,6,1,W1,12,28),lw(0,8,-14,W1,18,36)]}}],
[25.3,28.0,'taman',null,null,t=>{const u=(t-25.3)/2.7,e=ss(25.35,25.85,t),k=ss(25.75,26.2,t),ry=.12;org('L',t,{x:0,z:4,ry,hL:[-.34,1.18,.98],hR:[.34,1.18,.98],hx:mix(.10,-.04,ss(26.6,27.2,t)),look:[0,-.5*(1-ss(26.6,27.2,t))],brow:.9,mouth:mix(.12,.42,k),...(t>26.5?{}:{blink:1})});const d=dunia(0,4,ry,1.3,[0,.62,1.34]);letak('lt1',d[0],d[1],d[2],.60,ry).set(.52*k*(1+.08*S1(t*9)));if(e<1)nur(t,mix(1.8,d[0],e),mix(5.6,d[1]+.8,e),d[2]+.1,1-.6*ss(.7,1,e),mix(.95,.5,e));const p=letak('pancar',0,-1,2.4,.62);p.scale.y=.6;p.u.k.value=.34*k;TITIK=[d[0],d[1]+.75,d[2]+.5,.10*k*(1+2.5*Math.exp(-5*Math.max(0,t-26.0)))];return[mix(1.4,.2,u),mix(4.9,5.1,u),mix(15.6,17.4,u),0,mix(3.7,4.2,u),4,41]},{sh:[0,3,4,11],bl:[.36,.90,-1],br:.045,g:t=>({tl:mix(.22,1,ss(26.0,27.2,t))}),lpT:t=>{const k=ss(25.75,26.3,t);return[lw(-2,7,14,W2,mix(16,30,k),30),lw(0,3.4,8.2,0xffb860,mix(1,5,k),16),lw(-7,6,1,W1,mix(10,20,k),28),lw(7,6,1,W1,mix(8,20,k),28),lw(0,8,-14,W1,mix(18,28,k),36)]}}],
[28.0,30.1,'buku',[0,9,30,0,30,-30,50],[0,8.4,27,0,15,-30,50],t=>{},{sh:[0,6,-10,40],ez:1,bl:[.16,.74,-1],br:.05,g:t=>({bara:.25}),lp:[lw(0,12,14,0xa098ff,34,50),lw(-6,8,2,0xc0a0ff,20,36),lw(6,8,-8,W2,20,36),lw(0,8,-34,0xff5a7a,30,40)]}],
[30.1,33.0,'buku',[-1.2,7.6,24,0,6.8,-20,46],[.4,6.6,14.5,0,7.4,-20,46],t=>{letak('asap',0,0,-15,1.35).set(t,1)},{sh:[0,5,0,28],bl:[.24,.80,-1],br:.04,g:t=>({bara:.4}),lp:[lw(0,10,16,W2,34,40),lw(-5,8,2,0xb0a0ff,22,34),lw(5,8,-6,0xffb070,22,34),lw(0,7,-24,0xff4a6a,46,40)]}],
[33.0,35.45,'buku',[2.0,5.4,19,0,5.6,-3,43],[0,5.0,15.6,0,5.4,-3,43],t=>{const k=ss(33.1,34.3,t);letak('asap',.12*S1(t*2),mix(-3,0,k),-3,mix(.6,1.32,k)).set(t,k)},{sh:[0,4,-2,16],bl:[.30,1.0,-1],br:.035,g:t=>({bara:.7}),lpT:t=>[lw(-2,8,8,0xc8b0ff,28,30),lw(5,6,4,0xb080ff,22,28),lw(0,5,-9,0xff3a5a,44*ss(33.2,34.2,t),30),lw(0,2,3,0xff7a50,10,18)]}],
[35.45,38.75,'buku',[-2.4,6.4,22,0,5.9,0,43],[.4,6.0,19,0,5.9,0,43],t=>{letak('pasir',0,.1,0,.98,.2).set(ss(35.4,38.9,t));letak('asap',-3.0,0,-6,.95).set(t,1)},{sh:[0,5,0,16],bl:[.34,1.0,-1],br:.035,g:t=>({bara:.4}),lp:[lw(-3,9,9,W2,38,34),lw(5,6,6,0xb090ff,24,28),lw(0,6,-6,0xffa050,34,30),lw(-4,4,-12,0xff4a6a,24,26)]}],
[38.75,42.55,'buku',[1.8,4.9,17.6,0,4.2,0,42],[0,4.6,14.8,0,4.2,0,42],t=>{const f=t<40.6?.80+.12*S1(t*17)+.08*S1(t*29):.85*Math.exp(-3.2*(t-40.6))*(1+.5*S1(t*31));letak('lt1',1.55,0,1.2,1.30).set(Math.max(0,f));const h=ss(40.9,42.0,t);letak('asap',-1.45,0,-.8,mix(1.05,.92,h)).set(t,1)},{sh:[0,3,0,13],bl:[.34,1.0,-1],br:.035,g:t=>({bara:.3}),lpT:t=>{const f=t<40.6?1:Math.exp(-3.2*(t-40.6));return[lw(-2,8,8,0xb8a8ff,24,30),lw(1.5,3.4,3.4,0xffb050,15*f,16),lw(5,6,3,0x9a80ff,16,26),lw(-3,4,-6,0xff4a6a,mix(14,26,f),24)]}}],
[42.55,44.25,'kampung',null,null,t=>{const u=(t-42.55)/1.7;return[mix(2.4,.6,u),mix(6.4,7.2,u),mix(18,14,u),0,mix(12.5,13.5,u),-46,47]},{sh:[0,4,-20,50],bl:[-.17,.33,-1],br:.075,nyala:t=>i=>.8,lp:[lw(2,8,8,W2,26,36),lw(-8,9,-24,W1,40,44),lw(8,9,-46,W1,46,50),lw(0,10,-120,W2,70,70)]}],
[44.25,47.25,'buku',[-1.6,6.4,21,0,6.0,-3,44],[.2,5.8,17.6,0,5.9,-3,44],t=>{letak('asap',0,0,-2.4,1.25).set(t,1)},{sh:[0,4,-1,18],bl:[.30,1.0,-1],br:.035,g:t=>({bara:.5}),lp:[lw(-3,9,10,W2,28,34),lw(5,7,4,0xb090ff,26,30),lw(-5,5,2,0xffa060,18,26),lw(0,5,-10,0xff3a5a,40,30)]}],
[47.25,49.5,'kampung',null,null,t=>{const u=(t-47.25)/2.25;return[lx(-60)+mix(-1.5,0,u),mix(9.5,11,u),mix(-54,-66,u),0,mix(19,21,u),-130,44]},{sh:[0,8,-110,60],bl:[.24,.62,-1],br:.055,nyala:t=>i=>1,lp:[lw(0,14,-100,W2,90,80),lw(-14,9,-104,W1,40,50),lw(14,9,-104,W1,40,50)]}],
[49.5,53.25,'gelap',[-1.6,6.2,19.6,0,4.5,0,43],[0,5.9,17.4,0,4.5,0,43],t=>{const a=ss(50.0,50.9,t),b=ss(51.0,51.7,t);letak('sj1',1.15,.05,.6,.98);const p=letak('pancar',1.15,-1,.4,.66);p.scale.y=.7;p.u.k.value=.9;letak('lt1',3.55,0,-1.2,1.0).set(0);const x=mix(-4.4,-1.75,a)-.75*b;letak('asap',x+.08*S1(t*21)*a*(1-b),0,-.2,mix(.88,.72,b)).set(t,mix(1,.75,b));TITIK=[1.15,.6,.6,.35]},{sh:[0,3,0,13],bl:[.32,1.0,-1],br:.035,g:t=>({bara:.25}),lp:[lw(1.2,9,3,0xffe6b0,40,24),lw(-6,6,6,0xa080ff,20,24),lw(-4,3,-4,0xff4a6a,16,20),lw(0,8,-12,0x8a70ff,22,34)]}],
[53.25,56.3,'taman',[1.6,6.2,19.6,0,4.5,0,43],[0,5.9,17.4,0,4.5,0,43],t=>{letak('sj1',0,.05,1.1,.98);const p=letak('pancar',0,-1,.4,.66);p.scale.y=.7;p.u.k.value=.8;org('L',t,{...duduk,x:0,z:.7,ry:.03,...doa,blink:t<53.7||t>55.4?1:0,hx:mix(-.02,-.12,ss(53.6,54.4,t)),look:[0,.6],mouth:.10+.10*Math.abs(S1(t*4.6)),brow:.7});letak('lt1',2.75,0,.4,1.05).set(1);nur(t,-2.6+.3*S1(t*1.3),5.2+.25*S1(t*1.9),-.5,.8,.7);TITIK=[0,.8,1.1,.25]},{sh:[0,3,0,13],bl:[-.32,.90,-1],br:.045,g:t=>({tl:mix(.4,1,ss(53.4,55,t))}),lp:TL(1.1)}],
[56.3,TAMAT+.1,'taman',null,null,t=>{const u=.86*ss(56.4,59.2,t)+.14*ss(57,63.5,t);[['Y',-3.9,.2,.15,1.3,-1],['I',-1.7,-.6,.05,1.24,-1],['U',1.7,-.6,-.05,1.28,1],['N',3.9,.2,-.15,1,1],['A',-2.5,2.4,.1,1,-1],['L',0,2.9,0,1.3,1],['S',2.5,2.4,-.1,1,1]].forEach(([n,x,z,ry,sk,h],i)=>{org(n,t,{x,z,ry,...PT(h),...(i%3===2?{[h>0?'hL':'hR']:[-h*1.0,2.1+.14*S1(t*7+x),.3]}:{}),mouth:.16,look:[0,.3]});pegangL('lt'+(i+1),t,.85,x,z,ry,sk,.36*sk,h,1.88)});nur(t,2.6*S1(t*.7),mix(7.2,10,u)+.4*S1(t*1.3),0,ss(56.4,57,t),1.1);return[mix(1.4,0,u),mix(5.4,6.4,u),mix(19,36,u),0,mix(5.4,16.4,u),mix(0,-14,u),mix(42,51,u),mix(-150,-80,u)]},{sh:[0,4,2,28],bl:[.20,.66,-1],br:.05,lp:[lw(0,8,12,W2,36,34),lw(-7,6,2,W1,20,28),lw(7,6,2,W1,20,28),lw(0,8,-14,W1,30,36)]}]
];
// titik cahaya lembut
let TITIK=null;const CH=[0,1,2].map(i=>{const q=new T.Sprite(new T.SpriteMaterial({map:D.titikT(),color:[0xffd890,0xfff4d8,0xffc070][i],transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));q.sz=[9,4,18][i];q.op=[.36,.45,.14][i];return q});
const _a=new T.Color(),_b=new T.Color();function mix2(a,b,k){return _a.set(a).lerp(_b.set(b),k).getHex()}
// ---------- 2D ----------
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=270;sm.height=480;const sg=sm.getContext('2d',{willReadFrequently:true});
const KR='#faf1de',EM='#f6cf86',PD=.32,UG='#c9bfe8';
function babak3(t,i,al){const[a,z,n,c0,c1,act,op]=SY[i],s=set(n);SC=s;KW.forEach(k=>{k.g.visible=false;k.g.removeFromParent()});Object.values(PR).forEach(p=>{p.visible=false;p.removeFromParent()});reset();U.t.value=t;
 const u=(t-a)/(z-a),e=op.ez?ss(0,1,u):u*.75+.25*ss(0,1,u),pasang=c=>{cam.fov=c[6];cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4],c[5]);cam.setViewOffset(W,HH,0,c[7]??op.dy??-150,W,HH);cam.updateProjectionMatrix();cam.updateMatrixWorld()};if(c0)pasang(c0.map((q,j)=>mix(q,c1[j],e)));const kc=act(t);if(kc)pasang(kc);
 s.sedia({...op,lp:op.lpT?op.lpT(t):op.lp});s.fog.density=(s.f0??=s.fog.density)*(op.fk??1);s.gerak(t,{...(op.g?op.g(t):{}),nyala:op.nyala?.(t),lampu:op.lamp?.(t)});
 if(n!=='jalan'){const p=op.pg?op.pg(t):0;s.langit.u.pg.value=p;s.c0??=s.fog.color.clone();s.fog.color.copy(s.c0).lerp(_a.set(0xe0a08c),p);s.sun.color.set(0xa9b4ff).lerp(_a.set(0xffd2a0),p);s.hemi.color.set(0x8d84e6).lerp(_a.set(0xd0b8e0),p)}
 CH.forEach(q=>{q.removeFromParent();if(TITIK){s.add(q);q.position.set(TITIK[0],TITIK[1],TITIK[2]);q.scale.setScalar(q.sz*(1+.04*S1(t*5+q.sz)));q.material.opacity=Math.min(1,q.op*TITIK[3])}});
 r.render(s,cam);g.globalAlpha=al;g.drawImage(r.domElement,0,0);g.globalAlpha=1;for(const[q,x,y,z,c,a]of TAG){const v=new T.Vector3(x,y,z).project(cam);if(a>.01&&v.z<1)jarak(q,(v.x*.5+.5)*W,(.5-v.y*.5)*HH,34,7,c,a*al)}return op}
// teks *emas condong*; setiap baris [masa, teks, saiz]
const lebar=(q,sz)=>q.split('*').reduce((w,p,i)=>{g.font=`${sz}px ${i%2?'Italik':'Serif2'}`;return w+g.measureText(p).width},0);
function baris(q,y,sz,al,{dy=0,maks=950}={}){if(al<=.004)return;let w=lebar(q,sz);if(w>maks){sz*=maks/w;w=lebar(q,sz)}let x=W/2-w/2;g.save();g.globalAlpha=al;g.textAlign='left';g.textBaseline='alphabetic';q.split('*').forEach((p,i)=>{if(!p)return;g.font=`${sz}px ${i%2?'Italik':'Serif2'}`;g.fillStyle=i%2?EM:KR;g.shadowColor='rgba(8,4,28,.95)';for(const b of[34,10]){g.shadowBlur=b;g.fillText(p,x,y+dy)}g.shadowBlur=0;g.fillText(p,x,y+dy);x+=g.measureText(p).width});g.restore()}
function jarak(q,x,y,sz,tr,c,al=1,al2='center',bold=600){g.save();g.globalAlpha=al;g.font=`${bold} ${sz}px Sans2`;g.letterSpacing=tr+'px';g.fillStyle=c;g.textAlign=al2;g.shadowColor='rgba(8,4,28,.9)';g.shadowBlur=14;g.fillText(q,x+(al2==='center'?tr/2:0),y);g.restore()}
function arab(q,y,sz,al,c=EM){if(al<=.004)return;g.save();g.globalAlpha=al;g.direction='rtl';g.textAlign='center';g.font=`${sz}px Amiri`;g.fillStyle=c;g.shadowColor='rgba(8,4,28,.95)';for(const b of[30,10]){g.shadowBlur=b;g.fillText(q,W/2,y)}g.restore()}
function hias(y,l,al){if(al<=.004)return;g.save();g.globalAlpha=al*.8;g.strokeStyle=g.fillStyle=EM;g.lineWidth=2.5;g.beginPath();g.moveTo(W/2-l,y);g.lineTo(W/2-22,y);g.moveTo(W/2+22,y);g.lineTo(W/2+l,y);g.stroke();g.beginPath();g.moveTo(W/2,y-10);g.lineTo(W/2+10,y);g.lineTo(W/2,y+10);g.lineTo(W/2-10,y);g.fill();g.restore()}
// kapsyen: [mula, tamat, baris[[masa, teks, saiz?]], tambahan]
const CAP=[
[3.6,5.32,[[3.62,'*Bulan puasa*,',92],[4.46,'tak payah cerita.']]],
[5.38,6.2,[[5.4,'*Semua orang* tahu:',88]]],
[6.27,7.1,[[6.29,'bangun *sahur*,',92]]],
[7.18,8.4,[[7.2,'buka puasa *awal*,',92]]],
[8.47,9.6,[[8.49,'baca *doa* apa,',92]]],
[9.66,10.46,[[9.68,'*terawih*,',104]]],
[10.52,11.5,[[10.54,'baca *Quran*.',96]]],
[14.92,18.1,[[14.94,'Tapi tak *semua*',88],[15.8,'yang *Allah pilih*'],[16.55,'untuk buat.']]],
[18.36,19.55,[[18.38,'*Subhanallah*.',108]]],
[19.78,21.45,[[19.8,'Tuan-tuan tahu'],[20.5,'*nikmat* apa tu?',92]]],
[21.62,25.1,[[21.64,'Yang tu nama dia'],[22.3,'*nikmat hidayah*.',108]]],
[25.36,27.8,[[25.5,'*Nikmat hidayah*.',116]]],
[28.08,30.05,[[28.1,'Dalam *alam* ni,',92]]],
[30.2,32.85,[[30.22,'yang *paling reti*',88],[31.2,'semua benda *ibadat* ni,']]],
[33.0,35.3,[[33.02,'nama dia'],[33.5,'*Iblis*.',124]]],
[35.6,38.6,[[35.62,'Tuan-tuan ingat'],[36.2,'dia *ibadat*'],[36.75,'*10,000 tahun?*',108]]],
[38.86,41.6,[[38.9,'*Iblis*…',124]]],
[42.66,44.2,[[42.68,'Sampai *malam ni*,',96]]],
[44.4,47.2,[[44.42,'Iblis masih lagi'],[45.7,'yang *paling reti*',96]],(t,a)=>jarak('IBLIS DARIPADA GOLONGAN JIN  ·  AL-KAHFI 18:50',W/2,1840,27,3,EM,ss(45.0,45.6,t)*a)],
[47.3,49.42,[[47.32,'tentang *ibadah*'],[48.2,'kepada *Allah*.',92]]],
[49.68,53.15,[[49.7,'Tapi dia *tak boleh*'],[50.45,'*buat dah*',108],[51.25,'sampai malam ni.']]],
[53.6,56.2,[[53.62,'Kita *masih boleh*.',108]]]];
function kapsyen(t){const q=t;for(const[a,z,L,x]of CAP){if(q<a-.05||q>z+.12)continue;const kel=1-ss(z-.2,z+.02,q);let y=L.length>1&&!x?.length?378:420;if(x&&L.length===1)y=478;for(const[m,s,sz=78]of L){const k=ss(m,m+.34,q);y+=0;baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(q,kel*ss(a,a+.4,q))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const tj=t<V0,akh=ss(56.7,57.5,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[60.0,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 09',W/2,994,36,9,EM,a(.8));baris('*Nikmat Hidayah*',1086,78,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 09',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(akh>0){const a=x=>ss(x,x+.7,t);baris('Kalau hati tergerak,',500,92,a(57.1));baris('*jangan tunggu esok.*',622,100,a(57.7));hias(688,120,a(58.3));jarak('JUMPA DI EPISOD 10',W/2,752,32,7,KR,a(58.8));jarak('CHILL RAMADAN',W/2,806,25,8,EM,a(59.1));jarak('Suara & sumber: TikTok @wan_mane',W/2,1846,27,1,KR,a(59.4),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
