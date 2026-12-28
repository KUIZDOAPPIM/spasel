// Chill Ramadan Episod 16 "Puasa Mulut, Puasa Jari": suara janaan komputer + dunia 3D (rumah, gerai, surau, kampung, taman). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import * as P16 from './jari.js';import {rak} from './malam_dicari.js';import {tidur} from './tarawih.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=128,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(0?0:D[n]||J[n]||P6[n]||P7[n]||P5[n]||P8[n]||P9[n]||P15[n]||P16[n])());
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
Q.M=O('tudung',0x7a3f8a,{...DW,tdg:0xf39ab0,trim:0xffe0c0,kaca:true,kulit:0xe6b088}); // mak cik kuih
const KW=Object.values(Q),TG={M:1.26,H:1.3,G:1.28,NN:1.22,U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const PR={fon:P8.telefon(),telB:P16.telB(),jr1:P16.jari(),jr2:P16.jari(),btn:P16.butang(),gerai:P16.gerai(),dl:P16.dulang()(),dl2:P16.dulang()(),dlk:P16.dulang(0)(),rehal:P16.rehal(),ktk:P16.kotak(),nota:P16.nota(),rak:rak(),dapur:P15.dapur(),air:P15.airG(),td:tidur(0x5d8a7a),jd:P9.juadah(),kos:B.kosong(),mejaR:MJ(3.6,.95,1.8,0xc98a4e),mejaD:MJ(6.6,1.73,2.2,0xc98a4e),adun:sph(.62,mat(0xfff0d8,{roughness:.9}),0,0,0,[1.25,.6,1]),
 krk:BK('Krukkk…',{ek:-1}),kM:BK('Mahalnya!',KA),kE:BK('Ke emas?',{...KA,sd:3}),kM2:BK('Mahalnya!',KA),kA:BK('Mahalnya!',KA),kB:BK('Macam langsir!',{...KA,sd:4}),kC:BK('Belajar dulu!',{...KA,sd:5})};
for(let i=1;i<=14;i++)PR['cl'+i]=P16.cili();for(let i=1;i<=12;i++)PR['ht'+i]=P16.hatiK([0xff6f91,0xffb84a,0xff9a7a,0xc890ff][i%4]);for(let i=1;i<=4;i++)PR['ts'+i]=P16.titis();
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>120.2?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// ---- pembantu Episod 16 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(q,W/2,1836,40,5,EM,k)};
const ciliG=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#e0262e';g.beginPath();g.moveTo(-13,-20);g.bezierCurveTo(-16,6,-2,30,30,36);g.bezierCurveTo(12,20,14,0,13,-20);g.closePath();g.fill();g.fillStyle='#4a9a3e';g.beginPath();g.ellipse(0,-22,15,8,0,0,7);g.fill();g.strokeStyle='#4a9a3e';g.lineWidth=6;g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(-2,-38,-12,-42);g.stroke();g.restore()};
// paparan media sosial: ikon kanan, kotak komen; q ditaip m0..m1, dihantar pada m2
const sosial=(q,m0,m1,m2,suka)=>(t,a)=>{g.save();g.globalAlpha=a;const ik=(y,f)=>{g.save();g.translate(990,y);g.fillStyle='rgba(20,10,50,.42)';g.beginPath();g.arc(0,0,50,0,7);g.fill();g.fillStyle='#fff';f();g.restore()};
 ik(1130,()=>{g.fillStyle='#ff5a7a';g.beginPath();g.moveTo(0,28);g.bezierCurveTo(-52,-6,-28,-44,0,-16);g.bezierCurveTo(28,-44,52,-6,0,28);g.fill()});ik(1280,()=>{g.beginPath();g.roundRect(-28,-24,56,40,14);g.fill();g.beginPath();g.moveTo(-14,12);g.lineTo(-16,30);g.lineTo(4,14);g.fill()});ik(1430,()=>{g.beginPath();g.moveTo(-26,-2);g.lineTo(28,-26);g.lineTo(8,26);g.lineTo(-2,8);g.fill()});
 g.textAlign='center';g.font='600 27px Sans2';g.fillStyle='#fff';g.shadowColor='rgba(8,4,28,.8)';g.shadowBlur=8;g.fillText(suka,990,1212);g.fillText(String(t>m2?13:12),990,1362);g.shadowBlur=0;
 // komen terhantar
 const h=back((t-m2)/.35);if(t>m2){g.save();g.translate(70,1610);g.scale(h,h);g.font='600 44px Sans2';const w=g.measureText(q).width;g.fillStyle='rgba(120,16,40,.90)';g.beginPath();g.roundRect(0,-62,w+140,96,30);g.fill();g.strokeStyle='#ff7a6a';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.textAlign='left';g.fillText(q,34,2);ciliG(w+88,-10,1.05);g.restore()}
 g.fillStyle='rgba(255,250,240,.95)';g.beginPath();g.roundRect(70,1690,W-140,112,56);g.fill();const n=t>m2?0:Math.ceil(q.length*clamp((t-m0)/(m1-m0)));g.textAlign='left';g.font='600 42px Sans2';g.fillStyle=n?'#3a1a4a':'#a090b0';const s=n?q.slice(0,n):'Tulis komen…';g.fillText(s,120,1760);if(n&&t*2%1<.6){g.fillRect(126+g.measureText(s).width,1724,4,48)}
 const pk=1-.22*Math.exp(-(((t-m2)/.09)**2));g.translate(946,1746);g.scale(pk,pk);g.fillStyle='#e8404e';g.beginPath();g.arc(0,0,44,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(-20,-2);g.lineTo(22,-20);g.lineTo(6,20);g.lineTo(-2,6);g.fill();g.restore()};
const hatiG=(x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(0,28);g.bezierCurveTo(-52,-6,-28,-44,0,-16);g.bezierCurveTo(28,-44,52,-6,0,28);g.fill();g.restore()};
const baik=L=>(t,a)=>L.forEach(([q,m,y])=>{const h=back((t-m)/.35);if(t<m)return;g.save();g.globalAlpha=a;g.font='600 44px Sans2';const w=g.measureText(q).width+140;g.translate(W/2,y);g.scale(h,h);g.fillStyle='rgba(255,248,236,.96)';g.beginPath();g.roundRect(-w/2,-62,w,96,30);g.fill();g.strokeStyle='#ff9ab0';g.lineWidth=4;g.stroke();g.fillStyle='#4a2a5a';g.textAlign='left';g.fillText(q,-w/2+34,2);hatiG(w/2-54,-14,.8,'#ff5a7a');g.restore()});
const jr=(i,t,x,z,s,ry,o={})=>letak('jr'+i,x,o.y||.02,z,s,ry).set({t:t+i*.7,buka:kelip(t,i*2),...o});
// cili ke-i jatuh dari (x,y+tinggi) ke (x,y) bermula m
const jatuh=(i,t,m,x,y,z,s=.6,h=7,rz=0)=>{const u=clamp((t-m)/.5);if(u<=0)return;const b=u<1?0:.5*Math.exp(-5*(t-m-.5))*Math.abs(S1((t-m-.5)*11));letak('cl'+i,x,y+h*(1-u*u)+b,z,s,.6*i,0,rz+(1-u)*5)};
const taruh=(i,x,y,z,s,rz=1.4,ry=0)=>letak('cl'+i,x,y,z,s,ry,0,rz);
const fonD=(n,t,x,z,ry,sk,h=[0,1.28,1.12],k=1)=>{const q=dunia(x,z,ry,sk,h);letak('fon',q[0],q[1],q[2],.52*sk,ry+PI,-.55).set(k);return q};
const PF={hL:[-.34,1.10,1.10],hR:[.34,1.10,1.10],pL:[1,0,0],pR:[-1,0,0]};
// duduk pegang telefon (n), sk = skala penuh
const main=(n,t,x,z,ry,s,p={},k=1)=>{org(n,t,{...duduk,x,z,ry,s,...PF,hx:.16,look:[0,-.45],...p});return fonD(n,t,x,z,ry,(TG[n]||1)*s,[0,.92,1.22],k)};
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)];
const DN=(x=0,z=0,k=1)=>[lw(0,9,5,0x9a90ff,22*k,46),lw(x,3.6,z,0x9ab8ff,14*k,12),lw(-5,5,2,0xffb860,16*k,24)]; // malam, cahaya skrin
const DO=(o={})=>({sh:[0,2,-3,14],bl:[.33,.42,-1],br:.07,lp:DS(),...o});
const DP=(k=1)=>[lw(-.2,8,-3.6,W2,27*k,34),lw(1.4,4.2,-4.6,0xffa050,14*k,16),lw(0,8,8,0x9a90ff,14,40)];
const HR=(o={})=>({sh:[0,4,2,18],bl:[-.55,.95,-1],br:.07,si:1.7,hi:1.9,ei:.55,arah:[-.5,.9,.5],g:t=>({tl:0}),...o});
const makG=(t,x,z,p={})=>org('M',t,{x,z,y:.75,...p});
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk: dua jari dan telefon besar
[0,3.5,'dalam',null,null,t=>{const u=t/3.5;letak('telB',0,.02,-3.6,.62,0,-.06).set(.7+.3*ss(.3,1,t));jr(1,t,-1.65,-1.3,.84,.35,{look:[.6,.2],mul:.15,bib:1,hR:[1.35,1.75+.1*S1(t*5),.7]});jr(2,t,1.65,-1.3,.84,-.35,{look:[-.6,.2],mul:.15,bib:1,hL:[-1.35,1.75+.1*S1(t*5+1),.7]});return[mix(.9,-.2,u),mix(5.0,5.2,u),mix(13.0,12.0,u),0,mix(5.5,5.4,u),-3,47]},DO({lp:[lw(0,9,5,0x9a90ff,34,46),lw(0,4,.5,0xb0a0ff,18,12),lw(-5,5,4,W2,24,30)]})],
// 1 perut dia puasa
[3.5,6.2,'dalam',null,null,t=>{const u=(t-3.5)/2.7,k=.05*Math.abs(S1(t*12))*ss(4.9,5.1,t);org('L',t,{...duduk,x:0,z:-4,s:1.1,hL:[-.32,.78,.92],hR:[.32,.78,.92],pL:[1,0,-.3],pR:[-1,0,-.3],sq:k,marah:-.6,brow:.8,mouth:0,look:[.1,-.3]});bl('krk',t,4.95,.85,6.1,-3.6,.56,0,{g:.5});return[mix(1,-.1,u),mix(5.2,4.9,u),mix(8.6,7.6,u),0,mix(4.1,4.1,u),-4,42]},DO()],
// 2 mulut dia puasa
[6.2,8.35,'dalam',null,null,t=>{const u=(t-6.2)/2.15,q=S1(t*7)*ss(6.6,6.8,t);org('L',t,{...duduk,x:0,z:-4.6,s:1.1,hy:.22*q,hL:[-.55+.12*q,1.55,1.0],hR:[.55+.12*q,1.55,1.0],pL:[-1,-.4,0],pR:[1,-.4,0],mouth:0,marah:-.3,brow:.9});letak('air',-1.5,.05,-1.6,.52).set(t,0);letak('dl',1.1,.05,-1.7,.46,-.2);return[mix(-1,.1,u),mix(5.6,5.3,u),mix(8.8,8.0,u),0,mix(3.6,3.6,u),-4,42]},DO()],
// 3 jari tengah berbuka: makan cili
[8.35,11.05,'dalam',null,null,t=>{const u=(t-8.35)/2.7,m=i=>.15+.75*Math.abs(S1(t*8+i)),e=i=>.5+.5*S1(t*8+i);letak('mejaR',0,.02,-1.4,1);jr(1,t,-1.5,-3.4,1.02,.28,{bib:1,mul:m(0),buka:.9,look:[.5,-.4],hR:[mix(1.15,.42,e(0)),mix(1.0,1.55,e(0)),1.30],hL:[-1.3,.8,.9]});jr(2,t,1.5,-3.4,1.02,-.28,{bib:1,mul:m(2),buka:.9,look:[-.5,-.4],hL:[mix(-1.15,-.42,e(2)),mix(1.0,1.55,e(2)),1.30],hR:[1.3,.8,.9]});
 [[0,1.25,-1.4],[-.55,1.2,-1.1],[.55,1.2,-1.0],[-.3,1.5,-1.5],[.35,1.55,-1.4],[0,1.85,-1.35]].forEach((p,i)=>taruh(i+1,...p,.50,1.2+.4*i,i*1.1));const a=dunia(-1.55,-3.4,.28,1.05,[mix(1.15,.42,e(0)),mix(1.2,1.78,e(0)),1.45]),b=dunia(1.55,-3.4,-.28,1.05,[mix(-1.15,-.42,e(2)),mix(1.2,1.78,e(2)),1.45]);taruh(7,...a,.42,.5);taruh(8,...b,.42,-.5);return[mix(1.2,-.2,u),mix(5.4,5.0,u),mix(9.4,8.2,u),0,mix(3.2,3.2,u),-3,43]},DO()],
