// Chill Ramadan Episod 18 "Sejadah Rindu": suara janaan komputer + dunia 3D (rak, bilik, surau, halaman, kampung). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {titis,hatiK} from './jari.js';import {jemaah,tidur} from './tarawih.js';import * as P18 from './rindu.js';import * as P17 from './raya.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=144,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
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
Q.LR=O('songkok',0x2aa39a,{...DW,sampin:0x8c2f4a,trim:0xf3cf7a,kulit:0xe0a878}); // Angah berbaju raya
const KW=Object.values(Q),TG={LR:1.3,H:1.3,G:1.28,NN:1.22,U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const BL0=[];for(const u of[-1,1])for(let i=0;i<6;i++)BL0.push([u*(4.3+.10*i),8.6-i*2.9,1.5]);for(const u of[-1,1])BL0.push([u*2.6,-7.0,1.3]);
const BL1=[...Array(10)].map((_,i)=>{const z=12.2-i*2.1;return[P6.px(z)*.55+(i%2?1.15:-1.15)*(1-.03*i),z,.55]});
const PR={sj:P18.sejG(),sj2:P18.sejG('biru'),mt:P18.sejT(),tb:P18.tasbih(),lb:P18.labah(),srg:P18.sarang(),kal:P18.kalD(),qr:P18.mushaf(),rk:P18.rakD(),hb1:P18.habukL(),hb2:P18.habukL(),rik:P18.riak(),kk:P18.kakiS(),
 jem:jemaah(),td:tidur(0x5a7ac8),kitab:B.rehal(null,1),lt1:P7.lentera(),jam:P15.jamL(),beg:P6.beg(),nur:P9.nur(),nsi:P15.nasiP(),kt1:P17.ketupat(),kt2:P17.ketupat('#e9b04e','#8fc04a'),pl2:P17.pelita(),bp:P17.barisP(BL0),bl0:P17.barisP(BL1),mejaR:MJ(3.6,.95,1.8,0xc98a4e),mejaR2:MJ(2.6,.95,1.6,0xb97a40),
 zz:BK('Zzz…',{warna:0xe6dcff}),kyg:BK('Kenyang…',{warna:0xffe6b0}),slm:BK('Assalamualaikum!',{warna:0xe6dcff,ek:1}),plg:BK('Pindah lagi…',{warna:0xe6dcff,ek:-1}),hcm:BK('HACHUM!',{...KA,ek:1})};
for(let i=1;i<=3;i++){PR['bt'+i]=BT();PR['ht'+i]=hatiK()}for(let i=1;i<=6;i++)PR['ts'+i]=titis();for(let i=1;i<=5;i++)PR['nur'+i]=P9.nur();
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>136.4?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// ---- pembantu Episod 18 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(q,W/2,1836,40,5,EM,k)};
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)];
const DO=(o={})=>({sh:[0,2,-3,14],bl:[.33,.42,-1],br:.07,lp:DS(),...o});
const HM=(rumah=1,o={})=>({sh:[0,3,2,20],bl:[-.20,.52,-1],br:.055,g:t=>({rumah,buka:0,pelita:z=>1}),lp:[lw(0,7,11,W2,40,30),lw(0,8.5,-8.5,W1,34*rumah,34),lw(-7,8,8,0x9a90ff,24,40)],...o});
// rak: atas papan pada (RX,RY,RZ); mushaf kiri (paling tinggi), sejadah tengah, tasbih kanan
const RX=-3.3,RY=4.1,RZ=-9.4,SX=-3.2,TX=-.95,QX=-5.75;
const RL=(k=1)=>[lw(-2.5,9.5,2,W2,46*k,40),lw(-7.5,7,-4.5,W1,13*k,18),lw(1.2,6.5,-4.5,W1,13*k,18)],RM=(k=1)=>[lw(-1,10,3,0x8f86ff,26,44),lw(-1.6,7,-5,0xffb868,15*k,15),lw(3,8,-6,0x8aa0ff,14,22)];
const RO=(o={})=>({sh:[-3,4.5,-8,11],bl:[.33,.42,-1],br:.07,lp:RL(),...o});
const rakS=(t,o={})=>{letak('rk',RX,RY,RZ);if(o.q!==0)letak('qr',QX,RY,RZ-.25,.82,.16).set(t,o.qg??.22,o.pn||0);if(o.s)letak(o.w||'sj',SX+(o.s.x||0),RY+(o.s.y||0),RZ+.15+(o.s.z||0),o.s.s||1,o.s.ry||0).set({t,...o.s});if(o.b)letak('tb',TX+(o.b.x||0),RY+(o.b.y||0),RZ+.2,.92,o.b.ry||0).set({t:t+1,...o.b});if(o.k)letak('kal',-1.15,8.65,-10.62,1).set(...o.k);if(o.r)letak('srg',-8.0,RY+3.4,RZ-.9,1.0).set(o.r)};
const debu=(n,x,y,z,t,m,d,ar,w=1.4,k=1,s=1)=>letak(n,x,y,z,s).set((t-m)/d,ar,w,k);
// peluk sejadah bergulung tegak di dada
const pegS=(t,x,z,ry,sk,o={},y=0,s=.62)=>{const d=dunia(x,z,ry,sk,[0,.36,.98]);letak(o.w||'sj',d[0],d[1]+y,d[2],s*sk/1.3,ry).set({t,...o})},TP={hL:[-.60,1.12,.98],hR:[.60,1.12,.98],pL:[-1,-.6,0],pR:[1,-.6,0]};
// sujud: badan condong, dahi dan tapak tangan di lantai; arah = ry
const sujud=(n,t,x,z,ry,sk=1,y=.09)=>{const q=Q[n],S=(TG[n]||1)*sk,a=2.16,c=Math.cos(a),s=S1(a),hy=1.36+.012*S1(t*1.6),py=hy-.95*c,pz=-.02-.95*s,L=(X,Y,Z)=>{const v=Y-py,w=Z-pz;return[X,v*c+w*s,-v*s+w*c]};SC.add(q.g);q.g.visible=true;q.g.rotation.order='YXZ';q.pose({x:x+S*pz*S1(ry),y:y+S*py,z:z+S*pz*Math.cos(ry),ry,rx:a,s:S,hx:-.60,blink:0,mouth:0,hL:L(-.66,.13,1.32),hR:L(.66,.13,1.32),pL:[-1,-.5,-.8],pR:[1,-.5,-.8],rL:[0,.2,1],rR:[0,.2,1]});q.legs.forEach(l=>l.visible=false);q.eyes.visible=q.mouth.visible=false;letak('kk',x,y,z,S,ry)};
const mat3=(x,z,s=.86,ry=0,e=.05,n='mt')=>letak(n,x,.03,z,s,ry).set(e);
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk: rak dalam cahaya malam
[0,3.5,'dalam',null,null,t=>{const u=t/3.5;rakS(t,{s:{look:[.6*S1(t*1.1),.1],hy:.18*S1(t*1.1),brow:.6,fL:.0},b:{buka:kelip(t,2)}});return[mix(-2.6,-3.0,u),mix(8.4,8.2,u),mix(7.6,6.6,u),-3.2,mix(8.0,7.85,u),-9.4,43]},RO({lp:RM(1.7)})],
// 1 ada satu sejadah, tunggu orang
[3.5,8.2,'dalam',null,null,t=>{const u=(t-3.5)/4.7,k=ss(6.5,6.9,t);rakS(t,{s:{look:[k*.9*S1((t-6.5)*2.6),0],hy:k*.42*S1((t-6.5)*2.6),brow:.5+.4*k,mul:0,fL:.5*k,fR:.5*k,aL:.35,aR:.35,buka:kelip(t,0)},b:{buka:kelip(t,2),hy:-.2}});return[mix(-1.6,-3.0,u),mix(7.6,6.9,u),mix(4.6,.6,u),-3.15,mix(6.5,6.35,u),-9.4,42]},RO({lp:[...RM(1.5),lw(-3,9,1,W2,16,30)]})],
// 2 masa Ramadan, dia paling sibuk
[8.2,10.75,'halaman',null,null,t=>{const u=(t-8.2)/2.55,z=mix(2.5,9.5,u),x=mix(-.9,.5,u),y=.20*Math.abs(S1(t*10));org('R',t,{x,z,ry:.08,...jalan(t,10),...TP,y,mouth:.55,brow:.9,lean:.04*S1(t*10)});pegS(t,x,z,.08,1.3,{mul:.6,brow:1,aL:2.5+.3*S1(t*12),aR:2.5+.3*S1(t*12+1),buka:1},y);letak('bp',0,0,0).set(t);return[mix(-1.8,-.2,u),mix(5.0,4.8,u),mix(17,21,u),mix(-.4,.2,u),mix(4.2,4.2,u),mix(-3,4,u),44]},HM(1)],
// 3 tarawih
[10.75,12.55,'surau',[-8.6,12.0,17.5,.4,3.7,3.4,43],[-7.6,10.6,16.4,.4,3.6,3.4,43],t=>{saf([-9.4,-5.6,-1.8],8,()=>1);mat3(0,5.4,.84,0,.14);org('R',t,{x:0,z:6.9,ry:PI,...qiam})},{sh:[0,3,1,20],bl:[.16,.40,-1],br:.045,lp:LS}],
// 4 witir
[12.55,14.4,'surau',[8.8,6.8,13.2,.0,3.9,6.0,42],[7.8,6.2,12.4,.0,3.8,6.0,42],t=>{saf([-9.4,-5.6],8,()=>1);mat3(0,5.4,.84,0,.14);org('R',t,{x:0,z:6.9,ry:PI,...qiam})},{sh:[0,3,3,18],bl:[.16,.40,-1],br:.045,lp:[lw(0,9,10,W2,44,44),lw(-5,6,6,W1,14,28),lw(0,6,-6,W1,18,32)]}],
// 5 pukul empat pagi kena kejut
[14.4,16.75,'dalam',null,null,t=>{const u=(t-14.4)/2.35,k=ss(15.75,15.95,t),g2=(t>15.6&&t<16.35)?1:0;rakS(t,{s:{buka:k,marah:.2*(1-k),mul:k*.6,brow:1.2*k,hz:.10*S1(t*34)*g2+.10*(1-k),x:.03*S1(t*40)*g2,aL:mix(.2,1.8,k),aR:mix(.2,1.8,k)},b:{buka:0,hz:.12}});bl('zz',t,14.5,-1.9,7.9,-9.0,.42,0,{h:15.6});org('R',t,{x:-3.9,z:-6.7,ry:PI-.12,s:.98,hL:[-.55,2.30,.75],hR:[.62,2.55+.08*S1(t*20)*g2,.85],mouth:.2});return[mix(-1.8,-2.8,u),mix(7.9,7.4,u),mix(5.4,3.8,u),-3.1,mix(5.7,5.7,u),-9.4,42]},RO({lp:RM(1.6)})],
// 6 penat, tapi dia senyum
[16.75,19.75,'dalam',null,null,t=>{const u=(t-16.75)/3.0,k=ss(18.1,18.5,t),h=.5+.5*S1(t*9);rakS(t,{s:{buka:k>.5?(t>18.9?0:1):.55,mul:mix(.25+.25*h,.42,k),marah:mix(-.1,0,k),brow:mix(-.2,.9,k),sq:.035*S1(t*9)*(1-k),look:[0,mix(-.3,.1,k)],aL:mix(.3,.9,k),aR:mix(.3,.9,k),fL:.4*k,fR:.4*k},b:{buka:k>.5?1:0,hy:-.4*k,mul:.3*k}});for(let i=1;i<3;i++){const v=((t-16.8)*.8+i*.5)%1;letak('ts'+i,SX+(i>1?.78:-.74),RY+2.55-1.1*v,RZ+.75,.95*S1(PI*v)*(1-k)+.005)}for(let i=1;i<=3;i++)letak('bt'+i,SX+[-1.5,1.45,.2][i-1],RY+[2.3,2.75,3.55][i-1]+.08*S1(t*3+i),RZ-.2,.22*back(ss(18.4+i*.1,18.8+i*.1,t))+.001,0,0,.4*S1(t*2+i));return[mix(-4.2,-3.2,u),mix(6.9,6.6,u),mix(.6,-.7,u),-3.15,mix(6.15,6.1,u),-9.4,42]},RO()],
// 7 masuk Syawal
[19.75,21.95,'dalam',null,null,t=>{const u=(t-19.75)/2.2,k=clamp((t-20.75)/.75);letak('kal',-3.2,6.4,-9.6,1.35).set('RAMADAN',30,'SYAWAL',1,k);letak('kt1',-5.6,10.6,-9.2,.9,.2,0,.06*S1(t*1.2));letak('kt2',-.75,10.9,-9.2,.9,-.2,0,.06*S1(t*1.2+1));return[mix(-2.4,-3.1,u),mix(7.0,6.8,u),mix(1.4,.2,u),-3.2,mix(6.9,6.9,u),-9.4,42]},RO({sh:[-3,6,-8,9]})],
// 8 hari pertama
[21.95,27.1,'dalam',null,null,t=>{const u=(t-21.95)/5.15,x=mix(3.2,-9.5,ss(21.7,24.9,t)*.98),f=clamp((x+3.2)/-5,-1,1),d=ss(24.4,24.9,t);rakS(t,{k:['SYAWAL',1],s:{look:[-f*.0+clamp((x+3.2)/4,-1,1),mix(-.5,.1,d)],hy:.5*clamp((x+3.2)/5,-1,1)*(1-d),mul:mix(.45,.05,d),brow:mix(1.1,.3,d),aR:mix(2.3+.4*S1(t*9),.3,d),aL:.3,hz:.05*S1(t*9)*(1-d),hx:0,sq:.03*Math.abs(S1((t-25)*5))*(t>24.6&&t<25.6?1:0)},b:{look:[clamp((x+3.2)/4,-1,1),-.4],mul:.2}});org('LR',t,{x,z:-6.4,ry:-PI/2+.35,s:.92,...jalan(t,6.5),hR:[.45,1.35,.95],hL:[-.45,1.35,.95],mouth:.4,brow:.7});const q=dunia(x,-6.4,-PI/2+.35,1.2,[0,1.45,1.05]);letak('nsi',q[0],q[1]+.09*Math.abs(S1(t*6.5)),q[2],.62);return[mix(-1.6,-2.8,u),mix(7.6,7.2,u),mix(10.4,8.4,u),-3.0,mix(5.5,5.7,u),-9.4,42]},RO()],
// 9 hari ketiga
[27.1,30.3,'dalam',null,null,t=>{const u=(t-27.1)/3.2,x=mix(-9,3.4,ss(26.9,30.2,t));rakS(t,{k:['SYAWAL',3],s:{habuk:.35,look:[clamp((x+3.2)/4,-1,1),-.3],hy:.45*clamp((x+3.2)/5,-1,1),mul:.02,brow:.5,marah:-.15,aR:.3,aL:.3},b:{habuk:.35,look:[clamp((x+3.2)/4,-1,1),-.4]}});org('LR',t,{x,z:-6.4,ry:PI/2-.35,s:.92,...jalan(t,4.6),hL:[-.30,1.05,.72],hR:[.34,1.10,.72],lean:.05*S1(t*4.6),sq:.03,mouth:.05,blink:.45,brow:.6});bl('kyg',t,28.0,x-1.7,2.75,-6.0,.42,0,{h:29.7});return[mix(-3.8,-3.0,u),mix(7.5,7.2,u),mix(9.8,8.8,u),-3.0,mix(5.5,5.5,u),-9.4,42]},RO({lp:RL(.92)})],
// 10 hari kesepuluh: labah-labah pindah masuk
[30.3,34.2,'dalam',null,null,t=>{const u=(t-30.3)/3.9,d=back(ss(31.9,33.0,t)),y=mix(11.5,6.75,d);rakS(t,{k:['SYAWAL',10],r:1,s:{habuk:.95,look:[t>32.1?.75:0,t>32.1?.35:-.2],hy:t>32.1?.25:0,mul:0,marah:t>32.1?-.35:-.2,brow:t>32.1?1.1:-.2,buka:t>32.1?1:.5,aL:.2,aR:.2},b:{habuk:.95,buka:t>32.3?1:.4,look:[-.6,.5],marah:-.2}});letak('lb',-1.75,y+.05*S1(t*3),-8.3,.82).set({t,benang:9,mul:.35,look:[-.5,-.1]});bl('slm',t,33.0,-3.95,8.05,-8.6,.42,0,{});return[mix(-3.9,-3.0,u),mix(7.2,7.0,u),mix(5.0,3.4,u),-3.0,mix(6.7,6.8,u),-9.4,42]},RO({lp:RL(.80)})],
// 11 dia marah kita ke?
[34.2,37.3,'dalam',null,null,t=>{const u=(t-34.2)/3.1,k=ss(34.7,35.2,t),c=t>36&&t<37.05;rakS(t,{q:0,s:{x:.05,habuk:.9,hy:.55*k,look:[.6*k,0],mul:c?cakap(t,7,.4):0,marah:c?0:-.5,brow:1,aL:.25,aR:.7*k+.2,fR:.9*k},b:{habuk:.9,hy:-.5*ss(35.4,35.8,t),look:[-.6,.1],buka:kelip(t,1),brow:.6}});return[mix(-.9,-1.7,u),mix(6.6,6.4,u),mix(-.2,-1.2,u),-2.2,mix(6.0,6.0,u),-9.4,42]},RO({lp:RL(.80),sh:[-2,4.5,-8,8]})],
// 12 dah lama dia tak kira
[37.3,41.3,'dalam',null,null,t=>{const u=(t-37.3)/4.0,c=(t>37.5&&t<38.0)||(t>38.85&&t<41.0),k=ss(40.2,40.7,t);rakS(t,{q:0,s:{habuk:.9,hy:.55,look:[.6,-.1],marah:mix(-.4,-.6,k),brow:.8,mul:0},b:{habuk:.9,hy:-.12+.34*S1((t-37.5)*7)*(t>37.5&&t<38.6?1:0),mul:c?cakap(t,6,.38):0,marah:c?-.1:-.5,look:[0,-.35*k],hx:.08*k,buka:kelip(t,3),aL:.5+.5*ss(38.8,39.1,t)*(1-k),aR:.5+.5*ss(38.8,39.1,t)*(1-k),fL:.7,fR:.7}});return[mix(-.2,-.8,u),mix(6.3,6.1,u),mix(-1.6,-2.8,u),mix(-1.15,-1.1,u),mix(5.75,5.75,u),-9.4,42]},RO({lp:RL(.80),sh:[-2,4.5,-8,8]})],
// 13 al-Quran, penanda di muka yang sama
[41.3,49.2,'dalam',null,null,t=>{const u=ss(41.3,49.2,t),p=ss(44.2,45.0,t);rakS(t,{qg:.30,pn:p,s:{habuk:.9,hy:-.6,look:[-.7,0],marah:-.4,brow:.5,buka:kelip(t,1)}});return[mix(-4.0,-5.4,u),mix(6.6,6.2,u),mix(-.2,-3.2,u),mix(-5.2,-5.65,u),mix(6.05,5.75,u),-9.4,42]},RO({lp:[lw(-3,10,3,0x9a90ff,26,44),lw(-5.2,8.6,-4.6,0xffd090,13,14),lw(3,8,-6,0x8aa0ff,12,22)],sh:[-5,4.5,-8,8]})],
// 14 Angah balik lambat
[49.2,51.85,'halaman',null,null,t=>{const u=(t-49.2)/2.65,x=mix(3.3,-.5,u),z=mix(5.6,4.2,u),ry=-PI/2+.55;org('L',t,{x,z,ry,...jalan(t,4.2),hL:[-.55,.82,.25],hR:[.60,.86,.22],hx:.24,bow:.08,mouth:0,marah:-.45,brow:.2,blink:.6,look:[0,-.5]});beg2('beg',x,z,ry,1.3,1,.09*Math.abs(S1(t*4.2)));return[mix(1.4,.4,u),mix(5.0,4.8,u),mix(20.5,18.8,u),mix(.7,-.1,u),mix(4.8,4.8,u),0,43]},HM(.45,{lp:[lw(1,6,9,0xffc890,22,20),lw(0,8.5,-8.5,W1,18,34),lw(-7,9,8,0x8a86ff,34,44)]})],
// 15 baring, mata tak mahu lelap
[51.85,56.35,'dalam',null,null,t=>{const u=(t-51.85)/4.5,s=.86,x=1.25,z=-2.8;rakS(t,{q:1,s:{habuk:.95,hy:.5,look:[.7,-.6],marah:-.35,brow:.6},b:{habuk:.95,hy:.3,look:[.6,-.6]}});letak('td',x,.05,z,s);baring('L',x-.54*s,.05+1.02*s,z,{s:s*1.02,blink:t>53.5?(((t*.9)%2.1)>.14?1:0):.6,mouth:0,marah:-.45,look:[.4*S1(t*1.2),.2],brow:.5,hL:[-.55,1.3,.6],hR:[.55,1.3,.6]});return[mix(1.4,.0,u),mix(7.9,7.4,u),mix(12.6,10.4,u),mix(-.9,-1.1,u),mix(4.5,4.4,u),-4,43]},DO({sh:[-1,3,-5,14],lp:[lw(0,10,6,0x8f86ff,26,46),lw(4.5,4.4,-3.5,0xffb060,18,14),lw(-3,8,-5,0x9a90ff,14,18)]})],
// 16 solat lima waktu, dia jaga
[56.35,59.35,'surau',[-9.0,7.4,14.4,.7,4.0,4.6,43],[-8.0,6.8,13.6,.7,3.9,4.6,43],t=>{saf([-6.6,-2.6],7,()=>1);org('R',t,{x:0,z:6.4,ry:PI,...qiam});org('Y',t,{x:2.6,z:6.4,ry:PI,...qiam});org('A',t,{x:5.0,z:6.4,ry:PI,...qiam})},{sh:[0,3,3,18],bl:[.16,.40,-1],br:.045,lp:[lw(0,9,10,W2,46,44),lw(-5,6,6,W1,14,28),lw(0,6,-6,W1,18,32)]}],
// 17 bangun malam tu, dah lama berhenti
[59.35,62.35,'dalam',null,null,t=>{const u=(t-59.35)/3.0,k=ss(61.0,61.6,t);rakS(t,{q:0,s:{habuk:1,hy:mix(.5,0,k),look:[mix(.7,0,k),mix(0,-.6,k)],marah:-.6,brow:.7,mul:0,buka:t>61.8?0:1,hz:-.04*k}});letak('jam',-.65,RY,RZ+.1,.50,-.18).set({t,jam:4,bunyi:0,buka:0,mul:0,cahaya:.08});return[mix(-1.2,-1.9,u),mix(6.6,6.4,u),mix(.4,-.9,u),-2.05,mix(6.0,6.0,u),-9.4,42]},RO({lp:[lw(-1,10,3,0x8f86ff,30,44),lw(-1.2,7,-5.6,0x9aa0ff,16,14),lw(3,8,-6,0x8aa0ff,12,22)]})],
// 18 satu malam dalam Ramadan
[62.35,68.3,'dalam',null,null,t=>{const u=(t-62.35)/5.95,k=ss(67.3,67.8,t);mat3(0,-3.1,.92,PI,.14);org('R',t,{...duduk,x:0,z:-3.6,s:1.05,ry:.0,...doa,blink:mix(.45,0,k),mouth:.05,marah:-.5,brow:.8,hx:mix(.10,.16,k),look:[0,-.4]});letak('lt1',2.35,.03,-3.0,.62).set(1);for(let i=0;i<5;i++)nurI(i+1,t,(i-2)*1.5+.2*S1(t+i),3.6+3.2*((t*.12+i*.21)%1),-5.6+.5*(i%2),.55*S1(PI*((t*.12+i*.21)%1)),.20,.3);return[mix(2.6,.5,u),mix(6.4,5.6,u),mix(11.0,8.2,u),mix(.1,0,u),mix(3.6,3.55,u),-3.6,42]},DO({fk:1,lp:[lw(1.6,5.2,.4,0xffc070,34,20),lw(-4,8,3,0xffa860,20,30),lw(0,9,-7,0xffb070,14,20)]})],
// 19 Ya Allah, jangan tinggalkan aku
[68.3,71.55,'dalam',null,null,t=>{const u=(t-68.3)/3.25,c=(t>68.6&&t<71.05);mat3(0,-3.1,.92,PI,.14);org('R',t,{...duduk,x:0,z:-3.6,s:1.05,...doa,hL:[-.24,1.50,.86],hR:[.24,1.50,.86],blink:0,mouth:c?.06*Math.abs(S1(t*6)):0,marah:-.55,brow:1.1+.2*S1(t*6)*c,hx:-.10});for(let i=1;i<3;i++){const v=((t-68.4)*.62+i*.5)%1,q=dunia(0,-3.6,0,1.365,[(i>1?1:-1)*.33,2.66-.34*v,.97-.03*v]);letak('ts'+i,q[0],q[1]-.68,q[2],.80*S1(PI*Math.min(1,v*1.08))+.005)}letak('lt1',2.35,.03,-3.0,.62).set(1);return[mix(-1.4,-.3,u),mix(5.0,4.8,u),mix(4.4,3.0,u),0,mix(3.5,3.5,u),-3.6,41]},DO({lp:[lw(1.6,5.2,.8,0xffc070,34,20),lw(-4,8,3,0xffa860,20,30),lw(0,9,-7,0xffb070,14,20)]})],
// 20 Allah tak pernah pergi. Dia dekat.
[71.55,75.75,'halaman',null,null,t=>{const u=ss(71.55,75.9,t),k=ss(72.4,73.2,t);org('L',t,{...duduk,x:0,z:5.6,s:1.0,...pangku,hx:mix(.14,-.30,k),look:[0,mix(-.4,.6,k)],mouth:.03,marah:mix(-.4,-.1,k),brow:.7,blink:kelip(t,1)});return[mix(-1.8,.2,u),mix(3.9,3.4,u),mix(15.5,18.5,u),mix(0,0,u),mix(4.4,6.6,u),mix(3,-2,u),46]},HM(.35,{g:t=>({rumah:.35,buka:0,pelita:z=>0}),lp:[lw(-1.5,6.5,9.5,0xcfc4ff,26,18),lw(0,8.5,-8.5,W1,12,34),lw(-7,12,8,0x8f8aff,36,50)]})],
// 21 yang menjauh tu, kita
[75.75,78.1,'kampung',null,null,t=>{const u=(t-75.75)/2.35,z=mix(-37,-31.5,u),x=lx(z)+.2;org('L',t,{x,z,ry:.06,...jalan(t,4.4),hx:.24,mouth:0,marah:-.45,brow:.3,blink:.65,look:[0,-.5]});return[x+mix(1.2,.2,u),mix(5.6,5.6,u),z+mix(15,18.5,u),lx(-60)*.4+x*.6,mix(6.0,6.6,u),z-12,45]},{sh:[0,3,-31,18],bl:[.24,.66,-1],br:.06,nyala:t=>i=>.9,lpT:t=>KM(-33,.75)}],
// 22 Nabi pesan
[78.1,82.15,'gurun',[3.5,10,-20,0,21,-100,45],[-1.5,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 23 berterusan, walaupun sedikit: satu pelita kecil setiap malam
[82.15,87.0,'halaman',null,null,t=>{const u=(t-82.15)/4.85,n=ss(82.5,86.2,t)*10;letak('bl0',0,0,0).set(t,i=>back(clamp((n-i)*1.4)));return[mix(2.4,1.0,u),mix(9.0,9.8,u),mix(22,24,u),mix(1.0,.7,u),mix(3.4,3.6,u),mix(3,2,u),44]},{sh:[0,3,4,18],bl:[-.20,.52,-1],br:.055,g:t=>({rumah:.12,buka:0,pelita:z=>0}),lpT:t=>{const n=ss(82.5,86.2,t);return[lw(1.2,3.6,mix(12,0,n),0xffa850,mix(10,30,n),16),lw(0,14,14,0x8a90ff,34,60),lw(-8,9,-6,0x7a88ff,18,40)]}}],
// 24 tak payah tunggu kuat macam Ramadan
[87.0,89.85,'dalam',null,null,t=>{const u=(t-87.0)/2.85;letak('td',-.2,.05,-4.6,.86);rakS(t,{q:0,s:{habuk:.95,hy:.4,look:[.5,-.6],marah:-.2,brow:.8}});org('L',t,{...duduk,x:.9,z:-3.2,ry:-.12,s:1.05,...pangku,mouth:.03,marah:-.25,brow:.8,look:[-.3,.3],hx:-.04,blink:kelip(t,2)});return[mix(1.6,.6,u),mix(5.8,5.4,u),mix(9.2,8.0,u),mix(.2,.3,u),mix(3.9,3.9,u),-3.6,42]},DO({lp:[lw(1,8,4,0xffd0a0,26,34),lw(4.5,4.4,-3.5,0xffb060,14,14),lw(-3,9,-4,0x9a90ff,18,24)]})],
// 25 dua rakaat
[89.85,91.5,'dalam',null,null,t=>{const u=(t-89.85)/1.65;mat3(0,-3.2,1.05,0,.22);letak('lt1',-2.9,.03,-4.2,.70).set(1);return[mix(1.2,.4,u),mix(8.6,8.2,u),mix(6.4,5.4,u),0,mix(2.2,2.2,u),-3.6,42]},DO({lp:[lw(-1.4,5,-1.5,0xffc070,34,18),lw(2,9,4,W2,18,34)]})],
// 26 satu muka surat
[91.5,93.35,'dalam',null,null,t=>{const u=(t-91.5)/1.85;letak('mejaR',0,.02,-3.8,.95);letak('kitab',0,.90,-3.7,1.0,.0,.12);letak('nur',.75,3.2,-3.5,.18).set(t,.8*ss(91.7,92.2,t),.4);letak('lt1',-2.7,.03,-4.4,.62).set(1);return[mix(-.9,-.1,u),mix(6.9,6.6,u),mix(3.2,2.4,u),0,mix(2.95,2.95,u),-3.8,42]},DO({lp:[lw(-1.0,5.6,-1.2,0xffc880,32,16),lw(2,9,4,W2,20,34)]})],
// 27 sikit pun tak apa, asal jangan berhenti
[93.35,97.6,'dalam',null,null,t=>{const u=(t-93.35)/4.25,w=ss(95.45,95.7,t)*(1-ss(96.3,96.8,t)),f=1-.62*w+.05*S1(t*30)*w;org('L',t,{...duduk,x:0,z:-4.4,s:1.08,hL:[-.24,1.32,1.02],hR:[.24,1.32,1.02],pL:[-1,-.5,0],pR:[1,-.5,0],mouth:mix(.12,.3,ss(96.8,97.2,t)),marah:-.4*w,brow:.7+.4*w,look:[0,-.55],hx:.12});const q=dunia(0,-4.4,0,1.404,[0,1.30,1.14]);letak('pl2',q[0],q[1]-.70,q[2],1.0,0,0,.0).set(t,f);return[mix(.9,-.1,u),mix(5.0,4.7,u),mix(4.8,3.4,u),0,mix(2.75,2.70,u),-4.4,43]},DO({lpT:t=>{const w=ss(95.45,95.7,t)*(1-ss(96.3,96.8,t));return[lw(0,3.0,-1.6,0xffb060,26*(1-.55*w),14),lw(0,9,5,0x8f86ff,20,44)]}})],
// 28 Angah bangun
[97.6,99.5,'dalam',null,null,t=>{const u=(t-97.6)/1.9,k=ss(98.1,98.35,t),x=mix(3.4,-.9,ss(97.6,99.3,t));rakS(t,{q:0,s:{habuk:.95,buka:k,hy:.5,look:[.7,-.4],mul:.5*k,marah:0,brow:1.3*k,sq:-.05*S1(PI*ss(98.1,98.5,t)),aL:1.6*k,aR:1.6*k},b:{habuk:.95,buka:ss(98.4,98.6,t),look:[.7,-.4],mul:.3*k}});org('L',t,{x,z:-6.2,ry:-PI/2+.3,s:.92,...jalan(t,6),mouth:.12,brow:.6});return[mix(-1.4,-2.2,u),mix(7.2,7.0,u),mix(6.2,5.0,u),mix(-2.2,-2.5,u),mix(5.6,5.6,u),-9.4,42]},RO({lp:RL(.78)})],
// 29 ambil wuduk
[99.5,101.15,'halaman',null,null,t=>{const u=(t-99.5)/1.65,w=S1((t-99.5)*7);org('L',t,{x:0,z:6.2,s:1.1,hL:[-.42,2.35+.22*w,1.02],hR:[.42,2.35+.22*w,1.02],pL:[-1,-.4,0],pR:[1,-.4,0],blink:0,mouth:.22,brow:.7,hx:.04});for(let i=1;i<=6;i++){const v=((t-99.4)*1.15+i*.17)%1,q=dunia(0,6.2,0,1.43,[[-.62,.55,-.2,.3,-.8,.75][i-1],2.35-1.5*v*v,1.05]);letak('ts'+i,q[0],q[1],q[2],.75*S1(PI*Math.min(1,v+.1))+.005)}return[mix(.9,.2,u),mix(5.0,4.9,u),mix(14.4,13.6,u),0,mix(4.5,4.5,u),6,41]},HM(.5,{lp:[lw(1,7,12,0xffe2c0,34,24),lw(0,8.5,-8.5,W1,22,34),lw(-6,8,10,0x9ab0ff,30,36)]})],
// 30 tiup habuk
[101.15,104.25,'dalam',null,null,t=>{const u=(t-101.15)/3.1,b=ss(102.45,102.8,t),e=ss(102.85,103.1,t)*(1-ss(103.75,104,t)),h=.95*(1-.75*ss(102.95,103.6,t));org('L',t,{x:1.55,z:-4.6,ry:-.80,s:1.05,hL:[-.42,1.30,1.10],hR:[.62,1.30,1.05],mouth:mix(.05,.30,e),marah:mix(0,.36,e),brow:.7+.4*b*(1-e),hx:mix(-.10,.10,e),sq:.04*b*(1-e),look:[0,-.1]});letak('sj',-.80,1.25,-3.4,.86,.42).set({t,habuk:h,buka:e>.1?0:1,mul:e>.1?0:.35,marah:e>.1?-.1:0,brow:1,aL:.8,aR:.8,hz:.07*e+.03*S1(t*30)*e,look:[.4,.4]});letak('mejaR2',-.80,.02,-3.5,1.25);debu('hb1',-.7,3.4,-2.7,t,102.9,1.6,[-.9,.35,.8],1.0,1.1,1);debu('hb2',-1.1,3.7,-3.3,t,103.0,1.8,[-1.2,.7,.2],1.1,1,1);return[mix(-1.0,-.3,u),mix(5.2,5.0,u),mix(7.4,6.3,u),mix(.2,.15,u),mix(3.9,3.9,u),-4,42]},DO()],
// 31 sejadah bersin
[104.25,105.95,'dalam',null,null,t=>{const u=(t-104.25)/1.7,i=ss(104.35,104.82,t)*(1-ss(104.86,104.92,t)),x=ss(104.86,104.93,t)*(1-ss(105.2,105.6,t)),v=(t-104.9)/1.0;letak('mejaR2',0,.02,-3.5,1.25);letak('sj',0,1.25,-3.4,1.0).set({t,habuk:.25*(1-ss(104.9,105.2,t)),buka:0,mul:mix(.35*i,1,x),marah:.2,brow:1.2*i,sq:-.10*i+.16*x,hz:0,hy:0,aL:.4+1.5*i+1.2*x,aR:.4+1.5*i+1.2*x,look:[0,0]});debu('hb1',0,3.0,-2.4,t,104.88,1.25,[0,.2,1.0],1.8,1.2,1.1);debu('hb2',0,3.8,-3.2,t,104.88,1.4,[0,.9,.1],1.9,1,1.1);letak('lb',v>0?1.7+3.4*v:1.7,v>0?5.0+3.2*v-1.6*v*v:5.0,-3.0,.72,0,0,v>0?-7*v:0).set({t,benang:v>0?0:9,buka:1,mul:v>0?.9:.1,look:[-.6,0]});bl('hcm',t,104.88,.05,5.95,-3.3,.44,0,{g:1});return[.0+.10*S1(t*50)*x,mix(5.2,5.0,u)+.08*S1(t*43)*x,mix(5.8,5.0,u),0,mix(4.1,4.1,u),-3.4,42]},DO()],
// 32 labah-labah cari rumah lain
[105.95,108.45,'dalam',null,null,t=>{const u=(t-105.95)/2.5,x=mix(-4.6,-.9,u);letak('rk',RX,RY,RZ);letak('qr',QX,RY,RZ-.25,.82,.16).set(t,.35);letak('tb',.05,RY,RZ+.1,.92,-.5).set({t,habuk:.4,look:[-.7,-.1],mul:.25,aL:1.6+.5*S1(t*9),fL:.4});letak('lb',x,RY+.48+.05*Math.abs(S1(t*16)),RZ+.75,.98,.5).set({t,jalan:1,buka:1,mul:0,marah:-.5,look:[.3,-.2]});bl('plg',t,106.3,x+.5,6.55,-8.6,.44,0,{});return[mix(-3.2,-2.2,u),mix(6.5,6.3,u),mix(1.0,.2,u),mix(-2.9,-1.9,u),mix(5.9,5.9,u),-9.4,42]},RO()],
// 33 dua rakaat saja
[108.45,111.6,'dalam',null,null,t=>{const u=(t-108.45)/3.15;rakS(t,{s:0,b:{x:.2,buka:kelip(t,1),mul:.2,look:[.4,-.6]},qg:.35});mat3(.6,-3.9,.95,0,.12);org('R',t,{x:.6,z:-3.1,ry:PI,s:1.05,...qiam});letak('lt1',3.0,.03,-4.4,.66).set(1);return[mix(2.6,1.2,u),mix(6.6,6.0,u),mix(11.4,9.6,u),mix(.1,.1,u),mix(4.1,4.1,u),-4,42]},DO({lp:[lw(2.4,4.6,-2.6,0xffc070,32,18),lw(-3,8,-4,0xffb880,14,16),lw(0,9,6,0x9a90ff,22,44)]})],
// 34 tapi sujud dia, lama
[111.6,114.05,'dalam',null,null,t=>{const u=(t-111.6)/2.45;mat3(0,-3.6,.95,PI/2-.0,.12);sujud('R',t,1.35,-3.6,-PI/2,1.05);letak('lt1',-3.3,.03,-5.2,.66).set(1);return[mix(-1.0,-.2,u),mix(4.8,4.4,u),mix(9.8,8.6,u),0,mix(2.75,2.75,u),-3.6,42]},DO({lp:[lw(-2.2,4.6,-2.8,0xffc070,34,18),lw(2,8,4,0xffc090,16,30),lw(0,9,6,0x9a90ff,18,44)]})],
// 35 sejadah diam
[114.05,116.1,'dalam',null,null,t=>{const u=(t-114.05)/2.05;mat3(0,-3.6,1.15,PI/2,.16);sujud('R',t,1.75,-3.6,-PI/2,1.25,.11);letak('lt1',-2.4,.03,-5.9,.66).set(1);return[mix(-3.6,-2.9,u),mix(5.0,4.5,u),mix(8.2,7.4,u),-.1,mix(2.9,2.85,u),-3.6,42]},DO({lp:[lw(-2.6,4.6,-2.2,0xffc070,32,18),lw(2,8,4,0xffc090,14,30),lw(0,9,6,0x9a90ff,18,44)]})],
// 36 setitik air jatuh. Hangat.
[116.1,120.6,'dalam',null,null,t=>{const u=ss(116.1,120.6,t),v=clamp((t-117.2)/.85),k=ss(118.05,120.0,t);mat3(0,-3.4,1.15,PI,.10+.30*k);org('R',t,{...duduk,x:0,z:-5.7,s:1.05,...pangku,blink:0,hx:.25,mouth:0});if(v>0&&v<1)letak('ts1',.15,mix(3.4,.22,v*v),-2.2,.95);letak('rik',.15,.17,-2.2,.85).set(clamp((t-118.05)/2.6));for(let i=1;i<=5;i++){const w=clamp((t-118.5-i*.16)/2.2);nurI(i,t,.15+(i-3)*.42*w*1.6,.3+2.0*w,-2.2-.3*(i%2),S1(PI*w)*.8,.12,.3)}return[mix(.5,.15,u),mix(6.9,6.3,u),mix(-.3,-.8,u),.12,.3,mix(-2.75,-2.65,u),43]},DO({lpT:t=>{const k=ss(118.05,120.0,t);return[lw(-3.2,4.6,-2.6,0xffc070,24,18),lw(.15,1.7,-1.9,0xffb050,13*k,8),lw(2,8,4,0xffc090,12,30),lw(0,9,6,0x9a90ff,18,44)]}})],
// 37 dia kenal air mata tu
[120.6,123.05,'dalam',null,null,t=>{const u=(t-120.6)/2.45;mat3(0,-3.1,.92,PI,.18);org('R',t,{...duduk,x:0,z:-3.6,s:1.05,...doa,hL:[-.24,1.50,.86],hR:[.24,1.50,.86],blink:0,mouth:.06,marah:0,brow:.9,hx:-.10});for(let i=1;i<3;i++){const v=((t-120.5)*.62+i*.5)%1,q=dunia(0,-3.6,0,1.365,[(i>1?1:-1)*.33,2.66-.34*v,.97-.03*v]);letak('ts'+i,q[0],q[1]-.68,q[2],.80*S1(PI*Math.min(1,v*1.08))+.005)}letak('lt1',2.35,.03,-3.0,.62).set(1);return[mix(-1.2,-.3,u),mix(5.0,4.8,u),mix(4.2,3.0,u),0,mix(3.5,3.5,u),-3.6,41]},DO({lp:[lw(1.6,5.2,.8,0xffc070,34,20),lw(-4,8,3,0xffa860,20,30),lw(0,9,-7,0xffb070,14,20)]})],
// 38 dia cuma rindu: peluk
[123.05,127.65,'dalam',null,null,t=>{const u=(t-123.05)/4.6,k=ss(125.9,126.5,t),s=1.08*1.3;org('R',t,{...duduk,x:-.85,z:-4.9,ry:.16,s:1.05,hL:[-.10,1.25,1.12],hR:[1.05,1.45,.62],pL:[-1,-.5,0],pR:[.6,-1,0],blink:k>.5?0:1,mouth:mix(.06,.25,k),brow:.8,hx:.05,hz:-.13*k,look:[.7,-.1],lean:.02*S1(t*1.6)});letak('sj',.98,.62,-4.15,1.0,-.18).set({t,buka:k>.5?0:1,mul:mix(.08,.45,k),marah:0,brow:.9,look:[-.7*(1-k),.1],aL:mix(.7,1.9,k),aR:.5,fL:.4,hz:.10*k});for(let i=1;i<=3;i++){const v=((t-126)*.36+i*.33)%1;if(t>126)letak('ht'+i,[-2.2,2.3,.2][i-1]+.2*S1(t*2+i),3.6+2.2*v,-5.0,.26*S1(PI*v)+.001,0,0,.2*S1(t*2+i))}letak('lt1',2.75,.03,-6.0,.62).set(1);return[mix(-1.3,.1,u),mix(5.4,5.0,u),mix(7.4,6.0,u),.05,mix(3.35,3.3,u),-4.6,42]},DO({lp:[lw(1.8,5.4,-1,0xffc880,32,20),lw(-3,8,4,W2,24,34),lw(0,9,-7,0xffb070,12,20)]})],
// 39 kat rumah kau, ada tak?
[127.65,131.75,'dalam',null,null,t=>{const u=(t-127.65)/4.1,k=ss(129.1,129.5,t);rakS(t,{w:'sj2',q:1,s:{habuk:.95,look:[0,.05],hy:.30*S1(t*1.2)*(1-k),marah:-.35,brow:.6+.6*k,mul:0,buka:kelip(t,0),aR:mix(.3,2.4+.25*S1(t*5),ss(130.1,130.5,t)),aL:.3,hz:.05*S1(t*1.6)*k}});return[mix(-1.8,-3.0,u),mix(6.9,6.6,u),mix(3.0,-1.4,u),-3.2,mix(6.3,6.05,u),-9.4,42]},RO({lp:RM(1.6)})],
// 40 malam ni, dua rakaat
[131.75,136.6,'kampung',null,null,t=>{const u=ss(131.75,136.6,t);return[mix(-3,0,u),mix(17,22,u),mix(26,33,u),0,mix(10,11,u),-46,50]},{sh:[0,4,-30,60],bl:[.14,.50,-1],br:.065,nyala:t=>i=>mix(.03,1.25,ss(132.3+((i*7)%16)*.17,132.8+((i*7)%16)*.17,t)),lamp:t=>i=>ss(132.2,134.6,t),lpT:t=>{const k=ss(132.3,135,t);return[lw(0,10,-20,W2,mix(8,60,k),50),lw(0,12,-70,W2,mix(8,60,k),60),lw(0,14,-150,W2,mix(20,80,k),70),lw(0,16,14,0x8a90ff,22,60)]}}],
// 41 penutup
[136.6,TAMAT+.1,'halaman',null,null,t=>{const u=ss(136.6,142.5,t);letak('bp',0,0,0).set(t);org('R',t,{x:0,z:3.4,s:1.0,hL:[-.80,2.2+.15*S1(t*5),.4],hR:[.95,1.30,.55],mouth:.4,brow:.8,blink:kelip(t,3)});letak('sj',2.05,.02+.16*Math.abs(S1(t*4.6)),4.4,.80,-.16).set({t,mul:.55,brow:1,aL:2.4+.3*S1(t*9),aR:2.4+.3*S1(t*9+1),buka:kelip(t,1)});letak('tb',-2.05,.02+.10*Math.abs(S1(t*4.6+1)),4.8,.80,.16).set({t,mul:.45,aL:1.9+.3*S1(t*8),aR:1.9+.3*S1(t*8+1)});letak('lb',-3.1,4.9+.12*S1(t*1.6),3.6,.62,.2).set({t,benang:14,mul:.4});return[mix(1.4,0,u),mix(4.8,5.5,u),mix(17.5,22.5,u),0,mix(4.5,5.3,u),1,45]},HM(1)]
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
[3.69,8.15,[[3.71, "Atas rak tu,", 88], [4.73, "ada satu *sejadah*.", 96], [6.67, "Dia tengah *tunggu* orang.", 86]]],
[8.48,10.7,[[8.54, "Masa *Ramadan*,", 96], [9.59, "dia paling *sibuk*.", 90]]],
[10.86,12.5,[[10.92, "*Tarawih*, kerja.", 104]]],
[12.68,14.35,[[12.74, "*Witir*, kerja.", 104]]],
[14.5,16.7,[[14.56, "Pukul *empat pagi* pun,", 88], [15.83, "kena *kejut*.", 96]],lb2('4:00 PAGI',14.7)],
[16.91,19.65,[[16.97, "*Penat.*", 108], [18.23, "Tapi dia *senyum*.", 92]]],
[19.92,21.9,[[19.98, "Lepas tu, masuk *Syawal*.", 92]]],
[22.1,24.4,[[22.16, "*Hari pertama*,", 96], [23.09, "dia tunggu.", 88]]],
[24.54,27.05,[[24.6, "Tak apa.", 90], [26.01, "Orang tengah *raya*.", 92]]],
[27.33,30.25,[[27.39, "*Hari ketiga.*", 96], [29.0, "Rumah *terbuka* kot.", 90]]],
[30.53,34.15,[[30.59, "*Hari kesepuluh.*", 96], [32.28, "*Labah-labah* dah pindah masuk.", 84]]],
[34.53,35.9,[[34.59, "Sejadah tanya *tasbih*.", 92]]],
[35.95,37.2,[[36.0, "“Dia *marah* kita ke?”", 96]]],
[37.5,41.2,[[37.56, "“*Entah.*", 100], [38.89, "Aku pun, dah lama", 86], [40.24, "dia tak *kira*.”", 100]]],
[41.6,44.1,[[41.66, "Kat sebelah, ada *al-Quran*.", 88]]],
[44.26,49.1,[[44.32, "*Penanda* dia,", 92], [45.3, "masih di *muka yang sama*.", 88], [47.63, "Sejak *malam raya*.", 92]]],
[49.46,51.8,[[49.52, "Malam tu, Angah", 88], [50.5, "balik *lambat*.", 96]],lb2('11:40 MALAM',49.6,480)],
[52.03,56.25,[[52.09, "Hati dia *berat*.", 92], [53.84, "Dia baring, tapi mata", 84], [55.26, "*tak mahu lelap*.", 92]]],
[56.62,59.3,[[56.68, "Solat *lima waktu*,", 90], [57.94, "dia jaga.", 88]]],
[59.49,62.3,[[59.55, "Tapi *bangun malam* tu,", 88], [60.92, "dah lama *berhenti*.", 92]],lb2('4:00 PAGI',59.7)],
[62.66,65.4,[[62.72, "Dia teringat, *satu malam*", 86], [63.94, "dalam Ramadan.", 88]]],
[65.6,68.25,[[65.66, "Atas sejadah tu,", 88], [66.91, "dia pernah *menangis*.", 94]]],
[68.59,71.5,[[68.65, "“*Ya Allah*,", 100], [69.62, "jangan *tinggalkan* aku.”", 90]]],
[72.07,75.7,[[72.13, "Allah *tak pernah* pergi.", 92], [74.5, "Dia *dekat*.", 108]],ruj('SURAH AL-BAQARAH : 186',74.3)],
[76.01,78.05,[[76.07, "Yang *menjauh* tu, *kita*.", 94]]],
[78.51,82.1,[[78.57, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS · BUKHARI 6464 · MUSLIM 783',79.4)],
[82.36,86.95,[[82.42, "Amalan yang Allah *paling suka*,", 82], [84.2, "ialah yang *berterusan*,", 92], [85.59, "walaupun *sedikit*.", 88]],ruj('HADIS · BUKHARI 6464 · MUSLIM 783',82.5),"أَدْوَمُهَا وَإِنْ قَلَّ"],
[87.17,89.8,[[87.23, "Tak payah tunggu", 86], [88.03, "kuat macam *Ramadan*.", 90]]],
[90.0,91.45,[[90.06, "*Dua* rakaat.", 108]]],
[91.63,93.3,[[91.69, "*Satu* muka surat.", 104]]],
[93.48,97.5,[[93.54, "Sikit pun *tak apa*.", 92], [95.58, "Asal,", 86], [96.26, "jangan *berhenti*.", 104]]],
[97.92,99.45,[[97.98, "Angah *bangun*.", 104]]],
[99.63,101.1,[[99.69, "Ambil *wuduk*.", 104]]],
[101.24,104.2,[[101.3, "Dia capai *sejadah*,", 90], [102.66, "dia tiup *habuk*.", 92]]],
[104.42,105.9,[[104.48, "Sejadah *bersin*.", 100]]],
[106.19,108.4,[[106.25, "*Labah-labah* kena", 90], [107.19, "cari rumah *lain*.", 92]]],
[108.92,111.55,[[108.98, "Malam tu, *dua rakaat* saja.", 88]]],
[111.78,114.0,[[111.84, "Tapi *sujud* dia,", 90], [113.13, "*lama*.", 110]]],
[114.28,119.3,[[114.34, "Sejadah *diam*.", 92], [116.17, "Dia rasa, ada *setitik air*", 84], [118.05, "jatuh.", 88]]],
[119.42,120.6,[[119.48, "*Hangat.*", 112]]],
[120.81,123.0,[[120.87, "Dia kenal, *air mata* tu.", 94]]],
[123.33,125.9,[[123.39, "Rupanya, sejadah", 88], [124.65, "*tak marah*.", 98]]],
[126.14,127.6,[[126.2, "Dia cuma *rindu*.", 108]]],
[128.11,131.7,[[128.17, "Kat rumah kau,", 86], [129.21, "ada tak *sejadah*", 92], [130.07, "yang tengah *tunggu*?", 92]]],
[131.92,136.55,[[131.98, "Malam ni, *dua rakaat*.", 92], [134.46, "Pergilah,", 86], [135.28, "*jumpa dia balik*.", 98]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=164}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(136.85,137.5,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[140.6,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 18',W/2,994,36,9,EM,a(.8));baris('*Sejadah Rindu*',1090,108,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 18',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t),q=g.createLinearGradient(0,330,0,900);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.25,`rgba(10,6,34,${.5*akh})`);q.addColorStop(.8,`rgba(10,6,34,${.5*akh})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,330,W,570);baris('Sikit pun tak apa,',470,92,a(137.4));baris('*asal jangan berhenti.*',592,104,a(138.4));hias(660,120,a(139.3));jarak('JUMPA DI EPISOD 19',W/2,724,32,7,KR,a(139.8));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(140.1));jarak('Suara janaan komputer  ·  Bukhari 6464  ·  Muslim 783  ·  al-Baqarah 186',W/2,1846,25,1,KR,a(140.4),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
