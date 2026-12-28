// Chill Ramadan Episod 15 "Lima Minit Lagi": suara janaan komputer + dunia 3D (rumah, dapur, taman siang, kampung, masjid). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {dinding} from './malam_dicari.js';import {tidur} from './tarawih.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=102,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(0?0:D[n]||J[n]||P6[n]||P7[n]||P5[n]||P8[n]||P9[n]||P15[n])());
// ---- watak ----
const O=(gaya,shirt,o={})=>murid({gaya,shirt,pants:shirt,...o}),DW={dewasa:true,pipi:.28},DY={...DW,lengan:0xf0e4cc,trim:0xe8b84a,kolar:0xe8b84a,pants:0xf0e4cc};
const Q={
 U:O('songkok',0x2b3a66,{...DW,pants:0x23263a,trim:0xa9c0ff,kulit:0xc98f62}), // penceramah (ilustrasi, bukan potret)
 A:O('songkok',0x18988c,{sampin:0x7a2f5a,kulit:0xe8ae80}),S:O('tudung',0xb9a4ec,{tdg:0xf07fa6,trim:0xf3dca6}),
 I:O('tudung',0x2f8f83,{...DW,tdg:0xf0c46a,trim:0xf3dca6}),Y:O('songkok',0x33509e,{...DW,sampin:0x8c2f4a,kulit:0xd69a6c}),
 L:O('jambul',0x5d7a3a,{...DW,lengan:0x5d7a3a,trim:0xffd45e,kolar:0xffd45e,pants:0x2f2b45,kulit:0xe0a878}),
 C:O('ekor',0xe23b43,{lengan:0xe23b43,trim:0xffd45e,kolar:0xffd45e,skirt:0xe23b43,pants:0x2b3a6b,kulit:0xf9cda6}),N:O('jambul',0xf0a022,{lengan:0xf0a022,trim:0xfff0c0,kolar:0xfff0c0,pants:0x5a2d82,kulit:0x8f5a38}),
 R:O('songkok',0xe6ecf8,{...DW,sampin:0x2f5fa8,kulit:0xe0a878})}; // R = L selepas berubah