// 4 pukul dua petang, baring, buka telefon
[11.05,15.3,'dalam',null,null,t=>{const u=(t-11.05)/4.25,s=.86,x=1.7,z=-2.6,S=s*1.3*1.0,k=ss(14.2,14.5,t);letak('td',x,.05,z,s);baring('L',x-.54*s,.05+1.02*s,z,{s:s*1.02,blink:kelip(t,1),mouth:.25*k,look:[0,-.1],brow:.3,hL:[-.34,1.95,1.30],hR:[.34,1.95,1.30],pL:[1,0,0],pR:[-1,0,0],sq:.02*S1(t*2)});const o=letak('fon',x-.54*s-2.08*S*.98,.05+1.02*s+1.32*S,z+1.0*S,.62*S);o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,-.6,.8),new T.Vector3(-1,0,0),new T.Vector3(0,-.8,-.6)));o.set(k);return[mix(.4,-.3,u),mix(7.4,6.9,u),mix(12.4,10.6,u),mix(-.2,-.4,u),mix(3.9,3.8,u),-2.6,42]},DO({lpT:t=>[...DS(.95),lw(-1.6,3.6,-.8,0x9ab8ff,9*ss(14.2,14.5,t),7)]})],
// 5 orang jual kuih
[15.3,22.0,'siang',null,null,t=>{const u=(t-15.3)/6.7,k=ss(21.3,21.6,t);letak('gerai',0,0,4,1);makG(t,0,1.7,{s:1.05,hL:[-.95,1.75+.12*S1(t*3),.95],hR:[.95,1.75+.12*S1(t*3+1),.95],pL:[-.6,0,1],pR:[.6,0,1],mouth:mix(.42,0,k),marah:-.7*k,brow:mix(.8,.9,k),look:[0,mix(.05,-.5,k)],hz:.05*S1(t*1.8)});letak('dl',-1.5,2.28,3.9,.70);letak('dl2',1.5,2.28,3.9,.70);jatuh(1,t,21.08,-.2,2.65,4.7,.62,7,1.2);jatuh(2,t,21.22,1.7,2.95,4.4,.55,7,.6);jatuh(3,t,21.34,-1.7,2.95,4.5,.55,7,1.8);return[mix(1.8,.2,u),mix(5.8,5.5,u),mix(18.6,17.0,u),0,mix(4.4,4.4,u),3,43]},HR({lp:[lw(0,5.2,8.5,0xfff0d8,34,16)]})],
// 6 cuba baju raya
[22.0,27.85,'dalam',null,null,t=>{const u=(t-22)/5.85,k=ss(27.2,27.5,t),p=t<25.2?.55*S1((t-22)*2.4):0;letak('rak',-.2,.02,-9.0,.80);org('S',t,{x:0,z:-3.9,s:1.3,ry:p,hL:[-1.0,1.15+.1*S1(t*3),.35],hR:[1.0,1.15+.1*S1(t*3),.35],mouth:mix(.45,0,k),marah:-.8*k,brow:mix(.6,.9,k),look:[0,mix(.05,-.5,k)],y:.08*Math.abs(S1(t*4.8))*(t<25.2)});jatuh(1,t,27.12,-1.3,.55,-2.2,.62,8,1.3);jatuh(2,t,27.24,1.2,.55,-2.0,.58,8,1.7);jatuh(3,t,27.36,.1,.55,-1.4,.55,8,1.2);return[mix(-1.4,.1,u),mix(5.6,5.4,u),mix(11.6,10.4,u),0,mix(3.8,3.8,u),-3.6,43]},DO()],
// 7 budak mengaji
[27.85,33.1,'surau',null,null,t=>{const u=(t-27.85)/5.25,k=ss(32.5,32.8,t),st=ss(30.1,30.3,t)*(1-ss(31.2,31.4,t));org('A',t,{...duduk,x:0,z:-7.2,s:1.35,hL:[-.55,.95,1.05],hR:[.55,.95,1.05],mouth:k>.5?0:st>.5?.12:cakap(t,5,.35),marah:-.7*k-.3*st,brow:.5+.5*st,look:[0,-.55],hx:.18+.08*k,hz:.05*S1(t*2)});letak('rehal',0,.02,-4.9,.86);jatuh(1,t,32.42,-1.9,.55,-4.6,.58,8,1.3);jatuh(2,t,32.54,1.8,.55,-4.4,.55,8,1.7);return[mix(1.4,.1,u),mix(5.6,5.3,u),mix(7.4,6.4,u),0,mix(3.2,3.2,u),-6.4,43]},SO],
// 8 letak telefon
[33.1,35.95,'dalam',null,null,t=>{const u=(t-33.1)/2.85,d=ss(34.4,35.1,t),x=0,z=-4.4,sk=1.43;org('L',t,{...duduk,x,z,s:1.1,hL:[-.34,mix(1.10,.8,d),mix(1.10,.6,d)],hR:[mix(.34,.85,d),mix(1.10,.62,d),1.10],hx:.16-.1*d,look:[.4*d,-.45],mouth:.05,brow:.2});const a=dunia(x,z,0,sk,[mix(0,1.2,d),mix(.92,.18,d),mix(1.22,1.3,d)]);letak('fon',a[0],a[1],a[2],.72,PI*(1-d),mix(-.55,-1.45,d)).set(1-.85*ss(35,35.2,t));return[mix(-1,.2,u),mix(5.8,5.4,u),mix(8.6,7.8,u),.2,mix(3.5,3.5,u),-4,42]},DO()],
// 9 aduh, penatnya puasa
[35.95,38.85,'dalam',null,null,t=>{const u=(t-35.95)/2.9,w=.5+.5*S1(t*5);org('L',t,{...duduk,x:0,z:-4.4,s:1.1,hR:[mix(.1,.62,w),2.45,.95],pR:[-1,.2,0],hL:[-.55,.65,.7],hx:-.10,hz:.12*S1(t*1.8),marah:-.7,brow:1,blink:.55,mouth:t<36.9?.65*ss(36.2,36.4,t)*(1-ss(36.7,36.9,t)):cakap(t,6,.4)*(t<38.6),lean:.06*S1(t*1.6)});for(let i=1;i<4;i++){const v=(t*.8+i*.33)%1,o=letak('ts'+i,(i-2)*1.35+(i===2?1.9:0),5.3-1.6*v,-2.9,.9*S1(PI*v)+.01)}return[mix(.8,-.1,u),mix(5.0,4.8,u),mix(8.0,7.0,u),0,mix(4.0,4.0,u),-4,42]},DO()],
// 10 jari dia yang penat
[38.85,42.85,'dalam',null,null,t=>{const u=(t-38.85)/4,h=.10*Math.abs(S1(t*6));letak('mejaR',0,.02,-1.2,1);jr(1,t,-1.5,-3.0,1.0,.25,{bib:1,sq:.10+h,mul:.55+.3*Math.abs(S1(t*6)),buka:.45,rz:.12,look:[.2,-.3],hL:[-1.35,.45,.7],hR:[1.2,.75,.95]});jr(2,t,1.5,-3.0,1.0,-.25,{bib:1,sq:.10+.10*Math.abs(S1(t*6+1)),mul:.55+.3*Math.abs(S1(t*6+1)),buka:.45,rz:-.12,look:[-.2,-.3],hR:[1.05,2.45+.12*S1(t*5),.85],hL:[-1.2,.75,.95]});[[-.6,1.18,-1.0],[.5,1.18,-1.1],[0,1.18,-.6]].forEach((p,i)=>taruh(i+1,...p,.36,1.5+.3*i,i*2));for(let i=1;i<5;i++){const v=(t*.9+i*.25)%1,q=i%2?-1:1;letak('ts'+i,q*(1.75+.25*v),4.1-1.0*v+.5*S1(PI*v),-2.0,.9*S1(PI*v)+.01)}return[mix(-1,.2,u),mix(5.2,4.8,u),mix(9.2,8.2,u),0,mix(3.0,3.0,u),-3,43]},DO()],
// 11 di sebelah sana, ada seorang mak cik
[42.85,46.3,'halaman',null,null,t=>{const u=ss(42.85,46.6,t);letak('gerai',2.6,0,4.5,.86,-.18);org('M',t,{x:2.9,z:2.6,ry:-.15,y:.30,s:.95,...pangku,mouth:0,marah:-.5,brow:.8,look:[0,-.5],hx:.12});letak('dl',1.5,2.0,4.5,.62,-.18);letak('dl2',4.0,2.0,4.2,.62,-.18);return[mix(-1,1.8,u),mix(7.4,5.4,u),mix(29,17.6,u),mix(0,2.5,u),mix(6.6,4.3,u),mix(-6,3,u),44]},{sh:[2,3,2,22],bl:[-.20,.52,-1],br:.055,g:t=>({rumah:.9,buka:0,pelita:z=>1}),lp:[lw(2.6,6,6.5,W2,34,22),lw(0,8.5,-8.5,W1,34,34),lw(-7,8,8,0x9a90ff,30,40)]}],
// 12 dari lepas Subuh dia buat kuih
[46.3,49.6,'dalam',null,null,t=>{const u=(t-46.3)/3.3,p=.10*S1(t*6);letak('dapur',-1.2,.02,-9.1).set({t,api:1,wap:1.2,lampu:1});letak('mejaD',.2,.02,-3.6,1);org('M',t,{x:.2,z:-5.9,y:.55,s:1.0,hL:[-.42,1.30+p,1.35],hR:[.42,1.30-p,1.35],pL:[0,-1,0],pR:[0,-1,0],hx:.18,look:[0,-.55],mouth:.18,brow:.3,bow:.08+.05*S1(t*6)});letak('adun',.2,2.0,-3.9,.92).scale.set(.92*(1+.12*S1(t*6)),.92*(1-.14*S1(t*6)),.92*(1+.10*S1(t*6)));letak('dl',-1.75,1.92,-3.2,.52,.1);letak('dl2',2.15,1.92,-3.2,.52,-.1);return[mix(1.6,.2,u),mix(6.6,6.2,u),mix(6.8,5.8,u),.1,mix(4.1,4.1,u),-5,43]},DO({sh:[0,3,-4,14],g:t=>({tikar:0,mundur:1}),lp:[...DP(1),lw(0,7,3,W2,22,26)]})],
// 13 malam tu dia baca komen sorang-sorang
[49.6,53.5,'dalam',null,null,t=>{const u=(t-49.6)/3.9,k=ss(51.2,51.8,t),x=0,z=-4.6;main('M',t,x,z,.0,1.05,{marah:-.8*k,brow:.7+.5*k,mouth:0,blink:t>52.4?mix(1,.0,ss(52.5,52.7,t)):kelip(t,2),hx:.18+.05*k});letak('dl',-1.9,.05,-1.8,.50,.25);letak('dl2',1.9,.05,-1.8,.50,-.25);bl('kM',t,51.1,-1.25,5.95,-4.2,.40);bl('kE',t,51.7,1.45,5.3,-4.0,.38);if(t>52.6){const v=(t-52.6)/1.0,q=dunia(x,z,0,1.26*1.05,[.33,2.05-.75*clamp(v),1.02]);letak('ts1',q[0],q[1],q[2],.8*ss(0,.2,v)*(1-ss(.8,1,v))+.01)}return[mix(1.2,.0,u),mix(5.6,5.2,u),mix(9.2,7.4,u),0,mix(4.0,4.1,u),-4,42]},DO({lp:DN(0,-1.8)})],
// 14 Nabi pesan
[53.5,57.75,'gurun',[3.5,10,-20,0,21,-100,45],[-1.5,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[-.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 15 kata-kata dusta, dan perbuatannya
[57.75,61.35,'gelap',null,null,t=>{const u=(t-57.75)/3.6;letak('telB',0,.02,-4,.86,.10*S1(t*.8)).set(1);for(let i=1;i<=14;i++){const v=((t-57.9)*.42+i/14)%1,a=i*2.4;if(t<57.9)continue;letak('cl'+i,Math.cos(a)*3.0*v,4.4+S1(a)*2.4*v-1.2*v*v,-3.4+6.5*v,.35+.55*v,i,0,t*2+i)}return[mix(-1.4,.4,u),mix(5.0,4.8,u),mix(12.4,11.0,u),0,mix(4.7,4.7,u),-3,44]},{sh:[0,3,0,14],bl:[-.45,.8,-1],br:.06,g:t=>({bara:0}),lp:[lw(0,7,8,0xffb0a0,40,34),lw(-6,4,-3,0xff5a6a,26,24),lw(6,4,-3,0x6a7aff,28,24)]}],
// 16 tinggalkan makan dan minumnya
[61.35,65.3,'dalam',null,null,t=>{const u=(t-61.35)/3.95;letak('jd',0,.06,-1.9,.84);main('L',t,0,-6.0,0,1.05,{mouth:.05,marah:.5,brow:-.3});for(let i=1;i<4;i++){const v=((t-61.35)*.5+i/3)%1;letak('cl'+i,(i-2)*1.5*v,4.2+2.2*v,-3.6,.42*S1(PI*v)+.01,i,0,t*2+i)}return[mix(1.8,-.1,u),mix(8.0,7.6,u),mix(13.0,11.8,u),0,mix(3.7,3.8,u),-4,43]},DO({lp:[...DS(.9)]})],
// 17 dapat cuma lapar
[65.3,69.75,'dalam',null,null,t=>{const u=(t-65.3)/4.45,k=ss(67.9,68.3,t);org('L',t,{...duduk,x:0,z:-4.4,s:1.1,hL:[-.62,.95,1.15],hR:[.62,.95,1.15],hx:.2,look:[0,-.6],mouth:0,marah:-.9*k-.2,brow:.6+.5*k,blink:kelip(t,2)});const q=dunia(0,-4.4,0,1.43,[0,.78,1.42]);letak('kos',q[0],q[1],q[2],1.05,0,.32);return[mix(1.2,0,u),mix(6.6,6.3,u),mix(8.2,6.6,u),0,mix(3.1,3.1,u),-4,42]},DO({lp:[lw(0,9,4,W2,34,40),lw(-5,6,0,0x9a90ff,22,28),lw(5,6,1,0x9ab0ff,18,26)]})],
// 18 jari pun kena puasa
[69.75,73.05,'dalam',null,null,t=>{const u=(t-69.75)/3.3,k=ss(71.4,71.8,t),h=.28*Math.abs(S1((t-71.4)*6))*(t>71.4&&t<72.4);jr(1,t,-1.4,-2.6,1.0,.18,{y:.02+h,topi:1,mul:.35*k,look:[.2,.1],hL:[-1.4,.50,.45],hR:[1.15,2.0+.18*S1(t*7)*k,.6]});jr(2,t,1.4,-2.6,1.0,-.18,{y:.02+h,topi:1,mul:.35*k,look:[-.2,.1],hL:[-1.15,2.0+.18*S1(t*7+1)*k,.6],hR:[1.4,.50,.45]});return[mix(1.2,-.1,u),mix(5.0,4.7,u),mix(9.0,7.9,u),0,mix(3.0,3.0,u),-2.6,43]},DO()],
// 19 sebelum tekan hantar, berhenti
[73.05,75.95,'dalam',null,null,t=>{const u=(t-73.05)/2.9,a=ss(73.4,74.3,t),st=ss(74.42,74.55,t),g1=.05*S1(t*40)*st*(1-ss(74.9,75.2,t));letak('btn',0,.25,-1.6,.74,0,.42).set(.0,.4+.4*S1(t*5));jr(1,t,-1.2+.9*a+g1,-4.4+.4*a,1.05,.05,{topi:1,y:.35+.75*a,rz:-.22*a,mul:.6*st,buka:1+.0*st,look:[.1,-.7],hL:[-1.4,.7+1.4*st,.6],hR:[1.4,.7+1.4*st,.6]});return[mix(1.4,.2,u),mix(7.0,6.6,u),mix(8.6,7.6,u),.1,mix(2.8,2.9,u),-3,43]},DO()],
// 20 kalau orang tu duduk depan kita
[75.95,82.3,'dalam',null,null,t=>{const u=(t-75.95)/6.35,m=ss(78.0,78.5,t),k=ss(79.6,80.1,t);org('L',t,{...duduk,x:-1.75,z:-4.6,ry:mix(.1,.75,m),s:1.0,hL:[-.5,.8,.8],hR:mix(0,1,k)>.5?[.15,2.15,.95]:[.5,.9,.9],marah:-.7*k,brow:.5+.6*k,look:[.6*m,-.4*k],mouth:t>80.4&&t<81.6?.12+.10*Math.abs(S1(t*9)):.02,hx:.14*k});if(m>.01)org('M',t,{...duduk,x:1.75,z:-4.6,ry:-.75,s:1.0*back(m)+.001,...pangku,mouth:.12,brow:.7,look:[-.5,.1]});if(t>80.3){const v=1-.55*ss(80.8,81.8,t);bl('kM2',t,80.35,-1.35,5.75,-4.2,.42*v)}return[mix(.8,-.1,u),mix(5.8,5.4,u),mix(10.6,9.2,u),0,mix(3.9,3.9,u),-4,43]},DO()],
// 21 malam tu dia buka telefon semula
[82.3,85.6,'dalam',null,null,t=>{const u=(t-82.3)/3.3,k=ss(83.6,84.0,t);main('L',t,0,-4.4,0,1.1,{mouth:0,marah:-.5,brow:.7,hx:.14},k);return[mix(-1.2,.1,u),mix(5.8,5.3,u),mix(9.0,7.6,u),0,mix(3.9,4.0,u),-4,42]},DO({lpT:t=>[lw(0,9,5,0x9a90ff,24,46),lw(0,3.6,-1.6,0x9ab8ff,16*ss(83.6,84,t),12),lw(-5,5,2,0xffb860,16,24)]})],
// 22 padam satu, dua, tiga
[85.6,90.75,'dalam',null,null,t=>{const u=(t-85.6)/5.15;letak('telB',0,.02,-3.4,.80).set(1);[['kA',86.25,5.35],['kB',88.05,4.05],['kC',89.72,2.75]].forEach(([n,m,y],i)=>{const v=ss(m,m+.22,t),x=.22*S1(t*50)*ss(m-.15,m,t)*(1-v);if(v<1)letak(n,x*.3,y,-3.0,.50).set(1-v,0);const w=(t-m)/1.0;if(w>0&&w<1)for(let j=0;j<4;j++){const a=j*1.6+i;letak('ht'+(i*4+j+1),Math.cos(a)*2.0*w,y+S1(a)*.9*w+.8*w,-2.4,.32*S1(PI*Math.min(1,w*1.05))+.001,0,0,S1(t*4+j)*.3)}});const T0=[86.25,88.05,89.72],yy=[5.35,4.05,2.75],i=t<87.1?0:t<88.9?1:2,a=Math.max(...T0.map(m=>Math.exp(-(((t-m)/.14)**2))));jr(1,t,1.95,-.8,.62,-.55,{topi:1,y:mix(yy[Math.max(0,i-1)],yy[i],i?ss([0,87.0,88.8][i],[0,87.5,89.3][i],t):1)-1.6,mul:.25,look:[-.6,.1],hL:[-1.55-.45*a,1.45,.5]});return[mix(-1.0,.2,u),mix(4.8,4.6,u),mix(9.6,8.6,u),.1,mix(4.7,4.6,u),-3,44]},DO({lp:[lw(0,9,5,0x9a90ff,34,46),lw(-4,6,3,W2,22,26),lw(4,5,2,0xb0a0ff,18,20)]})],
// 23 tulis yang baru
[90.75,93.3,'dalam',null,null,t=>{const u=(t-90.75)/2.55;const q=main('L',t,0,-4.4,0,1.1,{mouth:.18,marah:0,brow:.5,hx:.10,hL:[-.34,1.10+.06*S1(t*16),1.10],hR:[.34,1.10+.06*S1(t*16+2),1.10]});for(let i=1;i<5;i++){const v=((t-90.9)*.55+i/4)%1;if(t>91.2)letak('ht'+i,(i-2.5)*1.3*(.6+.4*v)+.1*S1(t*3+i),3.0+3.6*v,-6.2,.40*S1(PI*v)+.001,0,0,.2*S1(t*3+i))}return[mix(1.0,.0,u),mix(5.4,5.2,u),mix(7.6,6.8,u),0,mix(4.0,4.1,u),-4,42]},DO({lp:[lw(0,9,5,0xb8a0ff,28,46),lw(0,3.6,-1.6,0xffd0b0,18,12),lw(-5,5,2,0xffb860,24,24)]})],
// 24 mak cik terima komen baharu
[93.3,98.45,'dalam',null,null,t=>{const u=(t-93.3)/5.15,k=ss(94.6,95.4,t),k2=ss(96.6,97.2,t);main('M',t,0,-4.6,0,1.05,{marah:-.5*(1-k),brow:mix(.8,1.1,k),mouth:mix(0,.5,k2)+.1*k,blink:t>97.6?0:kelip(t,1),hx:.16-.16*k2,look:[0,-.45+.3*k2]});letak('dl',-1.9,.05,-1.8,.50,.25);letak('dl2',1.9,.05,-1.8,.50,-.25);for(let i=1;i<6;i++){const v=((t-94.4)*.42+i/5)%1;if(t>94.4)letak('ht'+i,[-2.0,-1.2,1.3,2.1,-1.7][i-1]+.12*S1(t*3+i),2.6+3.9*v,-6.4,.40*S1(PI*v)*k+.001,0,0,.2*S1(t*3+i))}return[mix(-1.0,.1,u),mix(5.6,5.2,u),mix(9.0,7.8,u),0,mix(3.6,3.6,u),-4,42]},DO({lpT:t=>{const k=ss(94.6,97,t);return[lw(0,9,5,0xa890ff,22,46),lw(0,3.6,-1.8,0xffd8b0,mix(12,22,k),12),lw(-5,5,2,0xffb860,mix(14,34,k),26)]}})],
// 25 waktu berbuka, kuih sampai
[98.45,102.3,'dalam',null,null,t=>{const u=(t-98.45)/3.85,d=ss(100.3,101.2,t);letak('jd',0,.06,-1.9,.80);org('L',t,{...duduk,x:0,z:-6.2,s:1.05,hL:[-.78,1.30,1.10],hR:[.78,1.30,1.10],mouth:.5*d+.1,brow:.8,look:[0,-.3]});if(d>.01){const q=dunia(0,-6.2,0,1.36,[0,.85,1.30]);letak('ktk',q[0],mix(q[1]+4,q[1],back(d)),q[2],.62)}org('Y',t,{...duduk,x:-2.75,z:-5.4,ry:.55,hL:[-.4,1.1,.9],hR:[.4,1.1,.9],mouth:.35,brow:.8,look:[.5,.1]});org('D',t,{...duduk,x:2.75,z:-5.4,ry:-.55,s:1.15,...(d>.6?sorak:pangku),mouth:.2+.45*d,brow:.8,look:[-.5,.1]});return[mix(-1.8,.1,u),mix(8.2,7.6,u),mix(14.0,12.6,u),0,mix(3.8,3.9,u),-4,43]},DO({lp:DS(1.05)})],
// 26 nota kecil
[102.3,109.05,'dalam',null,null,t=>{const u=(t-102.3)/6.75,p=back((t-102.75)/.5)*(t>102.75);letak('ktk',0,.05,-1.9,.70);org('L',t,{...duduk,x:0,z:-6.0,s:.95,...dada,mouth:.3,brow:.9,look:[0,.2]});letak('nota',0,mix(2.4,5.45,clamp(p)),-2.9,.62*Math.max(.001,p),.05*S1(t*1.1),0,-.04+.015*S1(t*1.6)).set(ss(103.95,104.7,t),ss(106.3,107.3,t));return[mix(.8,-.1,u),mix(5.8,5.6,u),mix(8.6,7.6,u),0,mix(3.7,3.8,u),-2.4,43]},DO({lp:[lw(0,9,4,W2,36,40),lw(-5,6,2,W1,16,26),lw(5,6,1,W1,16,26)]})],
// 27 buat orang menangis
[109.05,112.75,'dalam',null,null,t=>{const u=(t-109.05)/3.7;org('M',t,{...duduk,x:0,z:-4.6,s:1.08,...pangku,marah:-1,brow:1.2,mouth:0,blink:.5,look:[0,-.5],hx:.14});taruh(1,-1.6,.5,-2.2,.62,1.4,.4);taruh(2,1.5,.5,-2.0,.55,1.7,2);const q0=1.26*1.08;for(let i=1;i<3;i++){const v=((t-109.3)*.55+i*.5)%1,q=dunia(0,-4.6,0,q0,[(i>1?1:-1)*.36,2.0-.9*v,1.02]);letak('ts'+i,...q,.75*S1(PI*Math.min(1,v*1.1))+.01)}return[mix(-.8,0,u),mix(4.9,4.7,u),mix(7.6,6.4,u),0,mix(3.9,4.0,u),-4,42]},DO({lp:[lw(0,9,5,0x8a90ff,28,46),lw(-4,5,1,0x9ab8ff,18,22),lw(5,7,-3,0x8aa0ff,16,30)]})],
// 28 buat orang senyum
[112.75,116.3,'dalam',null,null,t=>{const u=(t-112.75)/3.55,k=ss(113.0,113.6,t);org('M',t,{...duduk,x:0,z:-4.6,s:1.08,...(k>.5?dada:pangku),marah:0,brow:.8,mouth:.55*k,blink:t>115.1?0:kelip(t,1),hz:.07*S1(t*1.8),hx:-.02});letak('dlk',0,.05,-1.9,.60);for(let i=1;i<=8;i++){const v=((t-112.9)*.30+i/8)%1;letak('ht'+i,((i*37)%7-3)*.82+.2*S1(t*1.6+i),1.4+5.4*v,-6.6+(i%2)*.4,(.36+.07*(i%3))*S1(PI*v)*k+.001,0,0,.25*S1(t*2.4+i))}return[mix(.8,0,u),mix(4.9,4.7,u),mix(7.8,6.8,u),0,mix(3.9,4.0,u),-4,42]},DO({lp:DS(1.0)})],
// 29 suruh dia puasa sekali
[116.3,120.55,'dalam',null,null,t=>{const u=(t-116.3)/4.25,a=ss(117.0,117.8,t)*(1-ss(118.5,119.0,t)),s=ss(119.0,119.4,t),q=S1(t*9)*ss(118.55,118.7,t)*(1-ss(119.3,119.5,t));letak('mejaR',0,.02,-.9,.9);if(t<119.5||1)taruh(1,.1,1.32,-.8,.62*(1-ss(119.5,119.8,t))+.001,1.3,.4);jr(1,t,-1.45,-3.0,1.10,mix(.18,.45,a),{topi:1,rz:-.10*a,look:[.5*a,-.5*a],mul:.25*a+.4*s,buka:t>119.6?0:1,hR:[mix(1.4,1.1,a),mix(.6,1.0,a),mix(.5,1.7,a)],hL:[-1.4,.55,.45]});jr(2,t,1.45,-3.0,1.10,-.22+.22*q,{topi:1,look:[-.6*(1-s),0],marah:.5*ss(117.6,118,t)*(1-s),mul:.4*s,buka:t>119.6?0:1,hL:[-1.25,mix(.6,1.5,ss(118.2,118.5,t)*(1-ss(119.4,119.7,t)))+.25*q,.8],hR:[1.4,.55,.45]});return[mix(-1,.1,u),mix(5.2,4.9,u),mix(9.2,8.2,u),0,mix(3.0,3.0,u),-2.6,43]},DO()],
// 30 penutup: taman tanglung belon kata
[120.55,TAMAT+.1,'taman',null,null,t=>{const u=ss(120.55,126.5,t),x0=tx(4);org('L',t,{x:x0-1.7,z:4,ry:.25,s:1,hL:[-.62,1.1,.3],hR:[.9,2.35+.2*S1(t*6),.4],pR:[0,0,1],rR:[0,1,0],mouth:.45,brow:.7});org('M',t,{x:x0+1.7,z:4,ry:-.25,s:1.0,hL:[-.55,1.25,1.05],hR:[.55,1.25,1.05],mouth:.45,brow:.7,blink:kelip(t,2)});const q=dunia(x0+1.7,4,-.25,1.26,[0,1.12,1.45]);letak('dl',...q,.46,-.25);jr(1,t,x0-.42,4.3,.40,.1,{topi:1,mul:.4,y:.12*Math.abs(S1(t*5))});jr(2,t,x0+.42,4.3,.40,-.1,{topi:1,mul:.4,y:.12*Math.abs(S1(t*5+1))});return[x0+mix(1.6,0,u),mix(5.0,5.8,u),mix(19,26,u),x0,mix(5.0,6.6,u),3,46]},{sh:[0,3,4,18],bl:[-.42,.52,-1],br:.05,g:t=>({tl:1}),lp:[lw(0,8,13,W2,46,38),lw(-7,6,4,W1,22,28),lw(7,6,4,W1,22,28),lw(0,8,-14,W1,26,36)]}]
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
[3.69,8.3,[[3.71, "Tuan-tuan, *perut* dia puasa.", 88], [6.46, "*Mulut* dia puasa.", 88]]],
[8.48,11.0,[[8.54, "Tapi *jari* dia,", 92], [9.6, "*tengah berbuka*.", 104]]],
[11.25,15.2,[[11.31, "Pukul *dua petang*.", 92], [13.37, "Dia baring, buka telefon."]],lb2('2:00 PETANG',11.4)],
[15.5,21.95,[[15.58, "Nampak orang *jual kuih*.", 90], [17.86, "Dia *komen*.", 90]],sosial('Mahalnya! Ni kuih ke emas?',18.7,20.9,21.05,'2.1K')],
[22.12,27.8,[[22.18, "Nampak orang cuba *baju raya*.", 84], [24.74, "Dia *komen*.", 90]],sosial('Macam langsir rumah nenek aku',25.6,27.0,27.1,'1.4K')],
[27.98,33.0,[[28.05, "Nampak budak *mengaji*.", 90], [30.18, "Tersangkut sikit."], [31.84, "Dia *komen lagi*.", 90]],sosial('Belajar dulu, baru rakam!',30.7,32.2,32.4,'986')],
[33.33,35.9,[[33.39, "Lepas tu, dia *letak telefon*.", 88]]],
[36.18,38.8,[[36.25, "“Aduh.", 92], [37.61, "*Penatnya puasa.*”", 108]]],
[39.1,42.75,[[39.16, "Penat apa.", 88], [40.84, "*Jari dia* yang penat.", 100]]],
[43.05,46.2,[[43.12, "Tapi, di sebelah sana,"], [44.89, "ada seorang *mak cik*.", 96]]],
[46.5,49.55,[[46.57, "Dari *lepas Subuh*,", 92], [47.8, "dia buat kuih tu.", 86]],lb2('6:30 PAGI',46.6)],
[49.8,53.45,[[49.87, "Malam tu, dia *baca komen*,", 88], [51.95, "*sorang-sorang*.", 104]],lb2('10:40 MALAM',49.9)],
[53.83,57.7,[[53.89, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS RIWAYAT BUKHARI 1903',54.4)],
[57.8,61.3,[[57.85, "Siapa yang tak tinggalkan"], [59.2, "*kata-kata dusta*,", 100], [60.25, "dan perbuatannya,"]],ruj('HADIS RIWAYAT BUKHARI 1903',57.9)],
[61.42,65.2,[[61.48, "Allah *tak berhajat*,", 96], [62.7, "dia tinggalkan"], [63.5, "makan dan minumnya."]],ruj('HADIS RIWAYAT BUKHARI 1903',61.5)],
[65.5,69.65,[[65.56, "Ada orang berpuasa,"], [67.05, "yang dia dapat,"], [68.1, "*cuma lapar*.", 112]],ruj('HADIS RIWAYAT IBNU MAJAH 1690',65.7)],
[69.96,72.95,[[70.02, "Jadi, *jari* pun,", 92], [71.45, "*kena puasa*.", 108]]],
[73.15,75.9,[[73.21, "Sebelum tekan *hantar*,", 90], [74.47, "*berhenti sekejap*.", 100]]],
[76.0,82.2,[[76.08, "*Tanya.*", 96], [77.39, "Kalau orang tu duduk depan kita,"], [79.35, "*sanggup tak*, kita cakap macam ni?", 84]]],
[82.45,85.55,[[82.51, "Malam tu,"], [83.3, "dia buka telefon *semula*.", 90]]],
[85.78,90.7,[[85.85, "Dia padam *satu*.", 88], [87.8, "Padam *dua*.", 88], [89.54, "Padam *tiga*.", 88]]],
[90.92,93.25,[[90.98, "Lepas tu, dia tulis"], [92.5, "*yang baru*.", 108]]],
[93.42,98.35,[[93.48, "“Mak cik, *minta maaf*.", 92], [96.13, "Kuih tu, *ada lagi* tak?”", 92]],baik([['Minta maaf, mak cik.',94.35,1650],['Kuih ada lagi tak?',96.2,1770]])],
[98.6,102.25,[[98.66, "Esoknya, *waktu berbuka*,", 90], [100.5, "kuih tu *sampai*.", 96]]],
[102.4,103.8,[[102.46, "Ada *nota kecil*.", 104]]],
[109.57,112.7,[[109.63, "*Satu komen*,", 96], [110.6, "boleh buat orang *menangis*.", 90]]],
[112.94,116.25,[[113.0, "*Satu komen* juga,", 96], [114.27, "boleh buat orang *senyum*.", 90]]],
[116.44,120.5,[[116.5, "Esok, kalau *jari kita* lapar,", 88], [118.57, "suruh dia *puasa sekali*.", 96]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=122}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(120.75,121.5,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[125.4,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 16',W/2,994,36,9,EM,a(.8));baris('*Puasa Mulut, Puasa Jari*',1086,88,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 16',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t);baris('Taip yang baik,',470,84,a(121.0));baris('*atau simpan saja.*',592,108,a(122.0));hias(660,120,a(122.9));jarak('JUMPA DI EPISOD 17',W/2,724,32,7,KR,a(123.4));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(123.7));jarak('Suara janaan komputer  ·  Hadis: Bukhari 1903, Ibnu Majah 1690',W/2,1846,25,1,KR,a(124.0),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
