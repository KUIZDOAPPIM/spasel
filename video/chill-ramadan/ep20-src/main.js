// Chill Ramadan Episod 20 "Kerusi Ayah": suara janaan komputer + dunia 3D (ruang makan kampung, halaman, bandar). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {titis,hatiK} from './jari.js';import {jemaah} from './tarawih.js';import * as P19 from './tong.js';import * as P20 from './kerusi.js';import * as P17 from './raya.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=158,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(0?0:D[n]||J[n]||P6[n]||P7[n]||P5[n]||P8[n]||P9[n]||P15[n]||P19[n])());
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
Q.LR=O('songkok',0x2aa39a,{...DW,sampin:0x8c2f4a,trim:0xf3cf7a,kulit:0xe0a878}); // Angah berbaju raya
Q.PD=O('songkok',0x4a6fa0,{...DW,pants:0x3a3f5a,topi:0xf4efe6,kopiah:true,janggut:0xd9d2dc,kulit:0xb97f52,celemek:0xf58a2a}); // Pak Din, tukang sapu bazar
Q.AY=O('songkok',0x3f7fa8,{...DW,pants:0x33405f,trim:0xffe0a8,janggut:0xc4bcc6,kulit:0xd69a6c});Q.AY.hg.add(P20.cermin(true)); // ayah
Q.LK=O('jambul',0x5d7a3a,{lengan:0x5d7a3a,trim:0xffd45e,kolar:0xffd45e,pants:0x2f2b45,kulit:0xe0a878}); // Angah masa kecil
const KW=Object.values(Q),TG={LR:1.3,H:1.3,G:1.28,NN:1.22,U:1.28,AY:1.3,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const KC=(f)=>{const k=new K();f(k);return k.jadi()};
const PR={ka:P20.kerusi(),ka2:P20.kerusi(),mj:P20.mejaB(),jd:P20.jamD(),dk:P20.dulangK(),cm1:P20.cermin(),pp:P20.paip(),rf:P20.rafia(),bk:P20.buku2(),tel:P8.telefon(),kuc:P15.kucing(),bg1:P19.begP(0x3f7ac8),mejaK:MJ(3.0,.9,1.8,0xc98a4e),
 jem:jemaah(),kitab:B.rehal(null,1),lt1:P7.lentera(),nur:P9.nur(),mejaR:MJ(3.6,.95,1.8,0xc98a4e),
 tkr:KC(k=>{k.b(6.4,.06,3.6,0xa8405f,0,0,0,{r:.95});k.b(6.0,.07,3.2,0xf0dcc0,0,.005,0,{r:.95});for(let i=0;i<9;i++)k.b(.22,.08,3.2,i%2?0x3f9a8a:0xe9b04e,-2.6+i*.65,.005,0,{r:.95})}),
 krm:KC(k=>k.a(new T.CapsuleGeometry(.11,.18,6,12),0x5a2a18,0,0,0,{rz:.6,r:.25})),
 krk:BK('Kriuuuk…',{warna:0xffe6b0}),kra:BK('KRAKK!',{...KA}),kr1:BK('Krohhh…',{warna:0xe6dcff}),kr2:BK('KROHHH…',{warna:0xffd8d0}),kr3:BK('KROHHH!',{warna:0xffe6b0})};
for(let i=1;i<=4;i++){PR['k'+i]=P20.kerusi(false);PR['ak'+i]=P19.airK()}for(let i=1;i<=5;i++){PR['pg'+i]=P19.pingganN();PR['nur'+i]=P9.nur();PR['pn'+(i-1)]=P17.pinggan([0x3f86c8,0xe0707a,0x4fa070,0xe9a04e,0x3f86c8][i-1])}for(let i=0;i<7;i++)PR['le'+i]=P7.lentera();for(let i=1;i<=2;i++)PR['ts'+i]=titis();
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>151.1?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
const tenang=(t,s)=>{const q=S1(t*1.6+s*1.3);return{sq:.010*q,lean:.018*q,hz:.03*S1(t*1.1+s),hy:.06*S1(t*.8+s*2),blink:kelip(t,s),mouth:0}};
let SC=null;const org=(n,t,p={})=>{const k=Q[n];SC.add(k.g);k.g.visible=k.eyes.visible=k.mouth.visible=true;const s=(TG[n]||1)*(p.s||1);k.pose({...tenang(t,KW.indexOf(k)),...p,s})};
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
// ---- pembantu Episod 20 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(typeof q==='function'?q(t):q,W/2,1836,40,5,EM,k)};
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)];
const DO=(o={})=>({sh:[0,2,-5,14],bl:[.33,.42,-1],br:.07,lp:DS(),...o});
// ruang makan selepas ayah tiada: lebih sejuk dan malap; DR = kembali hangat
const DK=(o={})=>({sh:[0,2,-5,14],bl:[.33,.42,-1],br:.055,lp:[lw(1,9.5,4,0xbcb4ff,30,44),lw(-4.5,5.5,-1,0xffc890,13,20),lw(5,7,-6,0x8f8aff,16,26)],...o});
const HM=(rumah=1,o={})=>({sh:[0,3,2,20],bl:[-.20,.52,-1],br:.055,g:t=>({rumah,buka:0,pelita:z=>1}),lp:[lw(0,7,11,W2,40,30),lw(0,8.5,-8.5,W1,34*rumah,34),lw(-7,8,8,0x9a90ff,24,40)],...o});
const makan=(t,m)=>ss(m,m+.28,t)*(1-ss(m+.62,m+.9,t));
// meja bulat di (0,-5); tempat duduk ikut sudut a (PI = belakang meja, menghadap kamera)
const ZM=-5,AA=PI,AI=PI+1.12,AL=PI-1.12,AD=PI+2.12,AC=PI-2.12,tpt=(a,r=3.3)=>[r*S1(a),ZM+r*Math.cos(a),a+PI];
const YK={I:.60,D:.80,C:.80,LK:.80,G:.52},kd=(n,t,x,z,ry,p={})=>org(n,t,{x,z,ry,l:[-1.38,-1.38],...p,y:(YK[n]??.50)+(p.dy||0)});
const atas={hL:[-.42,1.30,1.02],hR:[.42,1.30,1.02],pL:[-1,-.3,0],pR:[1,-.3,0]},riba={hL:[-.36,1.02,.74],hR:[.36,1.02,.74]};
const krs=(ay=1,o={})=>{const[x,z,ry]=tpt(AA);letak('ka',x,0,z,1,ry).set({tali:1,...o});letak('mj',0,0,ZM);[AI,AL,AD,AC].forEach((a,i)=>{const[u,v,r]=tpt(a);letak('k'+(i+1),u,0,v,1,r)})};
const jm=(x,y,z,s,o)=>letak('jd',x,y,z,s).set(o),jmD=(t,jam,o={})=>jm(-2.7,6.25,-10.35,.80,{t,jam,...o});
const hid=(t,n=5,nasi=1)=>{[AA,AI,AL,AD,AC].forEach((a,i)=>{if(i===0&&n<5)return;const[x,z]=tpt(a,1.72);letak('pg'+(i+1),x,2.07,z,.46).set(nasi)});letak('dk',0,2.07,ZM,.50).set(0);[[-1.0,-.75],[1.0,-.75],[-1.05,.7],[1.05,.7]].forEach(([x,z],i)=>letak('ak'+(i+1),x,2.06,ZM+z,.38))};
const keluarga=(t,o={})=>{const f=(n,a,p)=>{const[x,z,ry]=tpt(a);kd(n,t,x,z,ry,{...atas,...(o.semua||{}),...p,...(o[n]||{})})};f('I',AI,{});f('L',AL,{});f('D',AD,{});f('C',AC,{});if(o.AY)f('AY',AA,o.AY)};
const cam3=(t,a,z,A,Z)=>{const u=clamp((t-a)/(z-a));return A.map((v,i)=>mix(v,Z[i],u))};
const lam=(t,m,d=.3)=>ss(m,m+d,t);
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk: kerusi ayah sendirian
[0,3.5,'dalam',null,null,t=>{letak('ka',0,0,-6.2,1.05,-.22).set({tali:1});letak('lt1',2.35,0,-6.0,.62).set(1);return cam3(t,0,3.5,[-1.2,6.2,8.5,0,5.7,-6.2,45],[.3,5.7,6.6,0,5.4,-6.2,45])},DO({lp:[lw(0,8,-1,W2,40,26),lw(2.3,3,-4.5,W1,18,16),lw(-6,6,2,W1,10,26)]})],
// 1 kampung Angah
[3.5,5.0,'halaman',null,null,t=>cam3(t,3.5,5,[2.4,7.4,25,0,6.6,-4,45],[.6,6.6,21.5,0,6.0,-4,45]),HM(1)],
// 2 satu kerusi; kalau duduk, dia bunyi
[5.0,8.95,'dalam',null,null,t=>{const u=(t-5)/3.95,k=lam(t,7.55,.42),h=t>7.95?Math.exp(-(t-7.95)*5)*S1((t-7.95)*20):0;letak('ka',0,0,-6.2,1,mix(-.45,-.12,u)).set({sq:.10*h});if(t>7.45)kd('AY',t,0,-6.15,-.12,{...riba,dy:1.7*(1-k)*(1-k),mouth:t>8?.35:.1,brow:t>7.95?1.2:.5,sq:.12*h,blink:t>7.95&&t<8.2?0:1,look:[0,-.1]});bl('krk',t,7.98,-.85,5.45,-4.6,.46,0,{g:1});return[mix(1.8,.2,u),mix(5.0,5.2,u),mix(5.4,5.2,u),0,mix(3.3,3.9,u),-6.2,44]},DO()],
// 3 itu, kerusi ayah
[8.95,11.1,'dalam',null,null,t=>{const u=(t-8.95)/2.15,p=Math.abs(S1((t-9.9)*8))*lam(t,9.9)*(1-lam(t,10.7));letak('ka',0,0,-6.2,1,-.12).set({});kd('AY',t,0,-6.15,-.12,{hL:[-.72,1.42+.14*p,.45],hR:[.72,1.42+.14*p,.45],mouth:.45,brow:.8,hz:.06*S1(t*3),blink:kelip(t,2)});return[mix(-1.4,.2,u),mix(4.8,4.9,u),mix(3.4,2.2,u),0,mix(4.25,4.3,u),-6.2,42]},DO()],
// 4 ayah paling awal duduk
[11.1,13.9,'dalam',null,null,t=>{krs(1,{tali:0});const[x,z,ry]=tpt(AA);kd('AY',t,x,z,ry,{...atas,mouth:.2,brow:.7,look:[.7*S1(t*1.6),.1],hy:.25*S1(t*1.6)});jmD(t,6);letak('dk',0,2.07,ZM,.5).set(0);return cam3(t,11.1,13.9,[2.2,7.4,12.5,0,4.0,-6,44],[.2,6.9,10.4,0,4.05,-6,44])},DO()],
// 5 azan pukul tujuh setengah
[13.9,15.95,'dalam',null,null,t=>{const u=(t-13.9)/2.05;jm(-2.6,5.2,-10.2,1.35,{t,jam:7.5,mul:.35,brow:1,buka:kelip(t,1),look:[0,-.1],goyang:.02*lam(t,14.6)});return[mix(-1.8,-2.5,u),mix(5.3,5.2,u),mix(1.2,-.4,u),-2.6,5.65,-10.2,43]},DO({lp:[lw(0,8,-3,W2,36,22),lw(-5,6,2,W1,10,26)]})],
// 6 ayah duduk pukul enam
[15.95,18.1,'dalam',null,null,t=>{krs(1,{tali:0});const[x,z,ry]=tpt(AA),j=q=>.10*Math.abs(S1(t*9+q));kd('AY',t,x,z,ry,{hL:[-.42,1.30+j(0),1.02],hR:[.42,1.30+j(1.5),1.02],pL:[-1,-.3,0],pR:[1,-.3,0],mouth:.05,brow:.4,look:[-.6,.5],hz:.05*S1(t*2)});letak('dk',0,2.07,ZM,.5).set(0);return cam3(t,15.95,18.1,[-1.0,5.7,4.8,0,4.05,-8.3,43],[0,5.4,3.4,0,4.05,-8.3,43])},DO()],
// 7 tiap-tiap minit, dia tengok jam
[18.1,20.4,'dalam',null,null,t=>{const u=(t-18.1)/2.3,q=(t-18.3)%.95,k=ss(0,.16,q)*(1-ss(.55,.72,q));krs(1,{tali:0});const[x,z,ry]=tpt(AA);kd('AY',t,x,z,ry,{...atas,mouth:.04,marah:.2*k,brow:.3+.9*k,look:[-.95*k,.75*k-.2*(1-k)],hy:-.75*k,hx:-.16*k});jmD(t,6+t%60/60*.2,{buka:1,look:[.6,-.7],marah:-.3,mul:.02});return[mix(.8,.4,u),mix(5.4,5.3,u),mix(6.6,5.6,u),mix(-.9,-.9,u),4.45,-8.6,43]},DO()],
// 8 "lambat betul azan hari ni"
[20.4,22.75,'dalam',null,null,t=>{const u=(t-20.4)/2.35;krs(1,{tali:0});const[x,z,ry]=tpt(AA);kd('AY',t,x,z,ry,{hL:[-.42,1.30,1.02],hR:[.62,mix(1.3,1.95,lam(t,20.9)),.85],pR:[1,-.6,0],mouth:t>20.62&&t<22.5?cakap(t,6,.45):.04,marah:.25,brow:.5,look:[-.7,.5],hy:-.35,hz:.05*S1(t*3)});return[mix(-1.2,-.3,u),mix(4.8,4.7,u),mix(.6,-.5,u),0,mix(4.25,4.25,u),-8.3,42]},DO()],
// 9 jam pun naik segan
[22.75,24.95,'dalam',null,null,t=>{const u=(t-22.75)/2.2;jm(-2.6,5.2,-10.2,1.35,{t,jam:6.05,mul:t>23.9?.12:.03,mm:-.6,marah:-.6,buka:1,look:[t<23.4?0:.9*S1((t-23.4)*3.2),.35],goyang:.03,peluh:1});return[mix(-3.3,-2.6,u),5.2,mix(.2,-1.0,u),-2.6,5.6,-10.2,42]},DO({lp:[lw(0,8,-3,W2,36,22),lw(-5,6,2,W1,10,26)]})],
// 10 kuih dia susun, dia kira, dia susun balik
[24.95,30.6,'dalam',null,null,t=>{const u=(t-24.95)/5.65,n=t<27.35?(t-25.4)*1.6:t<28.3?3.0:3+(t-28.3)*1.75,kr=t>27.35&&t<28.4;krs(1,{tali:0});const w=clamp((t-27.45)/.85)*6,ix=Math.floor(Math.min(5.9,w));kd('AY',t,0,-8.1,0,{hL:[-.40,1.42+.10*S1(t*7),1.12],hR:kr?[-.18+.18*(ix%3),1.62,1.16]:[.40,1.42+.10*S1(t*7+2),1.12],pL:[-1,-.2,0],pR:[1,-.2,0],bow:.16,mouth:kr?.22:.04,brow:.5,look:[kr?-.4+.4*(ix%3):.3*S1(t*4),-.9],hx:.20,hz:.05*S1(t*2.4)});letak('dk',0,2.07,-5.75,.86).set(Math.max(0,n));return[mix(1.0,-.2,u),mix(7.5,7.1,u),mix(3.4,2.0,u),0,mix(3.35,3.3,u),-6.9,43]},DO()],
// 11 lepas berbuka
[30.6,32.85,'dalam',null,null,t=>{krs(1,{tali:0});hid(t,5,.12);keluarga(t,{semua:{mouth:.35,brow:.6},L:{hy:.2},AY:{hL:[-.34,1.15,.74],hR:[.34,1.15+.08*Math.abs(S1(t*7)),.74],mouth:.4,brow:.7,hx:-.10,blink:.6}});jmD(t,8.1,{mul:.35,buka:kelip(t,1)});return cam3(t,30.6,32.85,[1.6,8.6,13.0,0,3.9,-6,44],[.2,8.0,11.4,0,3.9,-6,44])},DO()],
// 12 "ayah pejam mata, kejap je"
[32.85,35.3,'dalam',null,null,t=>{const u=(t-32.85)/2.45,k=lam(t,34.6,.5);krs(1,{tali:0});const[x,z,ry]=tpt(AA);kd('AY',t,x,z,ry,{hL:[-.34,1.15,.72],hR:[mix(.55,.34,k),mix(1.95,1.15,k),mix(.8,.72,k)],mouth:t>32.95&&t<35.02?cakap(t,5,.4):.05,brow:.5,blink:mix(.75,0,k),hx:-.12*k,hz:.14*k,look:[0,-.1]});return[mix(1.0,.3,u),mix(4.8,4.7,u),mix(.4,-.6,u),0,mix(4.25,4.25,u),-8.3,42]},DO()],
// 13 berdengkur: satu rumah dengar
[35.3,37.35,'dalam',null,null,t=>{const d=S1((t-35.3)*3.1),kb=.5+.5*d;krs(1,{tali:0});hid(t,5,.12);keluarga(t,{semua:{hL:[-.92,2.62,.12],hR:[.92,2.62,.12],pL:[-1,.2,0],pR:[1,.2,0],mouth:.12,marah:-.5,brow:1.3},I:{marah:.4,brow:.2,mouth:0},AY:{...riba,blink:0,mouth:.15+.6*kb,hx:-.26,hz:.12,sq:-.06*kb,brow:.2}});bl('kr1',t,35.45,-1.1,6.0,-8.2,.44,0,{g:1});bl('kr2',t,36.3,1.35,6.7,-8.4,.56,0,{g:1});const s=.05*S1(t*47)*kb;return[mix(-1.2,-.2,(t-35.3)/2)+s,8.0+s,11.6,s,4.0,-6,44]},DO()],
[37.35,38.95,'halaman',null,null,t=>{const u=(t-37.35)/1.6,kb=Math.abs(S1((t-37.35)*4.2)),s=.16*S1(t*51)*kb;letak('kuc',-1.15,.35*Math.abs(S1(t*12)),7.5,1.0,.35).set({t,mata:1,mul:.6,hy:.4*S1(t*9),hx:-.1});bl('kr3',t,37.5,.7,8.6,2.0,.95,0,{g:1.4});return[mix(1.4,.4,u)+s,6.6+s*.7,mix(22.5,20.5,u),s,6.0+s*.5,-4,45]},HM(1)],
// 14 kaki kerusi patah
[38.95,41.45,'dalam',null,null,t=>{const u=(t-38.95)/2.5,m=40.92,k=back(lam(t,m,.30));letak('ka',0,0,-6.2,1,-.2).set({patah:k});kd('AY',t,0+.25*k,-6.15,-.2,{hL:[mix(-.36,-1.0,k),mix(1.02,2.1,k),mix(.74,.3,k)],hR:[mix(.36,1.0,k),mix(1.02,2.1,k),mix(.74,.3,k)],lean:-.34*k,hz:-.12*k,dy:-.10*k,mouth:k>.4?.85:.2,marah:-.5*k,brow:.5+1.0*k,look:[.5*k,-.3*k]});bl('kra',t,m+.04,-.55,1.35,-3.6,.40,0,{g:1});return[mix(1.6,.6,u),mix(4.7,4.5,u),mix(5.2,4.4,u),.1,3.55,-6.2,43]},DO()],
// 15 ibu suruh buang
[41.45,42.9,'dalam',null,null,t=>{const u=(t-41.45)/1.45;letak('ka',1.45,0,-6.0,.95,-.35).set({patah:1});org('I',t,{x:-1.45,z:-5.6,ry:.42,hR:[.95,1.75+.10*S1(t*11),.75],pR:[1,-.4,0],hL:[-.52,1.05,.35],pL:[-1,-.3,-.2],mouth:t>41.6&&t<42.6?cakap(t,8,.5):.08,marah:.35,brow:.3,look:[.7,-.1]});return[mix(-.8,0,u),mix(4.9,4.8,u),mix(5.0,4.2,u),0,3.7,-6,43]},DO()],
// 16 ayah ikat dengan tali rafia
[42.9,45.2,'dalam',null,null,t=>{const u=(t-42.9)/2.3,w=t*9;letak('ka',1.10,0,-5.6,1.05,-.50).set({tali:t>44.3});org('AY',t,{...duduk,x:-1.35,z:-5.0,ry:.95,hL:[-.10+.12*Math.cos(w),1.25+.14*S1(w),1.12],hR:[.30-.12*Math.cos(w),1.25-.14*S1(w),1.12],mouth:.05,marah:.25,brow:.2,look:[.3,-.6],hx:.20});letak('rf',-.1,.05,-3.0,1.0,.5);return[mix(-.9,.1,u),mix(4.4,4.0,u),mix(4.6,3.4,u),.1,2.1,-5,44]},DO()],
// 17 "elok lagi ni"
[45.2,47.15,'dalam',null,null,t=>{const u=(t-45.2)/1.95,p=Math.abs(S1((t-45.4)*8))*(t<46.4);letak('ka',1.15,0,-5.8,1,-.35).set({tali:1,sq:.03*p});org('AY',t,{x:-1.05,z:-5.7,ry:.25,hR:[1.05,mix(2.05,1.95,p),.35],pR:[1,-.2,-.2],hL:[-.60,1.05,.30],pL:[-1,-.2,-.2],mouth:t>45.35&&t<46.3?cakap(t,6,.45):.42,brow:.9,look:[0,0],hz:.06});return[mix(1.2,.1,u),mix(4.6,4.5,u),mix(4.8,3.8,u),0,3.5,-5.8,43]},DO()],
// 18 tahun ni, Ramadan datang lagi
[47.15,50.0,'halaman',null,null,t=>cam3(t,47.15,50,[-2.6,7.8,27,0,8.2,-4,45],[-.6,7.2,24,0,8.0,-4,45]),HM(.75,{br:.048})],
// 19 kerusi tu ada; ayah dah tak ada
[50.0,54.35,'dalam',null,null,t=>{const u=(t-50)/4.35;letak('ka',0,0,-6.2,1,mix(-.12,0,u)).set({tali:1});letak('cm1',0,1.60,-5.95,.95,.25);return[mix(-.8,0,u),mix(5.0,4.4,u),mix(4.4,1.8,u),0,mix(3.2,2.9,u),-6.2,43]},DK()],
// 20 ibu letak lima pinggan
[54.35,58.0,'dalam',null,null,t=>{const T0=[55.0,55.55,56.1,56.65,57.2],XZ=[AI,AL,AD,AC,AA].map(a=>tpt(a,1.72));krs(1);const i=T0.filter(m=>t>m-.25).length,a=XZ[Math.min(4,Math.max(0,i-1))],b=XZ[Math.min(4,Math.max(0,i-2))],k=i?ss(T0[i-1]-.28,T0[i-1]+.04,t):0,hx=mix(b[0],a[0],k)*.42;org('I',t,{x:-3.35,z:-7.3,ry:.62,hR:[clamp(.35+hx*.5,-.1,.9),1.65,1.05],hL:[-.35,1.45,.95],hx:.16,mouth:.12,brow:.5,look:[.4,-.6]});XZ.forEach(([x,z],j)=>{const v=(t-T0[j]+.20)/.32;if(v>0)letak('pn'+j,x,2.07+1.3*Math.max(0,1-v)**2,z,.62*clamp(v*2)).set(0)});return cam3(t,54.35,58,[.8,9.4,11.4,-.8,3.5,-6,45],[-.3,9.0,10.2,-.8,3.45,-6,45])},DK()],
// 21 ibu diam; dia simpan balik satu
[58.0,62.6,'dalam',null,null,t=>{const u=(t-58)/4.6,k=lam(t,60.4,.9);krs(1);[AI,AL,AD,AC].forEach((a,j)=>{const[x,z]=tpt(a,1.72);letak('pn'+j,x,2.07,z,.62).set(0)});const X=-2.05,Z=-8.0,ry=.55;org('I',t,{x:X,z:Z,ry,hL:[mix(-.36,-.30,k),mix(1.55,1.45,k),mix(1.12,.88,k)],hR:[mix(.80,.30,k),mix(1.58,1.45,k),mix(1.05,.88,k)],pL:[-1,-.4,0],pR:[1,-.4,0],mouth:0,marah:-.7*lam(t,58.6,.6),brow:.8,look:[mix(.4,0,k),-.8],hx:mix(.14,.26,k),blink:t>61.7?0:kelip(t,1),lean:.03*S1(t*2)*k});const p=tpt(AA,1.72),q=dunia(X,Z,ry,1.24,[0,1.36,1.0]);letak('pn4',mix(p[0],q[0],k),mix(2.07,q[1],k)+.5*S1(PI*k),mix(p[1],q[2],k),.62,ry*k,mix(0,1.15,k)).set(0);if(t>61.2){const v=clamp((t-61.4)/1.0),e=dunia(X,Z,ry,1.24,[.36,2.35,.98]);letak('ts1',e[0],e[1]-.9*v,e[2]+.1,.55*S1(PI*Math.min(1,v+.05))+.005)}return[mix(1.2,-.4,u),mix(6.2,5.5,u),mix(2.6,.6,u),mix(-.8,-1.3,u),mix(3.7,3.75,u),-7,43]},DK()],
// 22 tak ada siapa berani duduk situ
[62.6,65.2,'dalam',null,null,t=>{krs(1);hid(t,4,1);const k=lam(t,63.4,.4);keluarga(t,{semua:{...riba,mouth:0,marah:-.4,brow:.7},I:{look:[0,-.7],hx:.18},L:{hy:-.55*k,look:[-.7*k,-.2]},D:{hy:.5*k},C:{hy:-.5*k}});jmD(t,7.0,{marah:-.6,mul:0,look:[.4,-.7]});return cam3(t,62.6,65.2,[-1.8,8.4,12.6,0,3.9,-6,44],[-.2,7.8,11.0,0,3.9,-6,44])},DK()],
// 23 kucing pun lalu tepi
[65.2,67.35,'dalam',null,null,t=>{const u=(t-65.2)/2.15,a=lam(t,65.2,.7),b=lam(t,66.25,1.0),x=mix(-4.6,-1.9,a)+4.9*b*.0,X=mix(x,2.6,b),Z=mix(-3.6,-3.0,S1(PI*.5*b));letak('ka',0,0,-6.2,1,-.1).set({tali:1});letak('kuc',X,.16*Math.abs(S1(t*13))*(b>0&&b<1||a<1?1:0),Z,.86,b>0?mix(.7,1.25,lam(t,66.25,.2)):.75).set({t,mata:1,mul:0,hy:b>.15?-.7:.4,hx:-.05});return[mix(.9,.2,u),mix(4.4,4.2,u),mix(6.6,6.0,u),0,2.75,-5.4,43]},DK()],
// 24 pukul enam petang, rumah tu sunyi
[67.35,70.4,'dalam',null,null,t=>{krs(1);jmD(t,6,{marah:-.7,mul:0,look:[.7,-.8],buka:.8});return cam3(t,67.35,70.4,[1.4,7.6,13.0,0,4.05,-6,44],[.1,7.0,10.6,0,4.05,-6,44])},DK()],
// 25 tak ada orang marah kat jam
[70.4,73.15,'dalam',null,null,t=>{const u=(t-70.4)/2.75;jm(-2.6,5.2,-10.2,1.35,{t,jam:6.02,mul:0,marah:-.9,buka:t>72.6?.3:1,look:[.35*S1((t-70.4)*1.8),-.9]});return[mix(-2.1,-2.6,u),5.1,mix(.2,-.9,u),-2.6,5.6,-10.2,42]},DK({lp:[lw(1,8,-3,0xbcb4ff,30,22),lw(-5,6,-4,0xffc890,10,20)]})],
// 26 Angah teringat
[73.15,75.7,'dalam',null,null,t=>{const u=(t-73.15)/2.55;letak('ka',-1.0,0,-6.4,1,.18).set({tali:1});org('L',t,{x:1.35,z:-6.7,ry:-.25,hR:[.62,.86,.2],hL:[-1.08,1.98,.30],pL:[-1,-.2,-.2],mouth:0,marah:-.55,brow:.8,look:[-.6,-.7],hx:.16,hy:-.25});return[mix(1.4,.5,u),mix(4.9,4.7,u),mix(4.4,3.4,u),.35,3.65,-6.5,43]},DK()],
// 27 Ramadan lepas: ayah telefon
[75.7,79.9,'dalam',null,null,t=>{const u=(t-75.7)/4.2,x=0,z=-6.15,ry=-.06;letak('ka',0,0,-6.2,1,ry).set({tali:1});kd('AY',t,x,z,ry,{hR:[.30,1.52,1.02],pR:[1,-.6,0],hL:[-.72,1.42,.45],mouth:t>77.2&&t<79.65?cakap(t,5.5,.42):.25,marah:0,brow:.9,look:[.15,-.35],hz:.05});const h=dunia(x,z,ry,1.3,[.34,1.60,1.12]);letak('tel',h[0],h[1]+.62,h[2],.40,PI-.55,.25).set(.8);return[mix(-1.4,-.5,u),mix(4.8,4.7,u),mix(2.8,1.4,u),0,mix(4.1,4.15,u),-6.2,42]},DO()],
// 28 "esok kot, ayah. Angah sibuk"
[79.9,82.95,'bandar',null,null,t=>{const u=(t-79.9)/3.05,z=mix(-1.5,2.2,u);org('L',t,{x:0,z,ry:.05,...jalan(t,6.2),hR:[.92,2.42,.42],pR:[1,-.8,-.1],mouth:t>80.1&&t<82.4?cakap(t,8,.45):.05,marah:.1,brow:.4,look:[-.6,.1],hz:.08});const h=dunia(0,z,.05,1.3,[1.0,2.50,.42]),y=.09*Math.abs(S1(t*6.2));letak('tel',h[0],h[1]+y+.05,h[2],.36,-1.2,0,.12).set(.6);return[mix(1.6,.5,u),5.0,z+mix(12.5,11.2,u),0,4.0,z-1,43]},{sh:[0,3,0,16],bl:[-.3,.62,-1],br:.055,lp:BL(1)}],
// 29 dia ingat, esok tu banyak
[82.95,86.0,'dalam',null,null,t=>{const u=(t-82.95)/3.05;letak('ka',1.05,0,-6.6,1,-.25).set({tali:1});org('L',t,{...duduk,x:-1.1,z:-5.6,ry:.28,hL:[-.36,1.0,.8],hR:[.95,1.55,.05],pR:[1,-.2,0],mouth:0,marah:-.8,brow:.8,look:[.2,-.9],hx:.30,blink:t>84.9?0:.8});if(t>84.3){const v=clamp((t-84.5)/1.1),e=dunia(-1.1,-5.6,.28,1.3,[.34,2.30,.96]);letak('ts1',e[0],e[1]-.65-.9*v,e[2],.55*S1(PI*Math.min(1,v+.05))+.005)}return[mix(-1.2,-.3,u),mix(4.6,4.4,u),mix(5.0,3.6,u),-.2,2.95,-6,43]},DK()],
// 30 Allah ajar kita satu doa
[86.0,88.95,'dalam',null,null,t=>{const u=(t-86)/2.95;letak('mejaR',0,.02,-3.8,.95);letak('kitab',0,.90,-3.7,1.0,0,.12);letak('nur',.75,3.2,-3.5,.18).set(t,.8*lam(t,86.4,.6),.4);letak('lt1',-2.7,.03,-4.4,.62).set(1);return[mix(-1.0,-.1,u),mix(6.9,6.5,u),mix(3.6,2.3,u),0,mix(3.35,3.3,u),-3.8,42]},DO({sh:[0,2,-3,14],lp:[lw(-1.0,5.6,-1.2,0xffc880,32,16),lw(2,9,4,W2,20,34)]})],
// 31 kasihanilah mereka berdua, macam mana mereka jaga aku masa kecil
[88.95,95.4,'halaman',null,null,t=>{const u=(t-88.95)/6.45,z=mix(1.2,5.2,u),f=4.6,a=Math.abs(S1(t*f)),hp=.55*Math.max(0,S1((t-89)*2.3))**3;org('AY',t,{x:-1.62,z,ry:.10,...jalan(t,f),y:.05*a,hR:[.82,1.28+hp*.5,.40],pR:[1,-.4,0],mouth:.35,brow:.8,look:[.6,-.3],hy:.25,blink:kelip(t,1)});org('I',t,{x:1.62,z,ry:-.10,...jalan(t,f),y:.05*a,hL:[-.86,1.32+hp*.5,.40],pL:[-1,-.4,0],mouth:.35,brow:.8,look:[-.6,-.3],hy:-.25,blink:kelip(t,2)});org('LK',t,{x:0,z:z+.05,...jalan(t,f*1.5),y:hp+.05*a,hL:[-.56,1.66,.42],hR:[.56,1.66,.42],pL:[-1,-.2,0],pR:[1,-.2,0],mouth:.55,brow:1,look:[.6*S1(t*1.5),.4],blink:kelip(t,3)});return[mix(1.6,.1,u),mix(5.6,5.3,u),z+mix(15.5,13.6,u),0,mix(4.1,4.1,u),z,43]},HM(1)],
// 32 Nabi pesan
[95.4,99.1,'gurun',[3.5,10,-20,0,21,-100,45],[-1.5,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 33 terputus amalan dia, kecuali tiga
[99.1,103.7,'dalam',null,null,t=>{const u=(t-99.1)/4.6,f=lam(t,102.55,.5);for(let i=0;i<7;i++){const c=i%2===1,d=1-ss(100.75+i*.09,101.45+i*.09,t);letak('le'+i,(i-3)*.86,0,c?-4.0:-5.6,(c?.72+.06*f:.56*d+.001)).set(c?.75+.25*f:d)}for(let i=0;i<3;i++)nurI(i+1,t,(i-1)*1.72,2.75,-4.2,.6*f,.12,.4);return[mix(1.2,0,u),mix(5.6,5.0,u),mix(7.4,5.2,u),0,mix(2.9,2.7,u),-5,43]},{sh:[0,2,-5,14],bl:[.33,.42,-1],br:.05,lp:[lw(0,9.5,3,0x9a90ff,13,40),lw(0,3.2,-2.2,W1,16,16)]}],
// 34 sedekah yang mengalir
[103.7,105.45,'halaman',null,null,t=>{const u=(t-103.7)/1.75;letak('pp',0,0,4.0,1.0).set(t,1);org('D',t,{x:-1.95,z:4.5,ry:.95,hL:[-.22,1.35,1.02],hR:[.22,1.35,1.02],pL:[-1,-.5,0],pR:[1,-.5,0],mouth:.5,brow:.8,look:[.3,-.4],s:1.15});org('C',t,{x:1.95,z:4.5,ry:-.95,hL:[-.3,1.95,.75],hR:[.3,1.95,.75],mouth:.55,brow:.9,s:1.15,...lompat(t,.10)});return[mix(1.0,.1,u),mix(5.2,5.0,u),mix(16.6,15.4,u),0,3.5,4,43]},HM(1)],
// 35 ilmu yang bermanfaat
[105.45,107.3,'dalam',null,null,t=>{const u=(t-105.45)/1.85;org('AY',t,{...duduk,x:-1.35,z:-5.2,ry:.45,hR:[.55,1.12+.06*S1(t*5),1.12],hL:[-.4,1.0,.8],mouth:cakap(t,5,.35),brow:.7,look:[.4,-.6],hx:.12});org('LK',t,{...duduk,x:1.4,z:-5.0,ry:-.45,s:1.12,...riba,mouth:.45,brow:1.1,look:[-.4,-.5],hx:.10});letak('mejaK',0,0,-3.2);letak('bk',0,.92,-3.2,.84,0,.22);nurI(1,t,0,1.9,-3.4,.5*lam(t,105.8),.24,.3);return[mix(-.9,0,u),mix(5.4,5.2,u),mix(5.4,4.6,u),0,2.95,-4.6,43]},DO()],
// 36 anak yang baik, yang doakan dia
[107.3,110.4,'dalam',null,null,t=>{const u=(t-107.3)/3.1;org('L',t,{...duduk,x:0,z:-5.6,...doa,blink:0,mouth:.05+.09*Math.abs(S1(t*4)),brow:.5,hx:-.06});[['D',-1.95,.18],['C',1.95,-.18]].forEach(([n,x,ry],i)=>org(n,t,{...duduk,x,z:-4.7,ry,s:1.08,...doa,blink:0,mouth:.05+.09*Math.abs(S1(t*4+i+1)),brow:.5}));letak('tkr',0,.02,-4.9,1.15);for(let i=1;i<=3;i++){const v=((t-107.4)*.42+i*.33)%1;nurI(i,t,[-1.15,2.5,1.2][i-1],2.6+2.6*v,-6.4,.8*S1(PI*v),.16,.4)}return[mix(1.2,0,u),mix(5.4,5.1,u),mix(8.6,7.4,u),0,3.1,-5,43]},DO()],
// 37 kerusi tu dah kosong
[110.4,112.65,'dalam',null,null,t=>{const u=(t-110.4)/2.25;krs(1);letak('cm1',0,2.06,ZM-1.5,.62,.2);return[mix(-1.0,-.2,u),mix(5.6,5.3,u),mix(3.4,2.2,u),0,3.55,-7.6,43]},DK()],
// 38 tapi doa, masih boleh sampai
[112.65,115.75,'halaman',null,null,t=>{const u=(t-112.65)/3.1;for(let i=1;i<=5;i++){const v=clamp((t-112.7-i*.22)/2.6);if(v>0)nurI(i,t,(i-3)*1.3*(1-.4*v)+.6*S1(v*5+i),mix(5.2,18.5,v*v*(2-v)+.0),-1.5-3*v,ss(0,.12,v)*(1-ss(.85,1,v)),.42,.6)}return[mix(-1.4,0,u),mix(6.4,6.6,u),mix(25,26,u),0,mix(6.4,10.4,u),-4,mix(45,47,u)]},HM(1)],
// 39 esoknya, Angah tarik kerusi tu
[115.75,119.25,'dalam',null,null,t=>{const u=(t-115.75)/3.5,k=ss(118.1,118.9,t),x=-.2,z=mix(-6.9,-5.9,k);jm(-2.0,5.75,-10.35,.72,{t,jam:6,marah:-.4,mul:0,look:[.7,-.7],buka:1});letak('ka',x,0,z,1,0).set({tali:1});org('L',t,{x:x+1.75,z:z-.35,ry:-.85,hL:[-.30,2.02,1.05],hR:[.42,1.85,1.0],pL:[-1,-.4,0],pR:[1,-.4,0],mouth:0,marah:-.2,brow:.6,look:[-.2,-.6],hx:.12,l:[.25*S1(t*8)*(k>0&&k<1),-.25*S1(t*8)*(k>0&&k<1)]});return[mix(1.4,.6,u),mix(5.4,5.2,u),mix(7.4,6.4,u),.35,mix(4.0,3.95,u),-6.6,43]},DK({lp:[lw(1,9.5,4,0xd8c0e8,34,44),lw(-4.5,5.5,-1,0xffc890,18,20),lw(5,7,-6,0x8f8aff,12,26)]})],
// 40 dia duduk: kriuk
[119.25,121.45,'dalam',null,null,t=>{const u=(t-119.25)/2.2,k=lam(t,119.7,.55),h=t>120.25?Math.exp(-(t-120.25)*5)*S1((t-120.25)*16):0;letak('ka',0,0,-6.2,1,-.06).set({tali:1,sq:.05*h});kd('L',t,0,-6.15+.5*(1-k),-.06,{hL:[-.72,mix(1.2,1.42,k),.45],hR:[.72,mix(1.2,1.42,k),.45],l:[-1.38*k,-1.38*k],dy:mix(-.5,0,k),mouth:t>120.5?.08:0,marah:-.25,brow:.6+.5*lam(t,120.3),look:[t>120.4?.5:0,-.5],hx:.08});bl('krk',t,120.25,-.72,5.4,-4.6,.38,0,{g:.6});return[mix(1.0,.1,u),mix(5.0,4.9,u),mix(4.4,3.4,u),0,mix(3.75,3.85,u),-6.2,43]},DO({lp:DS(.86)})],
// 41 semua orang pandang
[121.45,122.95,'dalam',null,null,t=>{const u=(t-121.45)/1.5;[['D',-1.95,-4.2,.36],['I',0,-5.8,0],['C',1.95,-4.2,-.36]].forEach(([n,x,z,ry],i)=>org(n,t,{x,z,ry,s:n==='I'?1:1.12,hL:[-.55,.9,.3],hR:[.55,.9,.3],mouth:.14,marah:-.1,brow:1.5,blink:1,look:[0,.1]}));letak('kuc',.85,0,-2.6,.62,-.1).set({t,mata:1,mul:.2});return[mix(.4,0,u),mix(4.9,4.8,u),mix(7.0,6.2,u),0,3.35,-4.6,43]},DO({lp:DS(.9)})],
// 42 "lambat betul, azan hari ni"
[122.95,127.35,'dalam',null,null,t=>{const u=(t-122.95)/4.4,k=lam(t,123.1,.3)*(1-lam(t,126.7,.4));krs(1);const[x,z,ry]=tpt(AA);jmD(t,6.05,{look:[.6,-.7],mul:t>126.2?.5:.1,marah:0,buka:t>126.6?0:1});kd('L',t,x,z,ry,{hL:[-.42,1.30,1.02],hR:[.62,mix(1.3,1.95,lam(t,124.4)),.85],pR:[1,-.6,0],pL:[-1,-.3,0],mouth:t>124.5&&t<126.6?cakap(t,5,.42):.05,marah:.1*k,brow:.5,look:[-.8*k,.6*k],hy:-.45*k,hx:-.08*k});return[mix(.9,.3,u),mix(5.5,5.3,u),mix(6.2,4.4,u),mix(-.8,-.7,u),4.4,-8.6,43]},DO({lp:DS(.92)})],
// 43 ibu ketawa
[127.35,129.25,'dalam',null,null,t=>{const u=(t-127.35)/1.9;org('I',t,{x:0,z:-5.4,ry:.08,hR:[.14,1.95,.92],pR:[1,-.4,0],hL:[-.40,1.10,.72],mouth:.75+.15*S1(t*17),brow:1,blink:0,hx:-.10,hz:.07*S1(t*9),y:.05*Math.abs(S1(t*12)),lean:.04*S1(t*9)});return[mix(-.8,-.1,u),mix(4.8,4.7,u),mix(3.6,2.6,u),0,mix(3.6,3.65,u),-5.4,42]},DO()],
// 44 lepas tu ibu menangis
[129.25,130.65,'dalam',null,null,t=>{const u=(t-129.25)/1.4,k=lam(t,129.4,.4);org('I',t,{x:0,z:-5.4,ry:.08,hR:[mix(.14,.30,k),mix(1.95,2.18,k),.98],hL:[mix(-.40,-.30,k),mix(1.10,2.18,k),mix(.72,.98,k)],pL:[-1,-.4,0],pR:[1,-.4,0],mouth:.10,marah:-.9,brow:1,blink:0,hx:.18*k,lean:.03*S1(t*13)});for(let i=1;i<3;i++){const v=((t-129.5)*.9+i*.5)%1;if(t>129.6)letak('ts'+i,(i>1?.42:-.42),3.0-1.0*v,-4.1,.5*S1(PI*v)+.005)}return[mix(-.1,.1,u),4.7,mix(2.6,2.0,u),0,3.65,-5.4,42]},DO()],
// 45 dua-dua sekali
[130.65,133.35,'dalam',null,null,t=>{const u=(t-130.65)/2.7;letak('ka',.85,0,-6.6,1,-.18).set({tali:1});kd('L',t,.85,-6.5,-.18,{hL:[-.75,1.75,.85],pL:[-1,-.3,0],hR:[.40,1.30,.82],mouth:.55+.1*S1(t*11),marah:-.1,brow:1,blink:0,hz:-.16,hx:.04,sq:.02*S1(t*11)});org('I',t,{x:-1.25,z:-6.0,ry:.78,hR:[.62,2.12,.95],hL:[-.05,1.85,1.02],mouth:.5+.1*S1(t*13+1),marah:-.1,brow:1,blink:0,hz:.16,hx:.06,y:.02*S1(t*11)});for(let i=1;i<3;i++){const v=((t-130.6)*.7+i*.5)%1;letak('ts'+i,i>1?1.15:-.55,i>1?3.7-1.0*v:3.1-1.0*v,-5.0,.42*S1(PI*v)+.005)}return[mix(1.0,.1,u),mix(5.1,4.9,u),mix(3.6,2.4,u),-.15,mix(3.75,3.8,u),-6.2,42]},DO()],
// 46 azan; sebelum kurma masuk mulut
[133.35,137.85,'dalam',null,null,t=>{const u=(t-133.35)/4.5,k=lam(t,134.9,.5)*(1-lam(t,136.0,.4)),d=lam(t,136.4,.5);krs(1);hid(t,4,1);const L0=d>.02?{hL:doa.hL.map((v,i)=>mix([-.42,1.3,1.02][i],v,d)),hR:doa.hR.map((v,i)=>mix([.42,1.3,1.02][i],v,d)),pL:doa.pL,pR:doa.pR,rL:doa.rL,rR:doa.rR}:{hL:[-.42,1.3,1.02],hR:[mix(.42,.10,k),mix(1.3,1.92,k),1.02],pL:[-1,-.3,0],pR:[1,-.3,0]};const[x,z,ry]=tpt(AA);kd('L',t,x,z,ry,{...L0,mouth:k>.6?.4:.08,brow:.7,look:[0,-.2],blink:d>.6?0:1});if(k>.05||t<136){const h=dunia(x,z,ry,1.3,[mix(.42,.10,k),mix(1.3,1.92,k),1.15]);letak('krm',h[0],h[1]+.5,h[2]+.12,1.5)}const f=(n,a,j)=>{const[p,q,r]=tpt(a),e=lam(t,136.7+j*.15,.5);kd(n,t,p,q,r,{...(e>.5?doa:atas),mouth:.1,brow:.6,blink:e>.6?0:1})};f('I',AI,0);f('D',AD,1);f('C',AC,2);jmD(t,7.5,{mul:.4,brow:1,buka:kelip(t,1)});return[mix(1.6,.1,u),mix(8.0,7.4,u),mix(12.0,9.8,u),0,3.95,-6,44]},DO()],
// 47 doa pertama dia, untuk ayah
[137.85,141.05,'dalam',null,null,t=>{const u=(t-137.85)/3.2;letak('ka',0,0,-6.2,1).set({tali:1});kd('L',t,0,-6.15,0,{...doa,blink:0,mouth:.06+.12*Math.abs(S1(t*3.6)),marah:-.15,brow:.7,hx:-.05});nurI(1,t,0,3.05+.12*S1(t*2),-4.45,.7*lam(t,138.2,.8),.13,.35);const v=clamp((t-139.2)/1.5);letak('ts1',.52,3.75-1.2*v,-4.75,.5*S1(PI*Math.min(1,v+.03))+.005);return[mix(-.9,0,u),mix(4.7,4.6,u),mix(2.6,1.2,u),0,mix(4.0,4.05,u),-6.2,42]},DO()],
// 48 kalau kerusi ayah kau masih ada orang duduk, baliklah
[141.05,145.1,'halaman',null,null,t=>{const u=(t-141.05)/4.05,w=lam(t,142.6,2.2),x=mix(-4.6,-1.15,w),m=w>0&&w<1,k=lam(t,143.6,.6);letak('ka2',1.45,0,3.2,1,-.30).set({});kd('G',t,1.45,3.25,-.30,{hL:k>.05?[mix(-.36,-.85,k),mix(1.02,2.0,k),mix(.74,.8,k)]:riba.hL,hR:riba.hR,mouth:.10+.45*k,marah:-.35*(1-k),brow:.6+.6*k,hy:-.45*lam(t,142.7,.5),look:[-.5,0],blink:kelip(t,2)});org('Y',t,{x,z:4.2,ry:mix(1.1,.75,w),...(m?jalan(t,6.4):{}),hL:[-.62,.82,.1],mouth:.45,brow:.9,look:[.4,0]});beg2('bg1',x,4.2,mix(1.1,.75,w),1.3,-1.1,.35,.8);return[mix(-1.4,.2,u),mix(5.2,5.0,u),mix(18.0,16.2,u),0,3.9,3.5,43]},HM(1)],
// 49 esok tu tak banyak
[145.1,147.35,'halaman',null,null,t=>{const u=(t-145.1)/2.25;letak('ka2',.95,0,3.2,1,-.35).set({});kd('G',t,.95,3.25,-.35,{hL:[-.55,1.35,1.05],hR:[-.05,1.75,1.0],mouth:.15,marah:-.2,brow:.8,look:[-.4,-.6],hx:.22,blink:t>146.3?0:1});org('Y',t,{...duduk,x:-1.25,z:4.5,ry:.85,s:1.05,y:.35,hL:[-.05,1.72,1.02],hR:[.30,1.72,1.02],bow:.16,mouth:.02,blink:0,hx:.24,brow:.5});return[mix(-1.0,-.1,u),mix(5.0,4.8,u),mix(14.6,13.2,u),0,3.55,3.5,42]},HM(1)],
// 50 kalau dah kosong, kirimlah doa. Malam ni
[147.35,151.6,'dalam',null,null,t=>{const u=(t-147.35)/4.25;letak('ka',0,0,-6.2,1,.06).set({tali:1});letak('cm1',0,1.60,-5.95,.95,.25);for(let i=1;i<=5;i++){const v=clamp((t-148.7-i*.24)/2.3);if(v>0)nurI(i,t,(i-3)*.42+.3*S1(v*5+i*2),2.0+5.0*v,-5.6,ss(0,.15,v)*(1-ss(.8,1,v)),.17,.5)}return[mix(-.9,0,u),mix(4.8,4.9,u),mix(3.4,4.6,u),0,mix(3.0,3.75,u),-6.2,43]},DK({lp:[lw(1,9.5,4,0xbcb4ff,28,44),lw(-4.5,5.5,-1,0xffc890,20,20)]})],
// 51 penutup
[151.6,TAMAT+.1,'dalam',null,null,t=>{const u=ss(151.6,157,t),b=Math.abs(S1(t*4.2));krs(1);hid(t,4,.6);const[x,z,ry]=tpt(AA);kd('L',t,x,z,ry,{hL:[-.42,1.30,1.02],hR:[.85,2.35+.16*S1(t*5),.40],mouth:.45,brow:.9,blink:kelip(t,1)});const f=(n,a,p)=>{const[p0,q,r]=tpt(a);kd(n,t,p0,q,r,{...atas,mouth:.4,brow:.8,...p})};f('I',AI,{hy:-.35,hR:[.75,2.1+.14*S1(t*5+1),.5]});f('D',AD,{hy:-1.0});f('C',AC,{hy:1.0});jmD(t,7.7,{mul:.5,buka:kelip(t,3),goyang:.02*b});letak('cm1',0,2.06,ZM-1.45,.62,.2);return[mix(1.8,0,u),mix(8.6,8.9,u),mix(12.6,15.6,u),0,mix(4.4,5.3,u),-6,45]},DO()]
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
 if(n!=='jalan'&&n!=='siang'){const p=op.pg?op.pg(t):0;s.langit.u.pg.value=p;s.c0??=s.fog.color.clone();s.fog.color.copy(s.c0).lerp(_a.set(n==='bazar'?0xf2a878:0xe0a08c),p);s.sun.color.set(0xa9b4ff).lerp(_a.set(0xffd2a0),p);s.hemi.color.set(0x8d84e6).lerp(_a.set(0xd0b8e0),p)}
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
[3.65,7.85,[[3.71, "Kat *kampung* Angah,", 88], [4.88, "ada satu *kerusi*.", 94], [6.22, "Kalau duduk, dia *bunyi*.", 84]]],
[9.15,10.95,[[9.21, "Itu, *kerusi ayah*.", 100]]],
[11.3,13.85,[[11.36, "Masa Ramadan,", 86], [12.44, "ayah *paling awal* duduk.", 88]]],
[13.97,15.95,[[14.03, "Azan, pukul *tujuh setengah*.", 86]],lb2('BERBUKA 7:30',14.1,480)],
[16.12,18.1,[[16.18, "Ayah duduk,", 88], [17.12, "*pukul enam*.", 104]],lb2('6:00 PETANG',16.2,480)],
[18.36,20.4,[[18.42, "Tiap-tiap *minit*,", 90], [19.38, "dia tengok *jam*.", 92]]],
[20.6,22.75,[[20.66, "“*Lambat* betul", 98], [21.48, "azan hari ni.”", 92]]],
[22.96,24.9,[[23.02, "Jam pun, naik *segan*.", 96]]],
[25.17,30.55,[[25.23, "Kuih atas meja, dia *susun*.", 84], [27.49, "Dia *kira*.", 92], [28.44, "Lepas tu, dia *susun balik*.", 84]],lb2(t=>'KUIH: '+Math.min(6,1+Math.floor(clamp((t-27.45)/.85)*6)),27.45,360)],
[30.81,32.8,[[30.87, "Lepas *berbuka*, ayah kata,", 86]]],
[32.94,35.25,[[33.0, "“Ayah *pejam mata*,", 92], [34.27, "kejap je.”", 96]]],
[35.46,37.9,[[35.52, "*Kejap* dia,", 94], [36.48, "*satu rumah* dengar.", 92]]],
[39.11,41.45,[[39.17, "Satu hari, kaki kerusi tu *patah*.", 82]]],
[41.57,45.2,[[41.63, "Ibu suruh *buang*.", 90], [43.09, "Ayah *ikat*, dengan tali rafia.", 84]]],
[45.34,46.95,[[45.4, "“*Elok* lagi ni.”", 100]]],
[47.36,53.95,[[47.42, "Tahun ni, *Ramadan* datang lagi.", 84], [50.18, "Kerusi tu, *ada*.", 88], [52.11, "Ayah, dah *tak ada*.", 94]]],
[54.72,57.95,[[54.78, "Hari pertama puasa,", 86], [56.16, "ibu letak *lima* pinggan.", 88]]],
[58.1,62.5,[[58.16, "Lepas tu, ibu *diam*.", 90], [60.35, "Dia simpan balik, *satu*.", 90]]],
[62.92,67.35,[[62.98, "Tak ada siapa, *berani* duduk situ.", 80], [65.43, "*Kucing* pun, lalu tepi.", 86]]],
[67.63,73.0,[[67.69, "Pukul enam petang,", 84], [69.09, "rumah tu *sunyi*.", 94], [70.64, "Tak ada orang, *marah* kat jam.", 82]],lb2('6:00 PETANG',67.8,480)],
[73.4,77.15,[[73.46, "Angah *teringat*.", 92], [74.81, "Ramadan lepas, ayah *telefon*.", 84]]],
[77.21,80.0,[[77.27, "“Angah, *balik* tak,", 90], [78.71, "berbuka hari ni?”", 90]]],
[80.1,82.95,[[80.16, "“*Esok* kot, ayah.", 92], [81.7, "Angah *sibuk*.”", 92]]],
[83.24,85.95,[[83.3, "Dia ingat,", 86], [84.13, "esok tu *banyak*.", 98]]],
[86.35,88.95,[[86.41, "*Allah* ajar kita,", 90], [87.86, "satu *doa*.", 98]]],
[89.14,95.35,[[89.2, "Wahai Tuhan, *kasihanilah* mereka berdua,", 80], [92.07, "macam mana mereka *jaga aku*,", 80], [93.86, "masa aku kecil.", 84]],ruj('SURAH AL-ISRA\' : 24',89.6),"رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"],
[95.79,99.1,[[95.85, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS · MUSLIM 1631',96.4)],
[99.33,103.75,[[99.39, "Bila seseorang meninggal,", 86], [100.78, "*terputus* amalan dia.", 90], [102.63, "Kecuali *tiga*.", 98]],ruj('HADIS · MUSLIM 1631',99.4)],
[103.97,105.55,[[104.03, "Sedekah yang *mengalir*.", 92]],ruj('HADIS · MUSLIM 1631',104.0)],
[105.67,107.35,[[105.73, "Ilmu yang *bermanfaat*.", 92]],ruj('HADIS · MUSLIM 1631',105.7)],
[107.49,110.35,[[107.55, "Dan *anak yang baik*,", 88], [108.88, "yang *doakan* dia.", 94]],ruj('HADIS · MUSLIM 1631',107.6),"أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ"],
[110.69,115.7,[[110.75, "Kerusi tu, dah *kosong*.", 90], [112.88, "Tapi *doa*, masih boleh *sampai*.", 84]]],
[115.95,119.3,[[116.01, "Esoknya, pukul enam.", 86], [117.97, "Angah *tarik* kerusi tu.", 90]],lb2('6:00 PETANG',116.1,480)],
[119.44,121.4,[[119.5, "Dia *duduk*.", 104]]],
[121.56,124.4,[[121.62, "Semua orang *pandang*.", 90], [123.1, "Angah tengok *jam*.", 92]]],
[124.49,127.3,[[124.55, "“*Lambat* betul,", 98], [125.66, "azan hari ni.”", 92]]],
[127.41,133.3,[[127.47, "Ibu *ketawa*.", 92], [128.67, "Lepas tu, ibu *menangis*.", 86], [130.77, "Lepas tu, *dua-dua* sekali.", 86]]],
[133.5,137.85,[[133.56, "*Azan.*", 104], [134.66, "Sebelum *kurma* masuk mulut,", 84], [136.29, "Angah *angkat tangan*.", 88]],lb2('WAKTU BERBUKA',133.7,540)],
[137.99,140.95,[[138.05, "Doa *pertama* dia,", 90], [139.3, "untuk *ayah*.", 104]]],
[141.13,147.3,[[141.19, "Kalau kerusi ayah kau,", 84], [142.79, "masih *ada orang* duduk, *baliklah*.", 82], [145.38, "Esok tu, *tak banyak*.", 92]]],
[147.59,151.55,[[147.65, "Kalau dah *kosong*,", 90], [148.83, "kirimlah *doa*.", 98], [150.34, "*Malam ni.*", 98]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=164}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(151.7,152.4,t);const sj=SY[i][6].pg?SY[i][6].pg(t):0,wt=[mix(10,92,sj),mix(6,30,sj),mix(34,48,sj)].map(Math.round).join(',');{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(${wt},.62)`);q.addColorStop(.55,`rgba(${wt},.38)`);q.addColorStop(1,`rgba(${wt},0)`);g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[155.2,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 20',W/2,994,36,9,EM,a(.8));baris('*Kerusi Ayah*',1090,116,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 20',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t),q=g.createLinearGradient(0,330,0,900);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.25,`rgba(10,6,34,${.5*akh})`);q.addColorStop(.8,`rgba(10,6,34,${.5*akh})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,330,W,570);baris('Kerusi boleh kosong,',470,96,a(152.2));baris('*doa jangan.*',592,106,a(153.0));hias(660,120,a(153.8));jarak('JUMPA DI EPISOD 21',W/2,724,32,7,KR,a(154.3));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(154.6));jarak('Suara janaan komputer  ·  al-Isra\' 24  ·  Muslim 1631',W/2,1846,25,1,KR,a(154.9),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