Q.NN=O('tudung',0xf6f1fb,{...DW,tdg:0xfaf6ff,trim:0xd9c4ee,kaca:true,kulit:0xd69a6c}); // nenek bertelekung
Q.G=O('songkok',0xf4eefa,{...DW,sampin:0,pants:0xf4eefa,topi:0xfaf6ff,kopiah:true,janggut:0xd9d2dc,kulit:0xe0a878}); // guru tua (ilustrasi umum)
Q.H=O('jambul',0xfaf6ff,{...DW,lengan:0xfaf6ff,trim:0xffffff,kolar:0xffffff,pants:0xf4eefa,kulit:0xd69a6c}); // jemaah berihram
Q.D=O('jambul',0x4a8fd8,{trim:0xffe08a,pants:0x2f4f8a,kulit:0xe8ae80}); // adik
const KW=Object.values(Q),TG={H:1.3,G:1.28,NN:1.22,U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const PR={jamL:P15.jamL(),kucing:P15.kucing(),kucingT:P15.kucingT(),gb:P15.gebar(),dapur:P15.dapur(),awanA:P15.awanAyam(),awan1:P15.awanP(3),awan2:P15.awanP(8),nasi:P15.nasiP(),bilik:P15.bilik(),air:P15.airG(),gema:P15.gema(),dinding:dinding(),td:tidur(),tdY:tidur(0xb8608a),jd:P9.juadah(),timbun:B.timbun(),pancar:E.pancar(),
 zz:BK('Zzz…',{warna:0xd8ccff,ek:-1}),zz2:BK('Zzz…',{warna:0xffe0b0,ek:1}),q1:BK('Adik, bangun!',{ek:1}),q2:BK('Nasi dah siap!',{ek:1}),q5:BK('5 minit lagi…',{warna:0xd8ccff,ek:-1}),mw:BK('Meow?',{ek:-1}),krk:BK('Krukkk…',{ek:-1}),kr1:BK('KRINGGG!',{kasar:1,kw:0xffc23a,tw:'#a02848'}),kr2:BK('KRINGGG!',{kasar:1,sd:3,kw:0xffc23a,tw:'#a02848'}),ad1:BK('Adik…',{ek:1}),ad2:BK('Adik…',{ek:1}),ad3:BK('Adik!',{ek:-1})};
for(let i=1;i<=5;i++)PR['nur'+i]=P9.nur();for(let i=1;i<=4;i++)PR['bt'+i]=BT();
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>94.7?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// saf jemaah: baris z, x berselang 2.55; tapis(i,j) memberi skala 0..1
const saf=(Z,n,f=()=>1,dx=2.55,cx=()=>0)=>{const L=[];Z.forEach((z,j)=>{for(let i=0;i<n;i++){const x=(i-(n-1)/2)*dx,k=f(i,j);L.push([(i*7+j*5+(i*j)%3)%6,cx(z)+x,z,PI,(((i*7+j*5+(i*j)%3)%6)===2?1.0:1.28)*Math.max(0,k),0])}});letak('jem',0,0,0).set(L)};
const qiam={hL:[-.12,1.38,.62],pL:[-.8,-.5,.2],rL:[.4,0,-1],hR:[.12,1.46,.64],pR:[.8,-.5,.2],rR:[-.4,0,-1],hx:.14};
const baring=(n,x,y,z,p={})=>{const g=Q[n].g;org(n,0,p);const Y=new T.Vector3(-1,0,0),Zz=new T.Vector3(0,.80,.60).normalize(),X=new T.Vector3().crossVectors(Y,Zz);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Zz));g.position.set(x,y,z)};
const LS=[lw(0,9,6,W2,40,46),lw(-2,7,14,W2,16,24),lw(0,7,-6,W1,24,32)],LS2=[lw(0,9,10,W2,38,46),lw(-5,6,6,W1,12,28),lw(0,6,-6,W1,18,32)],MZ=[-124,-129,-134,-139,-144];
const ruj=(q,m)=>(t,a)=>jarak(q,W/2,1846,27,3,EM,ss(m,m+.6,t)*a);
const lt=(t,x,z,ry,sk=1,k=1,n='lt1')=>pegangL(n,t,k,x,z,ry,sk,.40,1,1.88),beg2=(n,x,z,ry,sk,u,y=0,s=.9)=>{const d=dunia(x,z,ry,sk,[u*.64,.80,.20]);letak(n,d[0],d[1]+.18+y,d[2],s*sk,ry)};
const BL=(k=1)=>[lw(1,8,9,W2,36*k,36),lw(-7,9,-5,W1,28*k,34),lw(8,9,-16,0x9fb4ff,28*k,40),lw(-8,9,-34,W1,30*k,40)]; // bandar
const GL=(x=0,z=-3,k=1)=>[lw(0,9,2,0x8f86ff,15,44),lw(x,3.2,z,0xffb860,20*k,18),lw(5,7,-2,0x7f9aff,11,30)]; // bilik malam, satu lampu kecil
const siap=(n,t,x,z,ry,p={})=>org(n,t,{...duduk,x,z,ry,...doa,blink:0,mouth:.08+.08*Math.abs(S1(t*4.2)),...p});
const nurI=(i,t,x,y,z,k=1,s=.34,ek=.5)=>letak('nur'+i,x,y,z,s).set(t,k,ek);
const AO=(bl=[-.5,.9,-1])=>({sh:[0,6,0,20],bl,br:.05,g:t=>({buka:0}),lp:[lw(0,10,16,W2,46,44),lw(-10,6,2,0xc8a0ff,26,34),lw(10,6,2,0xffb0a0,26,34)]});
const SO={sh:[0,2,-5,12],bl:[-.75,.85,-.35],br:.05,lp:[lw(0,9,3,W2,42,44),lw(0,4,-1.4,W1,12,24)]};
// ---- pembantu Episod 15 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(q,W/2,1836,40,5,EM,k)};
const jm=(x,y,z,s,ry,o)=>letak('jamL',x,y,z,s,ry).set(o),kc=(x,y,z,s,ry,o)=>letak('kucing',x,y,z,s,ry).set(o);
const nafas=t=>.025*S1(t*2.2);
// katil budak: bantal di kiri. tilam pada (x,z) skala s; kepala lebih kurang x-3.9s
const tido=(t,x,z,s,p={},n='D',td='td')=>{const S=n==='D'?s*1.22:s;letak(td,x,.05,z,s);if(p.dd!==0&&n==='D')letak('bilik',0,-1.75,-10.68);baring(n,x-.54*s,.05+1.02*s,z,{s:S/(TG[n]||1)*(n==='D'?1:1.3),blink:0,sq:nafas(t),...p})};
const kx=(x,s)=>x-4.0*s; // kedudukan kepala
const DM=(k=1,x=2,z=1)=>[lw(0,9,5,0x9a90ff,24*k,46),lw(x,5,z,0xffb860,20*k,22),lw(5,8,-3,0x8aa0ff,18*k,34)]; // bilik malam
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)]; // rumah terang
const DO=(o={})=>({sh:[0,2,-3,14],bl:[.33,.42,-1],br:.07,lp:DM(),...o});
const DP=(k=1)=>[lw(-.2,8,-3.6,W2,27*k,34),lw(1.4,4.2,-4.6,0xffa050,14*k,16),lw(0,8,8,0x9a90ff,14,40)]; // dapur
const LIMA={hR:[.62,2.05,.95],pR:[1,-.2,0],rR:[0,.1,1]};
const layan=(t,f=0)=>({hL:[-.45,1.25,.95],hR:[.45+.12*S1(t*3+f),1.45+.16*S1(t*3+f),.98]});
const kecil=(n,s,p)=>({s:s/(TG[n]||1),...p});
const HR=(t,o={})=>({sh:[0,4,2,18],bl:[-.55,.95,-1],br:.07,si:1.7,hi:1.9,ei:.55,arah:[-.5,.9,.5],g:t=>({tl:0}),...o});
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk: jam loceng di hadapan, budak tidur di belakang
[0,3.5,'dalam',null,null,t=>{const u=t/3.5,b=ss(.9,1.0,t)*(1-ss(2.35,2.4,t));tido(t,1.5,-4.2,.88,{dd:0,mouth:.12+.06*S1(t*2)});jm(1.55,0,2.2,.68,-.18,{t,jam:4.98,bunyi:b,buka:b>.5?1:.55,mul:b>.5?.7:0,look:[-.3,.2]});return[mix(.6,.1,u),mix(4.2,4.4,u),mix(12.4,11.6,u),0,mix(4.9,4.8,u),-3,47]},DO({lp:DM(1.15,1.5,4.5)})],
// 1 penceramah
[3.5,5.5,'surau',[1.4,5.3,8.8,0,3.6,-6.4,40],[.5,5.1,7.8,0,3.6,-6.4,40],t=>{org('U',t,{...duduk,z:-6.6,...syarah(t),brow:.7});TITIK=[0,3.0,-4.6,.2]},SO],
// 2 paling bahaya
[5.5,7.95,'gelap',null,null,t=>{const u=(t-5.5)/2.45;[['C',-2.3,0,.35],['A',0,.5,0],['N',2.3,0,-.35]].forEach(([n,x,z,ry],i)=>org(n,t+i,{x:x+.05*S1(t*34+i*2),z,ry,hL:[-.30,1.85,.80],hR:[.30,1.85,.80],pL:[-1,-.6,0],pR:[1,-.6,0],mouth:.3,marah:-.9,brow:1.2,look:[.5*S1(t*3.1+i),.35],blink:1,s:1.08}));return[mix(1.2,-.2,u),mix(4.6,4.2,u),mix(15.5,12.8,u),0,mix(4.7,4.5,u),0,44]},{sh:[0,3,0,14],bl:[-.45,.8,-1],br:.06,g:t=>({bara:0}),lp:[lw(0,7,10,0xc8a0ff,40,34),lw(-6,4,-3,0xff5a6a,26,24),lw(6,4,-3,0x6a7aff,28,24)]}],
// 3 "Lima minit lagi."
[7.95,9.95,'dalam',null,null,t=>{const u=(t-7.95)/2;tido(t,1.7,-2.0,1.0,{...LIMA,hR:[.62,2.0+.10*S1(t*2),1.0],mouth:t>8.2&&t<9.35?cakap(t,6,.4):.08,brow:.4});bl('q5',t,8.25,-.35,5.35,-2.4,.70);return[mix(-.8,-.4,u),mix(7.0,6.6,u),mix(9.4,8.6,u),mix(-.5,-.6,u),mix(3.5,3.5,u),-2.6,42]},DO({lp:DM(1.1,-1,3)})],
// 4 pukul lima pagi
[9.95,12.05,'dalam',null,null,t=>{const u=(t-9.95)/2.1;letak('bilik',0,-1.75,-10.68);jm(0,.02,-3.2,1.05,.0,{t,jam:5,bunyi:0,buka:kelip(t,2),mul:0,look:[.3*S1(t*2),0],cahaya:.35});return[mix(-1.6,.3,u),mix(3.9,4.2,u),mix(9.8,8.6,u),0,mix(4.6,4.6,u),-3.2,42]},DO({lp:DM(1.5,1.5,2)})],
// 5 mak kejut
[12.05,16.85,'dalam',null,null,t=>{const u=(t-12.05)/4.8,g1=.12*S1(t*11)*ss(13.6,13.8,t)*(1-ss(16.0,16.4,t)),d=ss(12.1,12.9,t),x=mix(3.4,.7,d);tido(t,1.6,-1.6,.92,{x:0,mouth:.1});Q.D.g.position.z+=.5*g1;org('I',t,{x,z:-4.6,ry:mix(-1.2,-.25,d),...(d<.98?jalan(t,6.5):{hL:[-.55,1.0+g1,1.05],hR:[.10,1.0-g1,1.10]}),bow:.16*d,hx:.12,mouth:t>14.05&&t<16.6?cakap(t,7,.5):.22,brow:.8,look:[-.4,-.5]});bl('q1',t,14.1,-1.65,7.0,-4.2,.60,0,{h:15.65});return[mix(1.6,.2,u),mix(7.4,6.9,u),mix(13.2,12.0,u),mix(.2,-.1,u),mix(3.9,4.0,u),-3,43]},DO({lp:DM(1.25,2.5,-1.5)})],
// 6 "Lima minit lagi, mak."
[16.85,19.2,'dalam',null,null,t=>{const u=(t-16.85)/2.35,h=ss(18.3,18.8,t),x=1.9,s=1.0;tido(t,x,-2.0,s,{...LIMA,hR:[mix(.62,.3,h),mix(2.0,1.2,h),1.0],mouth:t<18.7?cakap(t,6,.4):.05,hy:-.12});if(h>.01)letak('gb',mix(-.2,kx(x,s)+.22,h),mix(.55,.98,h),mix(-1.95,-1.55,h),1.30*Math.max(.05,h));return[mix(-.2,-.6,u),mix(7.2,6.9,u),mix(9.8,9.2,u),mix(-.4,-.7,u),3.5,-2.6,42]},DO({lp:DM(1.1,-1,3)})],
// 7 ayah bawa nasi
[19.2,22.65,'dalam',null,null,t=>{const u=(t-19.2)/3.45,d=ss(19.2,20.1,t),x=mix(4.6,1.3,d),ry=mix(-1.2,-.30,d);tido(t,1.6,-1.4,.92,{mouth:.1});letak('gb',kx(1.6,.92)+.2,.90,-1.02,1.20,0,0);org('Y',t,{x,z:-4.6,ry,...(d<.98?jalan(t,6.5):{}),hL:[-.42,1.28,1.05],hR:[.42,1.28,1.05],mouth:t>21.2&&t<22.4?cakap(t,7,.5):.22,brow:.8,look:[-.4,-.4]});const q=dunia(x,-4.6,ry,1.3,[0,1.22,1.22]);letak('nasi',q[0],q[1]+.06*S1(t*3),q[2],.78,ry);bl('q2',t,21.2,-1.65,7.0,-4.4,.58,0,{h:22.4});return[mix(1.4,.1,u),mix(7.4,6.9,u),mix(13.2,12.0,u),mix(.2,-.1,u),mix(3.9,4.0,u),-3,43]},DO({lp:DM(1.25,2.5,-1.5)})],
// 8 "Lima minit lagi, ayah."
[22.65,25.25,'dalam',null,null,t=>{const u=(t-22.65)/2.6,s=1.0,x=1.9,o=.06*S1(t*8)*(t<24.8);tido(t,x,-2.0,s,{});letak('gb',kx(x,s)+.22,.98+Math.abs(o),-1.55,1.30);bl('q5',t,22.95,-.45,5.5,-2.4,.70,0,{rz:0});return[mix(.6,-.4,u),mix(7.0,6.7,u),mix(9.6,8.8,u),-.6,3.5,-2.6,42]},DO({lp:DM(1.1,-1,3)})],
// 9 jam loceng berbunyi
[25.25,27.45,'dalam',null,null,t=>{letak('bilik',0,-1.75,-10.68);const u=(t-25.25)/2.2,k=ss(25.4,25.5,t);jm(0,.02,-3.0,1.05,.10*S1(t*9)*k,{t,jam:5.55,bunyi:k,buka:1,mul:.85*k,marah:.2,look:[0,0],cahaya:.4});bl('kr1',t,25.5,-1.15,6.85,-2.6,.46,0,{g:1});bl('kr2',t,26.1,1.25,6.2,-2.0,.40,0,{g:1});return[mix(1.4,-.2,u)+.05*S1(t*41)*k,mix(4.0,4.2,u)+.05*S1(t*37)*k,mix(10.0,8.8,u),0,mix(4.6,4.5,u),-3,43]},DO({lp:DM(1.6,1.5,2)})],
// 10 kucing pun tolong
[27.45,29.6,'dalam',null,null,t=>{const u=(t-27.45)/2.15,x=2.75,s=1.0,p=.5+.5*S1(t*9);tido(t,x,-2.6,s,{mouth:.08,hy:.05*p,hz:.05*p});kc(-3.0,.02,.0,.95,.55,{t,kaki:t>27.9?.35+.65*p:0,buka:1,mul:t>28.4&&t<29.2?.5:.02,hx:.05,hy:.25,look:[.3,.1]});bl('mw',t,28.2,-2.35,5.1,-.3,.52);return[mix(-1.2,-1.6,u),mix(6.4,6.0,u),mix(10.8,9.8,u),mix(-1.6,-1.8,u),mix(3.4,3.4,u),-2,42]},DO({lp:DM(1.25,-2,3.5)})],
// 11 "Lima minit lagi." kucing pun tidur
[29.6,31.75,'dalam',null,null,t=>{const u=(t-29.6)/2.15,x=1.7,s=.98;tido(t,x,-2.2,s,{...LIMA,hR:[.62,2.0+.06*S1(t*2),1.0],mouth:t>29.7&&t<30.95?cakap(t,5,.35):.08});letak('kucingT',x+.35,.05+1.50*s,-2.0,.86,.15).set(t);bl('zz',t,31.0,1.1,5.6,-2.4,.55);bl('zz2',t,30.8,-1.6,5.7,-2.6,.46);return[mix(-.4,0,u),mix(7.2,7.8,u),mix(9.6,11.6,u),mix(-.4,0,u),3.6,-2.6,42]},DO({lp:DM(1.1,-1,3)})],
// 12 bangun sendiri, segar
[31.75,36.45,'dalam',null,null,t=>{const u=(t-31.75)/4.7,b=ss(32.7,33.4,t),r=ss(33.6,34.5,t)*(1-ss(35.4,35.9,t));letak('td',1.2,.05,-3.4,.88);letak('bilik',0,-1.75,-10.68);org('D',t,{...duduk,x:-.6,z:-3.3,ry:.05,y:.55+.12*r,s:1.22,sq:-.05*r,hL:[mix(-.4,-.95,r),mix(1.0,2.55,r),mix(.8,.25,r)],hR:[mix(.4,.95,r),mix(1.0,2.55,r),mix(.8,.25,r)],blink:t<32.7?0:r>.4?0:kelip(t,1),mouth:mix(.05,.55,Math.max(r,.6*ss(35.4,35.8,t))),brow:.6,hx:-.10*r});if(t>34.3)[[-2.7,6.0,.32],[1.7,6.5,.40],[2.7,4.6,.28],[-3.1,3.9,.24]].forEach(([x,y,s],i)=>letak('bt'+(i+1),x,y+.12*S1(t*3+i),-3.6,s*back(ss(34.3+i*.12,34.7+i*.12,t))+.001,0,0,.4*S1(t*2+i)));letak('kucingT',3.4,1.55,-3.2,.74,-.2).set(t);return[mix(1.2,-.1,u),mix(6.2,5.7,u),mix(12.6,10.6,u),mix(.1,-.1,u),mix(4.5,4.4,u),-3.3,42]},DO({lpT:t=>[lw(0,9,5,0xffc8b0,mix(26,50,ss(32,35,t)),46),lw(5,8,-5,0xffb890,mix(20,52,ss(32,35,t)),36),lw(-5,6,3,W1,14,26)]})],
// 13 azan Subuh
[36.45,38.1,'kampung',null,null,t=>{const u=(t-36.45)/1.65;letak('gema',0,27,-172,1).set(t,1);return[lx(-60)+mix(-1.8,.4,u),mix(9.6,10.6,u),mix(-49,-54,u),0,mix(18.5,20,u),-130,46]},{sh:[0,8,-110,60],bl:[.30,.10,-1],br:.05,pg:t=>.58,nyala:t=>i=>.9,lp:[lw(0,14,-100,W2,80,80),lw(-14,9,-104,W1,40,50),lw(14,9,-104,W1,40,50),lw(lx(-60),9,-70,W1,30,40)]}],
// 14 terkejut
[38.1,38.95,'dalam',[0,5.0,8.8,0,3.9,-3,40],[0,4.9,6.4,0,3.9,-3,36],t=>{org('D',t,{...duduk,x:0,z:-3.2,s:1.25,y:.5,...tutup,mouth:.9,marah:-.5,brow:1.6,blink:1,look:[0,.1],hx:-.06})},DO({lp:[lw(0,8,6,0xffd0b8,48,40),lw(5,8,-5,0xffb890,40,36),lw(-5,6,3,0xa0a0ff,20,26)]})],
// 15 lima minit = satu jam
[38.95,42.45,'awan',null,null,t=>{const u=(t-38.95)/3.5,e=ss(39.3,41.5,t);jm(0,1.9,-4,1.28,.10*S1(t*1.3),{t,jam:5+e,bunyi:ss(41.6,41.7,t)*.5,buka:1,mul:ss(41.4,41.7,t)*.8,look:[Math.sin(-e*6.28-1.57)*0+.7*S1(e*6.28),.7*Math.cos(e*6.28)],cahaya:.45});HARI=[String(Math.round(mix(5,60,e))),ss(39.3,39.6,t)];return[mix(-2,.4,u),mix(8.2,8.0,u),mix(15.4,13.4,u),0,mix(6.0,6.0,u),-4,44]},AO([-.6,.9,-1])],
// 16 puasa juga hari itu
[42.45,45.0,'siang',null,null,t=>{const u=(t-42.45)/2.55,z=mix(2,7.5,u),x=tx(z);org('D',t,{x,z,ry:.10,s:1.15,...jalan(t,3.6),hL:[-.42,.70,.42],hR:[.42,.70,.42],bow:.16,hx:.22,hz:.08*S1(t*1.8),blink:.55,mouth:.0,marah:-.5,brow:.5});return[mix(2.6,1.4,u),mix(5.2,5.0,u),mix(19.5,20.5,u),x*.6+.2,mix(4.4,4.3,u),z,43]},HR(0)],
// 17 awan ayam goreng
[45.0,49.35,'siang',null,null,t=>{const u=(t-45)/4.35,k=ss(47.0,48.3,t);org('D',t,{...duduk,x:-1.2,z:-.4,ry:PI-.22,s:1.45,hx:-.30,hL:[-.35,.95,.72],hR:[.35,.95,.72],y:.04*Math.abs(S1(t*14))*(t>48.4)});letak('awanA',mix(1.2,.2,u),21.4,-34,mix(1.75,2.0,ss(46.4,48,t)),0,.12).set(k,t);letak('awan1',-22,25,-52,1.5);letak('awan2',22,30,-56,1.3);bl('krk',t,48.45,2.3,3.9,-.4,.78,0,{g:.6});return[mix(1.4,.2,u),mix(3.6,3.4,u),mix(18.8,18.0,u),0,mix(7.6,8.0,u),0,48]},HR(0,{bl:[-.75,.75,-1]})],
// 18 Nabi pesan
[49.35,53.35,'gurun',[-4,10,-20,0,21,-100,45],[2,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 19 keberkatan: sekeluarga bersahur, cahaya turun
[53.35,57.75,'dalam',null,null,t=>{const u=(t-53.35)/4.4,k=ss(55.8,57,t);letak('jd',0,.06,-2.6,.86);[['Y',-2.75,-5.5,.42],['I',2.75,-5.5,-.42],['D',0,-6.4,0]].forEach(([n,x,z,ry],i)=>org(n,t+i,{...duduk,x,z,ry,...layan(t,i*1.4),s:n==='D'?1.15:1,mouth:.2+.2*Math.abs(S1(t*3+i)),brow:.7}));const p=letak('pancar',0,-1.5,-2.8,.62);p.scale.y=.8;p.u.k.value=.26*k;for(let i=0;i<5;i++)nurI(i+1,t,(i-2)*1.7+.3*S1(t+i),7.2-4.0*ss(55.3+i*.22,57.1+i*.22,t),-3.4+.8*(i%2),ss(55.3+i*.22,55.8+i*.22,t),.24,.34);return[mix(-1.8,.2,u),mix(8.2,7.8,u),mix(14.6,13.4,u),0,mix(3.6,3.8,u),-3.8,43]},DO({lp:DS(1)})],
// 20 tak larat makan banyak
[57.75,60.65,'dalam',null,null,t=>{const u=(t-57.75)/2.9,q=S1(t*7)*ss(58.9,59.1,t);letak('timbun',0,.05,-3.2,.72);org('D',t,{...duduk,x:0,z:-5.4,s:1.35,hL:[-.55+.14*q,1.72,1.0],hR:[.55+.14*q,1.72,1.0],pL:[-1,-.4,0],pR:[1,-.4,0],hy:.20*q,mouth:.02,marah:-.7,brow:.9,look:[0,-.5]});return[mix(1.4,.2,u),mix(7.8,7.2,u),mix(10.4,9.4,u),0,mix(3.1,3.2,u),-4,42]},DO({lp:DS(1)})],
// 21 walau seteguk air
[60.65,62.9,'dalam',null,null,t=>{const u=(t-60.65)/2.25;letak('air',0,.05,-2.4,1.0).set(t,ss(60.8,61.8,t));org('D',t,{...duduk,x:2.7,z:-5.6,ry:-.28,s:1.2,hL:[-.4,1.0,.8],hR:[.4,1.0,.8],mouth:.3,brow:.8,look:[-.5,-.3]});return[mix(-1.4,-.2,u),mix(4.6,4.3,u),mix(8.6,7.4,u),.5,mix(3.4,3.4,u),-3,42]},DO({lp:[lw(0,9,4,W2,30,44),lw(-3,5,-4,0xffd890,18,20),lw(4,5,2,0x9ab0ff,16,24)]})],
// 22 ada seorang: satu rumah menyala
[62.9,67.55,'kampung',null,null,t=>{const u=ss(62.9,67.7,t);return[mix(2,1.5,u),mix(15,11.5,u),mix(18,10,u),mix(-2,-17,u),mix(13.5,13.5,u),mix(-40,-24,u),mix(50,46,u)]},{sh:[0,4,-30,60],bl:[.22,.58,-1],br:.06,nyala:t=>i=>i===1?mix(.05,1.3,ss(64.1,64.9,t)):.03,lamp:t=>i=>.10,lpT:t=>[lw(-14,7,-17,W2,46*ss(64.1,64.9,t),30),lw(0,16,14,0x8a90ff,46,70),lw(0,14,-60,0x7a80ff,40,70),lw(0,14,-150,W2,30,70)]}],
// 23 Mak.
[67.55,68.8,'dalam',[.8,5.2,3.2,0,3.95,-6.2,37],[.2,5.1,2.2,0,3.95,-6.2,36],t=>{letak('dapur',0,.02,-9.1).set({t,api:1,wap:1,lampu:1});org('I',t,{x:0,z:-6.0,ry:.04,...pangku,mouth:.05,brow:.4,hz:.06})},DO({sh:[0,3,-6,12],g:t=>({tikar:0,mundur:1}),lp:DP(1.1)})],
// 24 bangun paling awal
[68.8,71.3,'dalam',null,null,t=>{const u=(t-68.8)/2.5,d=ss(68.8,70.2,t),x=mix(7.0,2.0,d),L=ss(70.15,70.3,t);letak('dapur',-1.0,.02,-9.1).set({t,api:0,wap:0,lampu:L,ly:8.6});jm(-3.4,2.30,-8.4,.40,.25,{t,jam:4,buka:.4,mul:0,cahaya:.1});org('I',t,{x,z:-5.2,ry:mix(-1.4,-.7,d),...(d<.98?jalan(t,6.5):{hR:[.75,2.45-.3*L,.6]}),mouth:.05,blink:d<.98?.55:1,brow:.3});return[mix(1.6,.4,u),mix(6.6,6.2,u),mix(9.2,8.0,u),-.2,mix(4.8,4.7,u),-7,44]},DO({sh:[0,3,-6,14],g:t=>({tikar:0,mundur:1}),lpT:t=>{const L=ss(70.15,70.3,t);return[lw(-1.2,8,-3.6,W2,mix(2,30,L),34),lw(1,4.2,-4.6,0xffa050,6*L,16),lw(0,8,8,0x9a90ff,20,44),lw(6,7,-4,0x8aa0ff,24,30)]}})],
// 25 dia masak
[71.3,72.95,'dalam',[1.6,6.4,6.4,-.3,4.2,-7,42],[.5,6.1,5.4,-.3,4.2,-7,42],t=>{letak('dapur',0,.02,-9.1).set({t,api:1,wap:1.4,lampu:1});org('I',t,{x:-1.7,z:-6.3,ry:PI/2-.42,hL:[-.62+.16*S1(t*7),1.85+.05*S1(t*14),1.10],hR:[.45,1.15,.85],hx:.12,mouth:.05,brow:.4})},DO({sh:[0,3,-6,12],g:t=>({tikar:0,mundur:1}),lp:DP(1.15)})],
// 26 kejut kita tiga kali
[72.95,76.05,'dalam',null,null,t=>{const u=(t-72.95)/3.1,g1=.12*S1(t*11);tido(t,1.6,-1.6,.92,{mouth:.1});org('I',t,{x:.7,z:-4.6,ry:-.25,hL:[-.55,1.0+g1,1.05],hR:[.10,1.0-g1,1.10],bow:.16,hx:.12,mouth:cakap(t,6,.35),brow:.5,look:[-.4,-.5]});[[74.35,-2.45,5.5,.58],[74.8,-1.5,7.0,.62],[75.2,2.3,6.9,.70]].forEach(([m,x,y,s],i)=>bl('ad'+(i+1),t,m,x,y,-4.4,s));return[mix(-1.2,.2,u),mix(7.3,6.9,u),mix(13.0,12.2,u),0,mix(4.0,4.1,u),-3,43]},DO({lp:DM(1.25,2.5,-1.5)})],
// 27 panaskan nasi semula
[76.05,80.35,'dalam',null,null,t=>{const u=ss(76.05,80.4,t),w=ss(78.0,79.6,t);letak('dapur',-1.6,.02,-9.1).set({t,api:w,wap:1.5*w,lampu:.8});org('I',t,{x:1.7,z:-6.0,ry:-.62,hL:[-.38,1.42,1.0],hR:[.38,1.42,1.0],hx:.24,blink:.7,mouth:0,brow:.2,look:[0,-.6],sq:.02*S1(t*1.6)});const q=dunia(1.7,-6.0,-.62,1.24,[0,1.36,1.20]);letak('nasi',q[0],q[1],q[2],.70,.4);return[mix(3.2,.9,u),mix(6.4,6.0,u),mix(7.4,6.0,u),mix(.6,.7,u),4.1,-7,42]},DO({sh:[0,3,-6,12],g:t=>({tikar:0,mundur:1}),lpT:t=>[lw(-1.6,8,-3.6,W2,24,34),lw(-.4,4.2,-5.2,0xffa050,18*ss(78,79.6,t),16),lw(3,7,2,0x9a90ff,26,30)]})],
// 28 malam esoknya, mak bangun
[80.35,83.3,'dalam',null,null,t=>{const u=(t-80.35)/2.95,b=ss(81.7,82.4,t);letak('tdY',1.2,.05,-3.4,.88);if(b<.5)tido(t,1.2,-3.4,.88,{y:.95,mouth:.05},'I','tdY');else org('I',t,{...duduk,x:-.7,z:-3.4,ry:.55*ss(82.4,83,t),y:.5,...pangku,blink:mix(.35,1,ss(82.3,82.8,t)),brow:.8,mouth:.12,look:[.6*ss(82.4,83,t),.1],sq:.1*(1-ss(82.2,82.6,t))});return[mix(-.8,.4,u),mix(6.8,6.3,u),mix(12.0,11.2,u),mix(0,.3,u),mix(3.9,4.2,u),-3.4,42]},DO({lpT:t=>[lw(0,9,5,0x9a90ff,26,46),lw(8,5,2,0xffc070,mix(6,54,ss(81.0,82.2,t)),26),lw(5,8,-3,0x8aa0ff,14,34)]})],
// 29 lampu dapur dah menyala (mengintai dari pintu)
[83.3,85.7,'dalam',null,null,t=>{const u=(t-83.3)/2.4;letak('dinding',0,0,1.4);letak('dapur',0,.02,-9.1).set({t,api:1,wap:1.2,lampu:1,ly:8.6});org('D',t,{x:.2,z:-6.0,ry:PI-.35,s:1.3,hR:[.2+.2*S1(t*6),1.8,1.0],hL:[-.5,1.5,.95],hx:.05});org('I',t,{x:mix(-3.4,-2.1,ss(83.3,84.4,t)),z:5.2,ry:PI-.35,hx:-.02,hR:[-.05,1.55,.68]});return[mix(1.4,.5,u),mix(5.8,5.5,u),mix(18.6,16.6,u),0,mix(5.5,5.4,u),-3,42]},DO({sh:[0,3,-2,18],g:t=>({tikar:0,mundur:1}),lp:[lw(0,8,-4,W2,38,30),lw(1.4,4,-4.6,0xffa050,16,16),lw(0,8,12,0x9a90ff,20,30)]})],
// 30 "Mak rehat dulu."
[85.7,87.75,'dalam',null,null,t=>{const u=(t-85.7)/2.05;letak('dapur',0,.02,-9.1).set({t,api:1,wap:1.2,lampu:1});org('D',t,{x:-1.55,z:-4.4,ry:.55,s:1.25,hL:[-.55,1.55,.95],hR:[.55,1.75+.12*S1(t*6),.95],mouth:cakap(t,7,.5),brow:.9,look:[.5,.4]});org('I',t,{x:1.9,z:-4.6,ry:-.55,...dada,mouth:.25,brow:1.0,look:[-.4,-.4],hz:.05});return[mix(1.6,.2,u),mix(5.8,5.5,u),mix(9.6,8.6,u),.1,mix(3.9,3.9,u),-5,42]},DO({sh:[0,3,-6,14],g:t=>({tikar:0,mundur:1}),lp:[...DP(1.0),lw(0,7,4,W2,20,30)]})],
// 31 "Lima minit lagi, adik siapkan."
[87.75,90.85,'dalam',null,null,t=>{const u=(t-87.75)/3.1;letak('dapur',0,.02,-9.1).set({t,api:1,wap:1.2,lampu:1});org('D',t,{x:0,z:-3.6,ry:0,s:1.3,hR:[.90,2.25+.06*S1(t*7),.62],pR:[1,-.2,0],rR:[0,.1,1],hL:[-.5,1.25,1.0],mouth:t<90?cakap(t,7,.5):.55,brow:.9,blink:t>90.05?0:kelip(t,1)});const q=dunia(0,-3.6,0,1.3,[-.45,1.16,1.18]);letak('nasi',q[0],q[1],q[2],.62);kc(-2.15,.02,-4.4,.95,.35,{t,buka:1,mul:.05,hy:.35,look:[.4,.4]});return[mix(-1.0,.2,u),mix(5.7,5.4,u),mix(8.6,7.6,u),0,mix(3.8,3.8,u),-4,42]},DO({sh:[0,3,-4,14],g:t=>({tikar:0,mundur:1}),lp:[...DP(1.0),lw(0,7,4,W2,30,30)]})],
// 32 sahur esok, biar kita pula
[90.85,94.9,'dalam',null,null,t=>{const u=(t-90.85)/4.05;letak('jd',0,.06,-2.8,.86);org('I',t,{...duduk,x:0,z:-6.4,...dada,mouth:.35,brow:.8,hz:.07*S1(t*1.4),blink:t>93.4?0:kelip(t,2)});org('D',t,{...duduk,x:2.65,z:-5.4,ry:-.62,s:1.15,hL:[-.35,1.45,1.05],hR:[.35,1.45,1.05],mouth:.45,brow:.8});const q=dunia(2.65,-5.4,-.62,1.15,[0,1.40,1.20]);letak('nasi',q[0],q[1]-.5,q[2],.60);org('Y',t+1,{...duduk,x:-2.8,z:-5.4,ry:.55,...layan(t),mouth:.4,brow:.7});kc(-1.45,.02,-7.8,.95,.15,{t,buka:kelip(t,3),mul:.04,hy:.1});return[mix(1.8,-.2,u),mix(8.0,7.6,u),mix(14.2,13.0,u),0,mix(3.8,3.9,u),-4,43]},DO({lp:DS(1.05)})],
// 33 penutup: satu demi satu rumah bangun
[94.9,TAMAT+.1,'kampung',null,null,t=>{const u=.85*ss(95.0,98.5,t)+.15*ss(95.5,101.8,t);return[mix(1.6,0,u),mix(10,19,u),mix(18,30,u),0,mix(8,18.5,u),-46,mix(46,52,u)]},{sh:[0,4,-30,60],bl:[-.20,1.1,-1],br:.055,nyala:t=>i=>i===1?1.25:mix(.04,1.2,ss(95.6+((i*7)%16)*.17,96.1+((i*7)%16)*.17,t)),lamp:t=>i=>mix(.12,1,ss(95.4,98.5,t)),lpT:t=>{const k=ss(95.6,98.4,t);return[lw(-12,9,-24,W2,40,34),lw(0,12,-20,W2,mix(6,52,k),50),lw(0,14,-150,W2,mix(30,80,k),70),lw(0,16,14,0x8a90ff,24,60)]}}]
];
// titik cahaya lembut
let TITIK=null;const CH=[0,1,2].map(i=>{const q=new T.Sprite(new T.SpriteMaterial({map:D.titikT(),color:[0xffd890,0xfff4d8,0xffc070][i],transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));q.sz=[9,4,18][i];q.op=[.36,.45,.14][i];return q});
const _a=new T.Color(),_b=new T.Color();function mix2(a,b,k){return _a.set(a).lerp(_b.set(b),k).getHex()}
// ---------- 2D ----------
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=270;sm.height=480;const sg=sm.getContext('2d',{willReadFrequently:true});
const KR='#faf1de',EM='#f6cf86',PD=.32,UG='#c9bfe8';
function babak3(t,i,al){const[a,z,n,c0,c1,act,op]=SY[i],s=set(n);SC=s;KW.forEach(k=>{k.g.visible=false;k.g.removeFromParent()});Object.values(PR).forEach(p=>{p.visible=false;p.removeFromParent()});reset();U.t.value=t;
 const u=(t-a)/(z-a),e=op.ez?ss(0,1,u):u*.75+.25*ss(0,1,u),pasang=c=>{cam.fov=c[6];cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4],c[5]);cam.setViewOffset(W,HH,0,c[7]??op.dy??-150,W,HH);cam.updateProjectionMatrix();cam.updateMatrixWorld()};if(c0)pasang(c0.map((q,j)=>mix(q,c1[j],e)));const kc=act(t);if(kc)pasang(kc);
 s.sedia({...op,sh:op.shT?op.shT(t):op.sh,lp:op.lpT?op.lpT(t):op.lp,bl:op.blT?op.blT(t):op.bl});s.fog.density=(s.f0??=s.fog.density)*(op.fk??1);s.gerak(t,{...(op.g?op.g(t):{}),nyala:op.nyala?.(t),lampu:op.lamp?.(t)});
 if(n!=='jalan'&&n!=='siang'){const p=op.pg?op.pg(t):0;s.langit.u.pg.value=p;s.c0??=s.fog.color.clone();s.fog.color.copy(s.c0).lerp(_a.set(0xe0a08c),p);s.sun.color.set(0xa9b4ff).lerp(_a.set(0xffd2a0),p);s.hemi.color.set(0x8d84e6).lerp(_a.set(0xd0b8e0),p)}
 CH.forEach(q=>{q.removeFromParent();if(TITIK){s.add(q);q.position.set(TITIK[0],TITIK[1],TITIK[2]);q.scale.setScalar(q.sz*(1+.04*S1(t*5+q.sz)));q.material.opacity=Math.min(1,q.op*TITIK[3])}});
 r.render(s,cam);g.globalAlpha=al;g.drawImage(r.domElement,0,0);g.globalAlpha=1;for(const[q,x,y,z,c,a]of TAG){const v=new T.Vector3(x,y,z).project(cam);if(a>.01&&v.z<1)jarak(q,(v.x*.5+.5)*W,(.5-v.y*.5)*HH,34,7,c,a*al)}return op}
// teks *emas condong*; setiap baris [masa, teks, saiz]
const lebar=(q,sz)=>q.split('*').reduce((w,p,i)=>{g.font=`${sz}px ${i%2?'Italik':'Serif2'},Amiri`;return w+g.measureText(p).width},0);
function baris(q,y,sz,al,{dy=0,maks=950}={}){if(al<=.004)return;let w=lebar(q,sz);if(w>maks){sz*=maks/w;w=lebar(q,sz)}let x=W/2-w/2;g.save();g.globalAlpha=al;g.textAlign='left';g.textBaseline='alphabetic';q.split('*').forEach((p,i)=>{if(!p)return;g.font=`${sz}px ${i%2?'Italik':'Serif2'},Amiri`;g.fillStyle=i%2?EM:KR;g.shadowColor='rgba(8,4,28,.95)';for(const b of[34,10]){g.shadowBlur=b;g.fillText(p,x,y+dy)}g.shadowBlur=0;g.fillText(p,x,y+dy);x+=g.measureText(p).width});g.restore()}
function jarak(q,x,y,sz,tr,c,al=1,al2='center',bold=600){g.save();g.globalAlpha=al;g.font=`${bold} ${sz}px Sans2`;g.letterSpacing=tr+'px';g.fillStyle=c;g.textAlign=al2;g.shadowColor='rgba(8,4,28,.9)';g.shadowBlur=14;g.fillText(q,x+(al2==='center'?tr/2:0),y);g.restore()}
function arab(q,y,sz,al,c=EM){if(al<=.004)return;g.save();g.globalAlpha=al;g.direction='rtl';g.textAlign='center';g.font=`${sz}px Amiri`;g.fillStyle=c;g.shadowColor='rgba(8,4,28,.95)';for(const b of[30,10]){g.shadowBlur=b;g.fillText(q,W/2,y)}g.restore()}
function hias(y,l,al){if(al<=.004)return;g.save();g.globalAlpha=al*.8;g.strokeStyle=g.fillStyle=EM;g.lineWidth=2.5;g.beginPath();g.moveTo(W/2-l,y);g.lineTo(W/2-22,y);g.moveTo(W/2+22,y);g.lineTo(W/2+l,y);g.stroke();g.beginPath();g.moveTo(W/2,y-10);g.lineTo(W/2+10,y);g.lineTo(W/2,y+10);g.lineTo(W/2-10,y);g.fill();g.restore()}
// kapsyen: [mula, tamat, baris[[masa, teks, saiz?]], tambahan]
const CAP=[
[3.69,8.0,[[3.71, "Tuan-tuan, ada *satu ayat*,", 86], [5.6, "yang *paling bahaya*,", 96], [6.75, "masa sahur."]]],
[8.15,9.9,[[8.2, "*“Lima minit lagi.”*", 104]]],
[10.2,12.05,[[10.25, "Pukul *lima pagi*.", 100]],lb2('5:00 PAGI',10.3)],
[12.2,16.75,[[12.25, "Mak datang *kejut*.", 92], [14.14, "“Adik, bangun."], [16.1, "*Sahur.*”", 92]],lb2('5:00 PAGI',12.2)],
[17.0,19.15,[[17.07, "*“Lima minit lagi, mak.”*", 100]],lb2('5:05 PAGI',17.0)],
[19.42,22.55,[[19.48, "*Ayah* pula datang.", 92], [21.33, "“Nasi dah siap ni.”"]],lb2('5:15 PAGI',19.45)],
[22.85,25.2,[[22.9, "*“Lima minit lagi, ayah.”*", 100]],lb2('5:20 PAGI',22.9)],
[25.45,27.4,[[25.5, "*Jam loceng* berbunyi.", 96]],lb2('5:33 PAGI',25.5)],
[27.55,29.5,[[27.65, "*Kucing* pun, tolong kejut.", 92]],lb2('5:40 PAGI',27.6)],
[29.69,31.7,[[29.74, "*“Lima minit lagi.”*", 104]],lb2('5:45 PAGI',29.7)],
[31.88,36.35,[[31.93, "Akhirnya, dia *bangun sendiri*.", 84], [34.75, "*Segar* betul badannya.", 88]]],
[36.6,38.85,[[36.65, "Dah azan *Subuh*.", 112]],lb2('6:00 PAGI',36.65)],
[38.96,42.4,[[38.98, "*Lima minit* dia tu,", 92], [40.32, "rupanya,"], [41.02, "*satu jam*.", 116]]],
[42.63,44.9,[[42.68, "Dia *puasa juga* hari tu.", 88]]],
[44.92,49.25,[[44.96, "Cuma, tengah hari,"], [46.45, "awan pun nampak macam"], [47.69, "*ayam goreng*.", 108]]],
[49.46,53.3,[[49.51, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS RIWAYAT BUKHARI 1923 DAN MUSLIM 1095',50.0)],
[53.43,57.65,[[53.48, "*Bersahurlah* kamu,", 92], [54.75, "kerana pada sahur itu,"], [56.19, "ada *keberkatan*.", 104]],ruj('HADIS RIWAYAT BUKHARI 1923 DAN MUSLIM 1095',53.5)],
[57.97,60.6,[[58.02, "Tak larat makan banyak,"], [59.37, "*tak apa*.", 104]]],
[60.82,62.85,[[60.87, "Walau *seteguk air*.", 108]],ruj('HADIS RIWAYAT AHMAD 11086',60.9)],
[63.0,67.5,[[63.05, "Tapi, ada *seorang*,", 92], [64.7, "yang *tak pernah* minta", 84], [65.8, "lima minit lagi."]]],
[67.7,68.78,[[67.75, "*Mak.*", 140]]],
[68.92,71.25,[[68.97, "Dia bangun *paling awal*.", 92]],lb2('4:00 PAGI',69.0)],
[71.38,72.92,[[71.43, "Dia *masak*.", 104]]],
[73.03,76.0,[[73.08, "Dia *kejut kita*,", 92], [74.41, "sampai *tiga kali*.", 96]]],
[76.15,80.25,[[76.2, "Nasi yang dah *sejuk* tu pun,", 84], [78.13, "dia *panaskan semula*.", 92]]],
[80.5,83.2,[[80.55, "*Malam esoknya*,", 92], [81.74, "mak bangun.", 88]]],
[83.42,85.65,[[83.47, "Lampu dapur,", 86], [84.47, "*dah menyala*.", 104]]],
[85.84,87.7,[[85.89, "*“Mak rehat dulu.”*", 104]]],
[87.82,90.8,[[87.87, "“Lima minit lagi,", 92], [89.02, "*adik siapkan*.”", 108]]],
[90.98,94.95,[[91.03, "Sahur esok,", 84], [92.23, "*biar kita* pula,", 92], [93.46, "yang *kejutkan mak*.", 96]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=122}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(95.1,95.9,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[99.6,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 15',W/2,994,36,9,EM,a(.8));baris('*Lima Minit Lagi*',1086,104,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 15',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t);baris('Lima minit itu,',470,84,a(95.4));baris('*hadiahkan pada mak.*',592,108,a(96.3));hias(660,120,a(97.1));jarak('JUMPA DI EPISOD 16',W/2,724,32,7,KR,a(97.6));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(97.9));jarak('Suara janaan komputer  ·  Hadis: Bukhari 1923, Muslim 1095, Ahmad 11086',W/2,1846,25,1,KR,a(98.2),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
