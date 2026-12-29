// Chill Ramadan Episod 19 "Tong Sampah Bazar": suara janaan komputer + dunia 3D (bazar petang dan malam, ruang makan, dapur, halaman). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {titis,hatiK} from './jari.js';import {jemaah} from './tarawih.js';import * as P19 from './tong.js';import * as P17 from './raya.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=148,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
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
const KW=Object.values(Q),TG={LR:1.3,H:1.3,G:1.28,NN:1.22,U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const KC=(f)=>{const k=new K();f(k);return k.jadi()};
const PR={tg:P19.tong(),tb2:P19.tong('biru'),gd:P19.geraiD(),mf:P19.murtF(),mb:P19.murtB(),ml:P19.murtL(),ay:P19.ayamP(),ns:P19.nasiB(),ns2:P19.nasiB(),bd:P19.bandung(),bd2:P19.bandung(0xffb060),bg1:P19.begP(),bg2:P19.begP(0x3f7ac8),mk:P19.menaraKuih(),mk2:P19.menaraKuih(),rt:P19.roti(),ak:P19.airK(),pyp:P19.penyapu(),snr:P19.senarai(),pg1:P19.pingganN(),pg2:P19.pingganN(),pg3:P19.pingganN(),bk1:P19.bungkusB(),bk2:P19.bungkusB(),
 jem:jemaah(),kitab:B.rehal(null,1),lt1:P7.lentera(),nur:P9.nur(),jh:P9.juadah(),tmb:B.timbun(),dpr:P15.dapur(),mejaR:MJ(3.6,.95,1.8,0xc98a4e),
 tkr:KC(k=>{k.b(6.4,.06,3.6,0xa8405f,0,0,0,{r:.95});k.b(6.0,.07,3.2,0xf0dcc0,0,.005,0,{r:.95});for(let i=0;i<9;i++)k.b(.22,.08,3.2,i%2?0x3f9a8a:0xe9b04e,-2.6+i*.65,.005,0,{r:.95})}),
 krm:KC(k=>k.a(new T.CapsuleGeometry(.11,.18,6,12),0x5a2a18,0,0,0,{rz:.6,r:.25})),nsk:KC(k=>{for(let i=0;i<9;i++)k.a(new T.CapsuleGeometry(.04,.08,3,6),0xffffff,.09*S1(i*2.4),.03*(i%3),.08*Math.cos(i*2.4),{rx:i,ry:i*2,r:.9})}),
 zz:BK('Zzz…',{warna:0xe6dcff}),kyg:BK('Kenyang…',{warna:0xffe6b0}),krk:BK('Krukkk…',{warna:0xffe6b0,ek:-1}),krk2:BK('Krukkk…',{warna:0xffd8d0}),tkj:BK('Eh, tak jadi?',{warna:0xffe6b0}),erk:BK('Erkkk!',{...KA,ek:-1})};
for(let i=1;i<=3;i++)PR['bt'+i]=BT();PR.ht1=hatiK();for(let i=1;i<=2;i++)PR['ts'+i]=titis();for(let i=1;i<=5;i++){PR['nur'+i]=P9.nur();PR['dn'+i]=P19.daun()}
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>140.6?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// ---- pembantu Episod 19 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(typeof q==='function'?q(t):q,W/2,1836,40,5,EM,k)};
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)];
const DO=(o={})=>({sh:[0,2,-3,14],bl:[.33,.42,-1],br:.07,lp:DS(),...o});
const HM=(rumah=1,o={})=>({sh:[0,3,2,20],bl:[-.20,.52,-1],br:.055,g:t=>({rumah,buka:0,pelita:z=>1}),lp:[lw(0,7,11,W2,40,30),lw(0,8.5,-8.5,W1,34*rumah,34),lw(-7,8,8,0x9a90ff,24,40)],...o});
// bazar petang (matahari rendah) dan bazar malam (tutup)
const BP=(o={})=>({sh:[0,3,0,22],arah:[-.55,.62,.62],bl:[-.10,.115,-1],br:.05,pg:t=>1,si:1.7,hi:1.15,g:t=>({tali:.55,isi:1,senja:1}),fk:.42,lp:[lw(0,8,9,0xffe0b8,34,34),lw(-4,6,-8,W2,30,26),lw(4,6,-20,W2,30,30)],...o});
const BN=(o={})=>({sh:[0,3,1,18],bl:[.17,.40,-1],br:.055,g:t=>({tali:.10,isi:0}),lp:[lw(.5,8.5,6.5,0xffcf90,40,26),lw(-7,8,8,0x8f8aff,30,40),lw(4,7,-14,0x7a88ff,16,40)],...o});
const ramai=(t,z0=-7,z1=-54,n=20,k=1)=>{const L=[];for(let i=0;i<n;i++){const d=i%2?1:-1,q=((i*.618+d*t*.018*(1+.3*(i%3)))%1+1)%1,z=mix(z0,z1,q),sx=i%2?1:-1,e=z0>10?0:1-ss(0,.09,q),x=sx*mix(1.0+(i*7%5)*.62,7.4,e),j=(i*7+(i>>1)*3+(i>>2))%6;L.push([j,x,z,mix(d>0?PI*sx*-1:0,d>0?-sx*PI/2:sx*PI/2,ss(0,.35,e)),(j===2?1.0:1.28)*k*ss(1,.96,q),.08*Math.abs(S1(t*4+i))])}letak('jem',0,0,0).set(L)};
const TS=(t,x,z,s,o={},ry=0,n='tg')=>letak(n,x,0,z,s,ry).set({t,...o});
const lapar={hL:[-.26,1.10,.72],hR:[.26,1.06,.74],pL:[-1,-.3,0],pR:[1,-.3,0],rL:[.5,.2,-1],rR:[-.5,.2,-1]};
const arka=(n,u,a,b,h,s,rz=0)=>{if(u<=0||u>=1)return;const p=letak(n,mix(a[0],b[0],u),mix(a[1],b[1],u)+h*4*u*(1-u),mix(a[2],b[2],u),s,0,0,rz*u);return p};
const mula=(t,m,d)=>clamp((t-m)/d);
// Angah membeli: gerai depan jenis j, penjual pj, barang br terbang ke tangan
const beliS=(t,a,z,j,pj,br,mb,sb=.95,sk=1)=>{const u=(t-a)/(z-a),L=[1.75,-.15],ry=-.42,v=mula(t,mb-.55,.55);ramai(t,-14,-54,14);letak('gd',-.7,0,-4.6,1).set(j);org(pj,t,{x:-1.5,z:-7.3,ry:.12,mouth:.3,brow:.6,hR:[.6,1.75,.9],hL:[-.55,1.35,.8]});org('L',t,{x:L[0],z:L[1],ry,hL:v>=1?[-.42,1.72,.98]:[-.55,1.5,1.0],hR:[.42,1.55,.98],mouth:v>=1?.7:.3,brow:1,look:[-.4,.1],y:v>=1?.22*Math.abs(S1((t-mb)*9))*(1-ss(mb+.3,mb+.6,t)):0});const h=dunia(L[0],L[1],ry,1.3,[0,1.80,1.18]);if(v>0&&v<1)arka(br,v,[-1.2,3.2,-3.6],h,1.5,sb,6.28);else if(v>=1)letak(br,h[0]-.1,h[1]-(sk?.1:0),h[2],sb,.2);return[mix(2.6,1.4,u),mix(5.6,5.3,u),mix(12.6,11.0,u),mix(.4,.35,u),mix(4.2,4.15,u),-2,44]};
const TP2={hL:[-.66,1.12,.86],hR:[.66,1.12,.86],pL:[-1,-.6,0],pR:[1,-.6,0]};
const makan=(t,m)=>{const k=ss(m,m+.28,t)*(1-ss(m+.62,m+.9,t));return k};
const baling=(n,t,m,s,sz=.9)=>arka(n,mula(t,m-.42,.42),[1.35,3.0,2.7],[-1.35,4.3,2.3],1.1,sz,-5);
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk: bazar petang
[0,3.5,'bazar',[3.0,9.4,25,0,8.0,-18,46],[.6,8.4,20,0,7.6,-18,46],t=>{ramai(t,27,-54,30)},BP()],
// 1 semua orang berlapar
[3.5,7.5,'bazar',null,null,t=>{const u=(t-3.5)/4;ramai(t,-10,-54,16);[['A',-2.75,1.4],['I',0,.6],['Y',2.8,1.2]].forEach(([n,x,z],i)=>org(n,t,{x,z,ry:-x*.05,...lapar,mouth:0,marah:-.5,brow:.5,hx:.10+.04*S1(t*2+i),lean:.05*S1(t*1.8+i*2),blink:t>5.4?.55:kelip(t,i),look:[0,-.3]}));bl('krk',t,5.3,-1.55,5.55,1.4,.46,0,{g:.5,h:6.9});bl('krk2',t,5.75,2.35,6.35,1.2,.40,0,{g:.5,h:7.0});return[mix(2.2,.6,u),mix(5.6,5.3,u),mix(18.6,16.8,u),0,mix(4.5,4.5,u),0,43]},BP()],
// 2 kecuali satu: Tong sendawa
[7.5,9.2,'bazar',null,null,t=>{const u=(t-7.5)/1.7,b=ss(8.35,8.5,t)*(1-ss(8.95,9.15,t));ramai(t,-14,-54,12);TS(t,0,2.5,1.25,{gem:1,isi:1,lid:.34+.12*b,buka:b>.4?0:.8,mul:.12+.75*b,brow:.2+.8*b,aL:.55,aR:.55,fL:.7,fR:.7,sq:-.05*b,look:[0,.1]});bl('erk',t,8.38,1.55,5.55,3.6,.32,0,{g:1});return[mix(1.6,.3,u),mix(4.2,4.0,u),mix(13.4,11.4,u),mix(.1,.1,u),mix(3.55,3.45,u),2,42]},BP()],
// 3 nama dia Tong, duduk hujung bazar
[9.2,12.4,'bazar',null,null,t=>{const u=(t-9.2)/3.2;ramai(t,-5,-54,20);TS(t,0,3.6,1.10,{gem:.35,brow:.8,mul:.5*ss(9.7,10,t)*(1-ss(10.6,10.9,t)),buka:kelip(t,1),aR:mix(.3,2.6+.4*S1(t*9),ss(9.6,9.9,t)*(1-ss(11.4,11.8,t))),aL:.3,look:[0,0]});return[mix(-.8,1.6,u),mix(4.6,6.8,u),mix(14.5,21.5,u),mix(0,0,u),mix(3.6,4.9,u),mix(2,-4,u),44]},BP()],
// 4 pukul lima petang, Angah sampai
[12.4,14.8,'bazar',null,null,t=>{const u=(t-12.4)/2.4,z=mix(-6,1.5,u);ramai(t,-12,-54,18);org('L',t,{x:.2,z,ry:.05,...jalan(t,6.2),mouth:.35,brow:.8});TS(t,-2.75,3.0,.92,{gem:.35,look:[.8,.1],hy:.45,brow:.8,mul:0,buka:kelip(t,2)});return[mix(1.8,.6,u),mix(5.2,5.0,u),mix(17.5,17.0,u),mix(0,-.6,u),mix(4.5,4.4,u),0,44]},BP()],
// 5 perut dia kosong
[14.8,16.2,'bazar',null,null,t=>{const u=(t-14.8)/1.4;ramai(t,-12,-54,14);org('L',t,{x:0,z:2.4,...lapar,mouth:0,marah:-.55,brow:.9,look:[0,-.7],hx:.18,sq:.02*S1(t*26)*ss(15.1,15.2,t)});bl('krk',t,15.2,1.10,2.55,3.9,.36,0,{g:.8});return[mix(1.4,.5,u),mix(4.4,4.2,u),mix(11.8,10.6,u),mix(.3,.3,u),mix(3.7,3.6,u),2.4,42]},BP()],
// 6 mata dia, lapar
[16.2,18.1,'bazar',null,null,t=>{const u=(t-16.2)/1.9,k=back(ss(16.6,17.2,t));ramai(t,-14,-54,10);org('L',t,{x:0,z:2.4,hL:[-.62,1.55,.8],hR:[.62,1.55,.8],mouth:.5,brow:1.6,blink:1,look:[.7*S1(t*4.2),.35*Math.cos(t*4.2)],hx:-.04});['ay','ml','bd','ns'].forEach((n,i)=>{const a=t*1.5+i*PI/2,x=2.35*S1(a),z=2.4+1.7*Math.cos(a);letak(n,x*k,[2.5,3.6,4.8,2.9][i]+.15*S1(t*3+i),z,[.62,.72,.95,.80][i]*k+.001,a*.6,i===1?.9:0)});for(let i=1;i<=3;i++)letak('bt'+i,[-2.2,2.3,1.4][i-1],[5.4,5.1,2.0][i-1],1.6,.20*k*(.8+.3*S1(t*6+i*2))+.001,0,0,t+i);return[mix(.9,.0,u),mix(5.0,4.9,u),mix(11.0,8.9,u),0,mix(3.95,4.0,u),2.4,42]},BP()],
// 7 ayam percik, beli
[18.1,19.75,'bazar',null,null,t=>beliS(t,18.1,19.75,'ayam','A','ay',19.32,.80,0),BP({lp:[lw(0,8,8,0xffe0b8,26,30),lw(-.7,5.2,-3,W2,9,16),lw(4,6,-20,W2,30,30)]})],
// 8 murtabak, beli
[19.75,21.25,'bazar',null,null,t=>beliS(t,19.75,21.25,'murtabak','Y','ml',20.83,.85),BP({lp:[lw(0,8,8,0xffe0b8,26,30),lw(-.7,5.2,-3,W2,9,16),lw(4,6,-20,W2,30,30)]})],
// 9 kuih lima dua ringgit, dia ambil dua puluh
[21.25,24.6,'bazar',null,null,t=>{const c=beliS(t,21.25,24.6,'kuih','I','xx',99);const n=Math.floor(ss(22.9,24.15,t)*3.99)+(t>21.9?1:0),h=dunia(1.75,-.15,-.42,1.3,[0,1.16,1.16]);if(n>0)letak('mk',h[0],h[1],h[2],.62,-.42).set(t,Math.min(4,n),.5);return c},BP({lp:[lw(0,8,8,0xffe0b8,26,30),lw(-.7,5.2,-3,W2,9,16),lw(4,6,-20,W2,30,30)]})],
// 10 tangan dah penuh, bandung gantung kat telinga
[24.6,28.5,'bazar',null,null,t=>{const u=(t-24.6)/3.9,z=2.0,hz=.05*S1(t*3.4),e=[back(ss(27.05,27.35,t)),back(ss(27.6,27.9,t))];ramai(t,-12,-54,16);org('L',t,{x:0,z,...TP2,mouth:t>27?.45:.12,marah:t<26?-.35:0,brow:1,look:[t>27?.9*S1(t*5):0,t>27?0:-.4],hz,lean:.03*S1(t*3.4),y:0});const h=dunia(0,z,0,1.3,[0,1.06,1.16]);letak('mk',h[0],h[1]-.10,h[2],.60).set(t,3,.9);for(const q of[-1,1]){const w=dunia(0,z,0,1.3,[q*.74,1.12,.74]);letak(q<0?'bg1':'bg2',w[0],w[1],w[2],.92,q*.3,.04*S1(t*3+q),.07*S1(t*3.4+q))}for(const[q,i]of[[-1,0],[1,1]]){if(e[i]<=0)continue;const w=dunia(0,z,0,1.3,[q*.93,2.58,.04]);letak(q<0?'bd':'bd2',w[0],w[1]+(1-e[i])*1.2,w[2],1.02*Math.min(1,e[i]+.2),0,0,.16*S1(t*4+q)+hz)}return[mix(1.4,.2,u),mix(5.0,4.7,u),mix(13.2,11.4,u),0,mix(3.7,3.75,u),2,43]},BP()],
// 11 azan: kurma, air, tiga suap
[28.5,33.45,'dalam',null,null,t=>{const u=(t-28.5)/4.95,a=makan(t,30.05),b=makan(t,31.3),c=Math.max(makan(t,32.2),makan(t,32.62)),k=Math.max(a,b,c),h=[mix(.52,.10,k),mix(1.15,1.92,k),mix(1.0,1.02,k)];letak('jh',0,.03,-2.7,.92);org('L',t,{...duduk,x:0,z:-6.0,s:1.05,hL:[-.55,1.05,.85],hR:h,mouth:k>.5?.5:.06,brow:.7,blink:k>.6?0:1,look:[0,-.4],hx:.05});const q=dunia(0,-6.0,0,1.365,h),n=a>.05?'krm':b>.05?'ak':c>.05?'nsk':0;if(n)letak(n,q[0],q[1]-.62+(b>.05?-.1:.08),q[2]+.15,b>.05?.52:1.0,0,b>.05?-.5*k:0);return[mix(1.6,.2,u),mix(7.4,6.9,u),mix(9.6,7.4,u),0,mix(3.5,3.5,u),-4.4,43]},DO()],
// 12 kenyang
[33.45,34.4,'dalam',null,null,t=>{const u=(t-33.45)/.95;letak('jh',0,.03,-2.7,.92);org('L',t,{...duduk,x:0,z:-6.0,s:1.05,...lapar,hL:[-.36,1.05,.80],hR:[.36,1.05,.80],blink:0,mouth:.12,brow:.4,hx:-.16,sq:-.03,lean:.05});bl('kyg',t,33.6,1.15,5.35,-5.0,.36,0,{});return[mix(.6,.3,u),mix(5.6,5.5,u),mix(3.6,3.0,u),mix(.2,.2,u),mix(3.6,3.6,u),-6,42]},DO()],
// 13 meja masih penuh
[34.4,36.3,'dalam',null,null,t=>{const u=(t-34.4)/1.9;letak('jh',0,.03,-2.7,1.0);letak('tmb',0,.12,-6.2,.62,PI);return[mix(2.6,.4,u),mix(9.6,10.4,u),mix(4.6,3.4,u),0,mix(1.6,1.2,u),-3.4,44]},DO()],
// 14 pukul sebelas malam, tapak kaki
[36.3,39.8,'bazar',null,null,t=>{const u=(t-36.3)/3.5,k=ss(38.55,38.7,t);TS(t,0,2.8,1.2,{gem:.55,buka:k,mul:.04,marah:-.3*k,brow:1.2*k,look:[-.9*k*S1((t-38.6)*3),.1],hy:.4*k*S1((t-38.6)*3),hz:.05*(1-k),aL:.3,aR:.3,sq:.02*S1(t*1.8)*(1-k)});bl('zz',t,36.6,1.75,5.55,2.6,.44,0,{h:38.3});return[mix(2.4,.5,u),mix(5.2,4.5,u),mix(16.5,12.4,u),0,mix(4.2,3.6,u),mix(0,2,u),43]},BN()],
// 15 alamak, dia datang lagi
[39.8,41.8,'bazar',null,null,t=>{const u=(t-39.8)/2,z=mix(-12,-4.0,u);org('L',t,{x:1.9,z,ry:-.05,...jalan(t,5.4),hL:[-.72,.95,.35],hR:[.72,.95,.35],mouth:.2,brow:.4});beg2('bg1',1.9,z,-.05,1.3,-1.18,.55,.85);beg2('bg2',1.9,z,-.05,1.3,1.18,.55,.85);TS(t,-.9,3.4,1.15,{gem:.55,buka:1,mul:t<40.5?.75:.15,mm:.5,marah:-.8,brow:1.6,look:[.6,.2],goyang:.02,aL:2.3,aR:2.3});return[mix(-.4,-.1,u),mix(4.4,4.3,u),mix(13.0,11.8,u),mix(.2,.2,u),mix(3.7,3.7,u),1,43]},BN({lp:[lw(.5,8.5,7.5,0xffcf90,40,26),lw(-7,8,8,0x8f8aff,30,40),lw(1.9,6.5,-3,0xffb870,26,16)]})],
// 16 masuk, masuk, masuk
[41.8,47.2,'bazar',null,null,t=>{const u=(t-41.8)/5.4,M=[42.95,44.38,46.58],p=M.map(m=>ss(m,m+.22,t)),hit=M.reduce((s,m)=>s+(t>m?Math.exp(-(t-m)*5)*S1((t-m)*18):0),0),thr=M.reduce((s,m)=>Math.max(s,ss(m-.75,m-.45,t)*(1-ss(m-.42,m-.25,t))),0);TS(t,-1.6,2.4,1.15,{gem:.50+.16*p[0]+.16*p[1]+.18*p[2],isi:.55*p[0]+.2*p[1]+.25*p[2],lid:.95,buka:hit>.1?0:1,mul:.45,mm:.5,marah:-.7,brow:1.2,look:[.6,.5],sq:.09*hit,aL:1.5,aR:1.3,hy:.28});org('L',t,{x:2.35,z:2.0,ry:-PI/2+.55,hL:[-.42,mix(1.35,2.25,thr),mix(1.05,.55,thr)],hR:[.42,mix(1.35,2.3,thr),mix(1.05,.55,thr)],mouth:.1,brow:.2,lean:0,blink:.75});baling('ay',t,M[0],0,.95);baling('ml',t,M[1],0,.95);baling('mk2',t,M[2],0,.62);return[mix(1.8,.8,u),mix(5.6,5.3,u),mix(18.2,16.6,u),mix(.35,.3,u),mix(4.3,4.3,u),1.6,43]},BN()],
// 17 Tong dah tak larat. Aku pun nak puasa
[47.2,50.65,'bazar',null,null,t=>{const u=(t-47.2)/3.45,c=t>48.7&&t<50.3,k=ss(48.5,48.8,t);TS(t,0,2.8,1.22,{gem:1,isi:1,lid:.42,buka:k>.5?kelip(t,0):.5,mul:c?cakap(t,6,.42):.03,mm:c?.5:-.7,marah:-.6,brow:.5+.6*k,look:[0,mix(-.4,.15,k)],aL:.5,aR:.5,fL:.8,fR:.8,sq:.018*S1(t*5)*(1-k),hz:.03*S1(t*1.7)});for(let i=1;i<3;i++){const v=((t-47.2)*.7+i*.5)%1;letak('ts'+i,(i>1?1.05:-1.05),4.0-1.4*v,3.9,.95*S1(PI*v)*(1-k)+.005)}return[mix(1.6,.2,u),mix(4.5,4.3,u),mix(13.0,10.6,u),0,mix(3.55,3.5,u),2.6,42]},BN()],
// 18 Pak Din datang
[50.65,53.1,'bazar',null,null,t=>{const u=(t-50.65)/2.45,z=mix(-7,1.4,u);org('PD',t,{x:.4,z,ry:.05,...jalan(t,4.0),hR:[.72,1.25,.62],mouth:0,brow:.2,hx:.06});const q=dunia(.4,z,.05,1.3,[.74,0,.68]);letak('pyp',q[0],.18+.09*Math.abs(S1(t*4)),q[2],.98,0,0,-.10);TS(t,-3.1,2.6,1.0,{gem:1,isi:1,lid:.4,hy:.5,look:[.8,.2],marah:-.3,brow:.8,aL:.5,aR:.5,fL:.7,fR:.7,buka:kelip(t,1)});return[mix(1.8,.8,u),mix(5.2,5.0,u),mix(18.0,17.0,u),mix(-.3,-.5,u),mix(4.4,4.4,u),0,43]},BN({lp:[lw(.5,8.5,7,0xffcf90,42,26),lw(-7,8,8,0x8f8aff,30,40),lw(1.5,7,-5,0xffb870,24,18)]})],
// 19 dia yang sapu bazar ni hari-hari
[53.1,56.0,'bazar',null,null,t=>{const u=(t-53.1)/2.9,w=S1(t*4.4);org('PD',t,{x:-.4,z:1.6,ry:.55,hL:[-.10+.22*w,1.45,.95],hR:[.30+.30*w,1.05,1.05],bow:.14,mouth:0,brow:.1,look:[.2,-.7],hx:.18});const q=dunia(-.4,1.6,.55,1.3,[.28+.34*w,0,1.30]);letak('pyp',q[0],.05,q[2],.98,.55,-.20,-.30*w);for(let i=1;i<=5;i++){const v=((t*.55+i*.21)%1);letak('dn'+i,q[0]+.5+2.6*v+.3*S1(i*3),.10+.55*S1(PI*v)*(i%2?1:.5),q[2]+.4-.5*(i%3)+.6*v,1.0*S1(PI*Math.min(1,v+.15))+.01,i*2+t*3,t*4+i)}return[mix(2.6,1.4,u),mix(5.0,4.8,u),mix(14.6,13.2,u),mix(.35,.35,u),mix(3.6,3.6,u),1.8,43]},BN({pg:t=>.35})],
// 20 berbuka dengan roti kosong
[56.0,58.95,'bazar',null,null,t=>{const u=(t-56)/2.95,k=makan(t,57.6);letak('tkr',-.1,.02,2.4,1);org('PD',t,{...duduk,x:0,z:1.6,ry:.1,hL:[-.24,mix(1.16,1.82,k),1.02],hR:[.24,mix(1.16,1.82,k),1.02],mouth:k>.5?.35:.03,brow:.3,blink:k>.6?0:1,look:[0,-.5],hx:.10});const q=dunia(0,1.6,.1,1.3,[0,mix(1.16,1.82,k),1.18]);letak('rt',q[0],q[1]-.68,q[2]+.05,.62);letak('ak',1.75,.05,3.0,.85);TS(t,-3.0,1.2,.95,{gem:.4,hy:.5,look:[.8,-.3],marah:-.3,brow:.6,buka:kelip(t,1)});return[mix(1.8,.6,u),mix(4.8,4.6,u),mix(13.4,11.8,u),mix(-.2,-.3,u),mix(3.0,3.0,u),1.6,43]},BN({pg:t=>.55,g:t=>({tali:.5,isi:0})})],
// 21 dia buka penutup Tong
[58.95,61.05,'bazar',null,null,t=>{const u=(t-58.95)/2.1,k=ss(59.6,60.35,t);TS(t,-1.4,2.4,1.08,{gem:1,isi:.75,lid:mix(.12,.98,k),buka:1,mul:.03,marah:-.35,brow:.8,look:[.6,.5],aL:.4,aR:.4,hy:.25});org('PD',t,{x:2.3,z:2.2,ry:-PI/2+.55,hL:[-.40,mix(1.75,2.35,k),mix(1.18,1.08,k)],hR:[.45,1.2,.8],mouth:0,brow:.7,look:[0,-.3],hx:.10});return[mix(1.6,.9,u),mix(5.6,5.4,u),mix(17.6,16.2,u),mix(.35,.35,u),mix(4.3,4.2,u),1.6,43]},BN()],
// 22 murtabak masih berbungkus, masih elok
[61.05,65.05,'bazar',null,null,t=>{const u=(t-61.05)/4,k=ss(61.7,62.6,t);TS(t,0,1.4,1.2,{gem:1,isi:.45,lid:1,buka:1,brow:.9,look:[0,.9],mul:.03,mm:-.6});letak('mb',0,3.62,1.55,1.06,.35*S1(u*1.2)-.2,.35).set(.4+.6*k);return[mix(1.3,.3,u),mix(9.4,8.6,u),mix(9.8,8.6,u),0,mix(4.05,3.95,u),1.2,43]},BN({lp:[lw(.5,9,5.5,0xffd8a0,46,24),lw(-7,8,8,0x8f8aff,26,40),lw(0,7,0,0xffc070,20,14)]})],
// 23 Pak Din tak marah, dia pegang lama
[65.05,68.85,'bazar',null,null,t=>{const u=(t-65.05)/3.8;org('PD',t,{x:.55,z:2.0,ry:-.08,hL:[-.52,1.22,1.05],hR:[.52,1.22,1.05],pL:[-1,-.5,0],pR:[1,-.5,0],mouth:0,marah:-.2,brow:.7,look:[0,-.8],hx:.20});const q=dunia(.55,2.0,-.08,1.3,[0,1.18,1.22]);letak('mb',q[0],q[1]-.05,q[2],.66,-.08,.28).set(.55);TS(t,-2.75,1.8,.98,{gem:1,isi:.75,lid:.4,hy:.5,look:[.8,.5],marah:-.5,brow:1,buka:kelip(t,1)});return[mix(1.4,.4,u),mix(5.0,4.8,u),mix(13.6,11.6,u),mix(-.3,-.1,u),mix(3.8,3.8,u),1.8,42]},BN()],
// 24 kesian rezeki ni
[68.85,73.2,'bazar',null,null,t=>{const u=(t-68.85)/4.35,c=(t>69&&t<70.35)||(t>70.8&&t<72.75);org('PD',t,{x:0,z:2.0,ry:-.10,hL:[-.52,1.30,1.05],hR:[.52,1.30,1.05],pL:[-1,-.5,0],pR:[1,-.5,0],mouth:c?cakap(t,5,.30):.0,marah:c?0:-.35,brow:.9,look:[0,-.6],hx:.13,blink:t>72.8?0:kelip(t,1)});const q=dunia(0,2.0,-.10,1.3,[0,1.22,1.20]);letak('mb',q[0],q[1]-.05,q[2],.66,-.10,.3).set(.2);return[mix(-1.1,-.1,u),mix(4.8,4.6,u),mix(10.2,8.8,u),0,mix(3.1,3.05,u),2,41]},BN({lp:[lw(1.5,8.5,6.5,0xffcf90,24,26),lw(-7,8,8,0x8f8aff,24,40),lw(4,7,-14,0x7a88ff,16,40)]})],
// 25 Angah nampak dari jauh
[73.2,75.45,'bazar',null,null,t=>{const u=(t-73.2)/2.25;org('L',t,{x:1.5,z:-7.0,ry:-.12,hL:[-.66,.86,.3],hR:[.66,.95,.35],mouth:0,marah:-.4,brow:1,blink:1,look:[-.3,-.1]});beg2('bg1',1.5,-7.0,-.12,1.3,1.10,.42,.85);org('PD',t,{x:-1.9,z:4.2,ry:PI-.25,hx:.16,hL:[-.5,1.22,1.0],hR:[.5,1.22,1.0]});TS(t,-4.6,2.4,1.0,{gem:1,isi:.8,lid:.4,hy:2.6});return[mix(.6,.9,u),mix(5.4,5.2,u),mix(14.2,12.6,u),mix(.4,.7,u),mix(4.2,4.1,u),-5,40]},BN({lp:[lw(-1,8.5,8,0xffcf90,24,26),lw(-7,8,8,0x8f8aff,26,40),lw(2.5,7.5,-3.5,0xffc890,44,18)]})],
// 26 ada satu lagi plastik
[75.45,78.65,'bazar',null,null,t=>{const u=(t-75.45)/3.2,k=ss(76.8,77.4,t);org('L',t,{x:0,z:1.8,ry:-.06,hL:[-.62,.86,.25],hR:[mix(.66,.56,k),mix(.95,1.52,k),mix(.45,.95,k)],mouth:0,marah:-.6,brow:1,look:[mix(-.4,.35,k),mix(0,-.8,k)],hx:mix(.04,.2,k),blink:t>78.2?0:1});const q=dunia(0,1.8,-.06,1.3,[mix(.66,.56,k),mix(.95,1.52,k),mix(.45,.95,k)]);letak('bg1',q[0],q[1]-.10,q[2]+.05,.95,.2,0,.05*S1(t*2.4));return[mix(-1.0,.2,u),mix(4.8,4.5,u),mix(11.6,10.0,u),mix(.2,.25,u),mix(3.5,3.4,u),1.8,42]},BN()],
// 27 Allah pesan: makan, minum, jangan berlebihan
[78.65,84.3,'dalam',null,null,t=>{const u=(t-78.65)/5.65;letak('mejaR',0,.02,-3.8,.95);letak('kitab',0,.90,-3.7,1.0,0,.12);letak('nur',.75,3.2,-3.5,.18).set(t,.8*ss(79,79.6,t),.4);letak('lt1',-2.7,.03,-4.4,.62).set(1);return[mix(-1.0,-.1,u),mix(6.9,6.5,u),mix(3.6,2.3,u),0,mix(3.35,3.3,u),-3.8,42]},DO({lp:[lw(-1.0,5.6,-1.2,0xffc880,32,16),lw(2,9,4,W2,20,34)]})],
// 28 Nabi pesan
[84.3,87.95,'gurun',[3.5,10,-20,0,21,-100,45],[-1.5,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 29 makanan dua orang cukup untuk tiga
[87.95,91.25,'dalam',null,null,t=>{const u=(t-87.95)/3.3,k=ss(89.75,90.4,t);letak('tkr',0,.02,-2.6,1.45);[['A',-2.5,1],['N',0,0],['S',2.5,1]].forEach(([n,x,p],i)=>org(n,t,{...duduk,x,z:-4.8,ry:-x*.05,s:1.12,hL:[-.4,1.0,.85],hR:[.4,1.0,.85],mouth:p?mix(.1,.45,k):mix(0,.6,k),marah:p?0:mix(-.5,0,k),brow:p?.5:1,look:p?[-x*.25*(1-k),-.2]:[0,-.6*(1-k)],blink:kelip(t,i)}));letak('pg1',-2.5,.08,-2.5,.86).set(mix(1,.70,k));letak('pg2',0,.08,-2.5,.86).set(.70*k);letak('pg3',2.5,.08,-2.5,.86).set(mix(1,.70,k));for(let i=1;i<=4;i++){const v=mula(t,89.55+i*.06,.6);if(v>0&&v<1){const q=i%2?-1:1;nurI(i,t,mix(q*2.75,0,v),.7+1.3*4*v*(1-v)*.5,-2.4,.8,.13,.3)}}return[mix(1.4,.2,u),mix(7.4,7.0,u),mix(11.4,10.4,u),0,mix(3.6,3.6,u),-3.8,45]},DO()],
// 30 yang lebih kat meja kita
[91.25,95.1,'dalam',null,null,t=>{const u=(t-91.25)/3.85,k=ss(93.2,94.2,t);letak('jh',0,.03,-2.7,.92);org('L',t,{...duduk,x:0,z:-6.0,s:1.05,...pangku,mouth:0,marah:-.35,brow:.8,look:[.6*S1(t*1.3),-.7],hx:.14,blink:kelip(t,1)});for(let i=1;i<=4;i++)nurI(i,t,[-2.6,2.6,-1.4,1.5][i-1],[1.3,1.3,1.6,1.5][i-1]+.15*S1(t*1.6+i),[-1.5,-1.5,-3.4,-3.3][i-1],.8*k,.15,.4);return[mix(-1.4,.1,u),mix(8.0,7.4,u),mix(8.8,6.6,u),0,mix(3.4,3.3,u),-4.2,43]},DO({lp:[lw(0,9,2,W2,24,34),lw(-3,4,-1,0xffb860,20,14),lw(0,9,-7,0x9a90ff,14,24)]})],
// 31 itu bahagian orang
[95.1,98.45,'halaman',null,null,t=>{const u=(t-95.1)/3.35;[['NN',-2.7,0],['PD',0,1],['N',2.7,2]].forEach(([n,x,i])=>{const k=ss(96.6+i*.22,97.2+i*.22,t);org(n,t,{...duduk,x,z:3.4,ry:-x*.05,s:n==='N'?1.15:1.0,...pangku,mouth:.05+.12*k,marah:-.35*(1-k),brow:.6+.4*k,look:[0,-.6*(1-k)],blink:kelip(t,i)});letak('pg'+(i+1),x,.05,5.5,.80).set(back(k)*.95);nurI(i+1,t,x,mix(5.0,1.4,k),5.4,S1(PI*k),.2,.5)});return[mix(-1.4,0,u),mix(6.0,5.8,u),mix(21.4,20.4,u),0,mix(4.0,4.0,u),3.4,43]},HM(.35,{lp:[lw(0,7,11,W2,38,30),lw(0,8.5,-8.5,W1,14,34),lw(-7,9,8,0x9a90ff,26,40)]})],
// 32 esoknya, Angah datang lagi
[98.45,101.75,'bazar',null,null,t=>{const u=(t-98.45)/3.3,z=mix(-7,1.4,u);ramai(t,-12,-54,18);org('L',t,{x:.9,z,ry:-.05,...jalan(t,5.6),mouth:.2,brow:.6});TS(t,-2.5,3.0,1.0,{gem:.45,look:[.8,.1],hy:.45,brow:1.2,marah:-.6,mul:.04,goyang:t>101?.012:0,aL:.5,aR:.5,fL:.6,fR:.6,buka:1});return[mix(1.9,.5,u),mix(5.2,5.0,u),mix(18.0,17.2,u),mix(0,-.4,u),mix(4.5,4.4,u),0,44]},BP()],
// 33 dia bawa senarai
[101.75,104.3,'bazar',null,null,t=>{const u=(t-101.75)/2.55,n=ss(102.9,104.0,t)*3,k=back(ss(101.8,102.3,t));ramai(t,-12,-54,12);org('L',t,{x:-1.45,z:1.2,ry:.25,hL:[-.3,1.35,.95],hR:[.98,1.55,.80],mouth:.4,brow:1,look:[.6,.1],blink:kelip(t,2)});letak('snr',1.25,2.80,2.4,.64*k+.001,-.14,0,.03*S1(t*2)).set(n);return[mix(.9,.3,u),mix(4.9,4.8,u),mix(12.6,11.4,u),mix(.2,.2,u),mix(3.85,3.8,u),1.4,42]},BP()],
// 34 murtabak lambai
[104.3,106.75,'bazar',null,null,t=>{const u=(t-104.3)/2.45,k=ss(105.6,105.9,t);ramai(t,-14,-54,12);letak('gd',-.7,0,-4.6,1).set('murtabak',0);letak('mf',-1.15,2.18+.10*Math.abs(S1(t*6)),-4.3,1.0,.20).set({t,mul:.6,brow:1,aR:2.4+.45*S1(t*10),aL:.6,buka:kelip(t,1),look:[.6,0]});org('L',t,{x:1.9,z:-.6,ry:mix(-.2,-1.05,ss(104.6,105.2,t)),hL:[-.6,.9,.2],hR:[mix(.6,.80,k),mix(.9,2.45,k),mix(.2,.50,k)+.30*S1(t*10)*k],mouth:.35,brow:.8,look:[-.4,0]});return[mix(1.4,.9,u),mix(5.4,5.2,u),mix(11.6,10.4,u),mix(.35,.3,u),mix(4.1,4.1,u),-2,44]},BP({lp:[lw(0,8,8,0xffe0b8,26,30),lw(-.7,5.2,-3,W2,10,16),lw(4,6,-20,W2,30,30)]})],
// 35 dia jalan terus
[106.75,108.35,'bazar',null,null,t=>{const u=(t-106.75)/1.6,x=mix(1.2,5.2,u);ramai(t,-14,-54,12);letak('gd',-.7,0,-4.6,1).set('murtabak',0);letak('mf',-1.15,2.18,-4.3,1.0,.30).set({t,mul:.03,marah:-.7,brow:1,aR:mix(2.4,.5,ss(106.9,107.6,t)),aL:.3,look:[1,0],sq:.04*ss(107,107.6,t),hy:.35});org('L',t,{x,z:.2,ry:PI/2-.25,...jalan(t,7),mouth:.3,brow:.6});bl('tkj',t,107.1,-.75,4.35,-2.4,.36,0,{});return[mix(1.0,.9,u),mix(5.2,5.1,u),mix(10.6,10.0,u),mix(.3,.3,u),mix(4.1,4.1,u),-2,44]},BP({lp:[lw(0,8,8,0xffe0b8,26,30),lw(-.7,5.2,-3,W2,10,16),lw(4,6,-20,W2,30,30)]})],
// 36 nasi dua bungkus, satu bukan untuk dia
[108.35,114.0,'bazar',null,null,t=>{const u=(t-108.35)/5.65,a=ss(110.2,110.6,t)*(1-ss(111.4,111.7,t)),b=ss(111.6,112.0,t),k=back(ss(109.0,109.4,t)),z=.6;ramai(t,-14,-54,12);letak('gd',-.2,0,-4.6,1).set('nasi');org('I',t,{x:-1.7,z:-7.3,ry:.15,mouth:.3,brow:.6});const hl=[-.62,mix(1.25,1.75,a),.98],hr=[.62,mix(1.25,1.78,b),.98];org('L',t,{x:.3,z,ry:0,hL:hl,hR:hr,pL:[-1,-.6,0],pR:[1,-.6,0],mouth:.35+.2*b,brow:.8,look:[a>.3?-.8:b>.3?.8:0,-.3],blink:t>113.3?0:1});const p=dunia(.3,z,0,1.3,hl),q=dunia(.3,z,0,1.3,hr);letak('ns',p[0],p[1]+.12,p[2]+.1,.68*k+.001,.3);letak('ns2',q[0],q[1]+.12,q[2]+.1,.68*k+.001,-.3);if(b>.05){letak('nur',q[0],q[1]+.7,q[2]-.5,.42).set(t,.7*b,.4);letak('ht1',q[0]+.55,q[1]+1.55+.1*S1(t*3),q[2],.30*back(ss(112.6,113,t))+.001,0,0,.1*S1(t*3))}return[mix(1.6,.5,u),mix(5.2,4.9,u),mix(13.4,10.8,u),mix(.3,.35,u),mix(4.0,3.9,u),0,43]},BP({lp:[lw(0,8,8,0xffe0b8,26,30),lw(-.7,5.2,-3,W2,9,16),lw(4,6,-20,W2,30,30)]})],
// 37 azan, Pak Din buka bungkusan
[114.0,116.75,'bazar',null,null,t=>{const u=(t-114)/2.75,k=ss(115.5,116.0,t);letak('tkr',0,.02,2.6,1.1);org('PD',t,{...duduk,x:0,z:1.6,hL:[mix(-.3,-.75,k),1.02,1.12],hR:[mix(.3,.75,k),1.02,1.12],mouth:.05+.35*k,brow:.6+.6*k,marah:0,look:[0,-.7],hx:.14});if(k<.5)letak('ns',0,.12,3.6,.98,0);else letak('bk1',0,.10,3.6,.92*back(k),0).set(1);for(let i=1;i<=3;i++){const v=((t-115.7)*.6+i*.33)%1;if(k>.6)nurI(i,t,(i-2)*.5,.9+1.3*v,3.5,.5*S1(PI*v),.10,.2)}TS(t,-3.1,1.2,.95,{gem:.4,hy:.5,look:[.8,-.2],brow:.9,mul:.2*k,buka:kelip(t,1)});return[mix(1.4,.4,u),mix(5.8,5.6,u),mix(12.6,11.2,u),mix(-.2,-.25,u),mix(3.0,3.0,u),1.8,43]},BN({pg:t=>.55,g:t=>({tali:.8,isi:0})})],
// 38 Angah duduk sebelah
[116.75,118.3,'bazar',null,null,t=>{const u=(t-116.75)/1.55;letak('tkr',0,.02,2.6,1.35);org('PD',t,{...duduk,x:-1.75,z:1.6,ry:.12,...pangku,mouth:.4,brow:.9,look:[.8,.1],hy:.3,blink:kelip(t,1)});org('L',t,{...duduk,x:1.75,z:1.6,ry:-.12,y:.5*(1-back(ss(116.8,117.3,t))),...pangku,mouth:.45,brow:.9,look:[-.8,.1],hy:-.3});letak('bk1',-1.65,.10,3.7,.84).set(1);letak('bk2',1.65,.10,3.7,.84).set(1);TS(t,0,-.9,1.0,{gem:.35,brow:1,mul:.35,look:[0,-.2],buka:kelip(t,3)});return[mix(.9,.3,u),mix(5.8,5.6,u),mix(15.4,14.4,u),0,mix(3.7,3.7,u),1.4,43]},BN({pg:t=>.45,g:t=>({tali:.9,isi:0})})],
// 39 sebutir nasi pun tak tinggal
[118.3,120.75,'bazar',null,null,t=>{const u=(t-118.3)/2.45,k=1-ss(118.4,119.5,t);letak('tkr',0,.02,2.6,1.35);org('PD',t,{...duduk,x:-1.75,z:1.6,ry:.12,...pangku,mouth:k>.05?.12+.3*Math.abs(S1(t*7)):.3,brow:.8,look:[0,-.6],hx:.12,blink:k<.05?0:1});org('L',t,{...duduk,x:1.75,z:1.6,ry:-.12,...pangku,mouth:k>.05?.12+.3*Math.abs(S1(t*7+1)):.3,brow:.8,look:[0,-.6],hx:.12,blink:k<.05?0:1});letak('bk1',-1.65,.10,3.8,.92).set(k);letak('bk2',1.65,.10,3.8,.92).set(k);for(let i=1;i<=2;i++)letak('bt'+i,i>1?1.65:-1.65,1.15,4.0,.20*back(ss(119.7,120.1,t))+.001,0,0,.3*S1(t*3));return[mix(1.2,.2,u),mix(8.8,8.4,u),mix(13.2,11.8,u),0,mix(2.8,2.7,u),2.4,43]},BN({pg:t=>.40,g:t=>({tali:.9,isi:0})})],
// 40 Tong tunggu lama
[120.75,125.75,'bazar',null,null,t=>{const u=(t-120.75)/5,o=S1(PI*ss(122.2,122.9,t))*.7,s=S1((t-120.8)*1.5);TS(t,0,2.8,1.2,{gem:.0,lid:o,look:[.9*s,.05],hy:.45*s,brow:.9,mul:.0,buka:kelip(t,0),aL:.25,aR:t>124.4?mix(.25,.9,ss(124.4,124.8,t)):.25,marah:-.1});for(let i=1;i<=3;i++){const v=((t-120.7)*.16+i*.33)%1;letak('dn'+i,mix(-6,6.5,v),.12+.5*Math.abs(S1(v*14+i)),mix(4.6,1.0,(i*.37)%1),1.1,t*2+i,t*3)}return[mix(-1.8,.6,u),mix(5.0,4.7,u),mix(17.0,13.0,u),0,mix(4.1,3.7,u),mix(0,2,u),43]},BN()],
// 41 Tong pun puasa
[125.75,131.3,'bazar',null,null,t=>{const u=(t-125.75)/5.55,k=ss(127.3,127.7,t),p=ss(129.8,130.0,t);TS(t,0,2.8,1.2,{gem:-.04-.10*(1-k)*Math.abs(S1((t-126)*4)),topi:t>129.85,buka:t>130.4?0:kelip(t,0),mul:mix(.02,.40,k),marah:mix(-.35,0,k),brow:mix(.4,1.0,k),look:[0,mix(-.6,.1,k)],aL:mix(.5,.35,k)+2.0*p,aR:mix(.5,.35,k)+2.0*p,fL:.8*(1-k),fR:.8*(1-k),sq:-.05*S1(PI*ss(129.85,130.3,t))});for(let i=1;i<=3;i++)letak('bt'+i,[-1.95,1.95,1.75][i-1],[5.0,5.3,2.3][i-1]+.1*S1(t*3+i),2.4,.24*back(ss(129.9+i*.1,130.3+i*.1,t))+.001,0,0,.4*S1(t*2+i));return[mix(1.4,.1,u),mix(4.6,4.4,u),mix(13.8,12.6,u),0,mix(3.75,3.8,u),2.6,42]},BN({lp:[lw(.5,8.5,6.5,0xffd8a0,46,26),lw(-7,8,8,0x8f8aff,30,40),lw(4,7,-14,0x7a88ff,16,40)]})],
// 42 kat rumah kau, siapa paling kenyang
[131.3,134.7,'dalam',null,null,t=>{const u=(t-131.3)/3.4,k=ss(133.3,133.7,t);letak('dpr',-.6,0,-8.0,1).set({t,api:0,wap:0,lampu:1});TS(t,.9,-3.6,1.2,{gem:1,isi:1,lid:.45,buka:k>.5?1:.4,mul:.35,brow:.5+.6*k,look:[0,.1],aL:.55,aR:.55,fL:.8,fR:.8,sq:.02*S1(t*2.4)},-.12,'tb2');return[mix(-2.2,-.2,u),mix(5.6,5.0,u),mix(10.4,6.2,u),mix(.2,.75,u),mix(4.0,3.7,u),-4.2,43]},DO()],
// 43 kau? ke, tong sampah?
[134.7,137.25,'dalam',null,null,t=>{const u=(t-134.7)/2.55,a=ss(134.8,135,t)*(1-ss(135.4,135.7,t)),b=ss(135.9,136.15,t);letak('dpr',-.6,0,-8.0,1).set({t,api:0,wap:0,lampu:1});org('L',t,{x:-1.85,z:-3.4,ry:.12,hR:a>.02?[mix(.6,.05,a),mix(.9,1.45,a),.72]:[.62,.86,.2],hL:[-.62,.86,.2],mouth:.25*a+.05,brow:.6+.9*a,look:b>.3?[.9,-.2]:[0,.1],hy:.45*b});TS(t,1.95,-3.4,1.08,{gem:1,isi:1,lid:.45,buka:1,mul:.2+.4*b,brow:.4+1.0*b,look:b>.3?[0,.1]:[-.7,.1],aL:.55,aR:mix(.55,2.7+.3*S1(t*9),b),fL:.7,fR:.7*(1-b)},-.10,'tb2');return[mix(.6,.1,u),mix(5.4,5.2,u),mix(9.0,8.2,u),0,mix(4.1,4.1,u),-3.6,43]},DO()],
// 44 beli ikut perut, bukan ikut mata
[137.25,141.0,'bazar',null,null,t=>{const u=(t-137.25)/3.75,a=ss(138.2,138.5,t)*(1-ss(139.1,139.35,t)),b=ss(139.6,139.9,t),pt=.10*Math.abs(S1(t*9));ramai(t,-12,-54,16);org('L',t,{x:0,z:2.0,hL:b>.02?[mix(-.55,-.30,b),mix(1.0,2.40,b),mix(.4,1.02,b)]:[-.62,.86,.2],hR:b>.02?[mix(.3,.30,b),mix(1.1,2.40,b),mix(.7,1.02,b)]:[mix(.62,.10,a),mix(.86,1.12,a),mix(.2,.66,a)+pt*a],pL:[-1,-.3,0],pR:[1,-.3,0],rL:[0,.3,-1],rR:[0,.3,-1],mouth:.5,brow:1,look:[0,a>.3?-.6:0],hy:.06*S1(t*3),hx:.30*b,sh:[.6*b,.6*b]});TS(t,-2.7,.4,.95,{gem:.05,hy:.4,brow:1,mul:.4,look:[.7,.2],aL:.3,aR:.3,buka:kelip(t,1)});return[mix(1.4,.1,u),mix(4.9,4.7,u),mix(13.4,11.8,u),mix(-.2,-.25,u),mix(3.95,3.95,u),1.6,42]},BP()],
// 45 penutup
[141.0,TAMAT+.1,'bazar',null,null,t=>{const u=ss(141,146.8,t);ramai(t,-10,-54,18);org('L',t,{x:-1.10,z:2.0,ry:.05,hL:[-.80,2.2+.15*S1(t*5),.4],hR:[.55,1.0,.6],mouth:.45,brow:.8,blink:kelip(t,3)});org('PD',t,{x:1.20,z:1.8,ry:-.05,hR:[.80,2.1+.15*S1(t*5+1),.4],hL:[-.55,1.0,.6],mouth:.35,brow:.7,blink:kelip(t,1)});TS(t,-3.25,3.4,.80,{gem:0,topi:1,mul:.5,brow:1,hy:.2,aL:2.4+.3*S1(t*8),aR:.5,buka:kelip(t,2),sq:-.03*Math.abs(S1(t*4.6))});letak('mf',3.15,.02+.18*Math.abs(S1(t*4.6)),3.6,.92,-.2).set({t,mul:.55,brow:1,aR:2.4+.3*S1(t*9),aL:.6,buka:kelip(t,4)});return[mix(1.4,0,u),mix(5.0,5.6,u),mix(18.5,22.0,u),0,mix(4.7,5.6,u),0,45]},BP({pg:t=>.55,g:t=>({tali:1,isi:1})})]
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
[3.65,7.45,[[3.71, "Masa Ramadan,", 88], [4.79, "semua orang *berlapar*.", 92], [6.33, "*Kecuali, satu.*", 100]]],
[7.84,9.1,[[7.9, "*Tong sampah* ni.", 100]]],
[9.42,12.35,[[9.48, "Nama dia *Tong*.", 98], [10.72, "Dia duduk *hujung bazar*.", 88]]],
[12.65,14.75,[[12.71, "Pukul *lima petang*,", 92], [13.92, "Angah sampai.", 88]],lb2('5:00 PETANG',12.8,480)],
[15.05,16.15,[[15.11, "Perut dia *kosong*.", 96]]],
[16.36,18.0,[[16.42, "Mata dia, *lapar*.", 98]]],
[18.25,19.7,[[18.31, "Ayam percik.", 92], [19.3, "*Beli.*", 112]]],
[19.9,21.2,[[19.96, "Murtabak.", 92], [20.81, "*Beli.*", 112]]],
[21.41,24.55,[[21.47, "Kuih lima, *dua ringgit*.", 88], [23.23, "Dia ambil *dua puluh*.", 94]],lb2(t=>'KUIH × '+(t<22.9?5:Math.min(20,5+Math.floor(ss(22.9,24.15,t)*3.99)*5)),21.9,400)],
[24.76,28.4,[[24.82, "Tangan dah *penuh*.", 92], [25.99, "Air bandung, dia *gantung*", 84], [27.58, "kat *telinga*.", 98]]],
[28.84,33.4,[[28.9, "*Azan.*", 104], [29.73, "Sebiji *kurma*. Segelas *air*.", 84], [32.17, "*Tiga* suap nasi.", 90]],lb2('WAKTU BERBUKA',29.0,540)],
[33.6,34.4,[[33.68, "*Kenyang.*", 110]]],
[34.45,36.2,[[34.51, "Meja, masih *penuh*.", 96]]],
[36.55,39.7,[[36.61, "Pukul *sebelas malam*.", 90], [38.16, "Tong dengar *tapak kaki*.", 88]],lb2('11:00 MALAM',36.8,480)],
[39.81,41.7,[[39.87, "*Alamak.*", 110], [40.65, "Dia datang *lagi*.", 92]]],
[41.95,47.1,[[42.01, "Ayam percik, *masuk*.", 88], [43.61, "Murtabak, *masuk*.", 88], [45.03, "Lapan belas biji kuih, *masuk*.", 80]]],
[47.4,48.6,[[47.46, "Tong dah *tak larat*.", 96]]],
[48.67,50.5,[[48.73, "“Aku pun, nak *puasa*.”", 96]]],
[51.06,53.0,[[51.12, "Malam tu, *Pak Din* datang.", 86]]],
[53.4,55.9,[[53.46, "Dia yang *sapu* bazar ni,", 88], [55.14, "*hari-hari*.", 98]]],
[56.3,58.85,[[56.36, "Tadi, dia berbuka", 86], [57.6, "dengan *roti kosong*.", 94]]],
[59.2,60.95,[[59.26, "Dia *buka* penutup Tong.", 88]]],
[61.14,64.95,[[61.2, "Murtabak tu, masih *berbungkus*.", 80], [63.86, "Masih *elok*.", 100]]],
[65.32,68.75,[[65.38, "Pak Din *tak marah*.", 92], [66.99, "Dia cuma pegang, *lama*.", 88]]],
[69.0,73.1,[[69.06, "“*Kesian* rezeki ni.", 94], [70.84, "Tak sempat, jumpa *orang dia*.”", 80]]],
[73.6,75.4,[[73.66, "Angah nampak, *dari jauh*.", 88]]],
[75.82,78.55,[[75.88, "Kat tangan dia,", 88], [76.88, "ada *satu lagi* plastik.", 90]]],
[79.01,84.2,[[79.07, "Allah *pesan*:", 86], [80.5, "makan dan minumlah,", 88], [82.27, "tapi *jangan berlebihan*.", 90]],ruj('SURAH AL-A\'RAF : 31',79.6),"وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا"],
[84.63,87.85,[[84.69, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS · BUKHARI 5392',85.4)],
[88.16,91.15,[[88.22, "Makanan untuk *dua* orang,", 86], [89.79, "cukup untuk *tiga*.", 98]],ruj('HADIS · BUKHARI 5392',88.2)],
[91.53,95.0,[[91.59, "Kadang-kadang, yang *lebih*", 82], [92.9, "kat meja kita tu,", 84], [94.16, "*bukan lebih*.", 98]]],
[95.36,98.35,[[95.42, "Itu *bahagian orang*,", 90], [96.75, "yang kita *lupa* nak bagi.", 84]]],
[98.89,101.7,[[98.95, "Esoknya, pukul *lima petang*,", 82], [101.05, "Angah datang *lagi*.", 90]],lb2('5:00 PETANG',99.4,480)],
[102.32,104.2,[[102.38, "Kali ni, dia bawa *senarai*.", 86]]],
[104.49,106.7,[[104.55, "Murtabak *lambai*.", 92], [105.82, "Dia *lambai* balik.", 92]]],
[106.97,108.3,[[107.03, "Dia *jalan terus*.", 98]]],
[108.52,113.9,[[108.58, "Nasi, *dua* bungkus.", 90], [110.34, "Satu, untuk dia.", 84], [111.72, "Satu lagi, *bukan* untuk dia.", 84]]],
[114.21,116.65,[[114.27, "*Azan.*", 104], [115.11, "Pak Din buka *bungkusan*.", 86]]],
[116.93,118.25,[[116.99, "Angah duduk *sebelah*.", 90]]],
[118.38,120.65,[[118.44, "Sebutir nasi pun,", 86], [119.75, "*tak tinggal*.", 100]]],
[121.07,125.65,[[121.13, "Tong tunggu. Dia tunggu *lama*.", 80], [123.36, "Malam tu, *tak ada* apa", 84], [124.79, "yang masuk.", 84]],lb2('11:00 MALAM',121.2,480)],
[125.94,128.6,[[126.0, "Perut dia *kosong*.", 90], [127.37, "Tapi dia *senyum*.", 94]]],
[128.66,131.2,[[128.72, "Buat *pertama kali*,", 90], [129.95, "Tong pun *puasa*.", 102]]],
[131.75,134.65,[[131.81, "Kat rumah kau,", 86], [132.84, "siapa *paling kenyang*", 90], [133.76, "masa Ramadan?", 84]]],
[134.85,137.15,[[134.91, "*Kau?*", 112], [135.55, "Ke, *tong sampah*?", 98]]],
[137.5,140.9,[[137.56, "Esok, beli ikut *perut*.", 90], [139.41, "Bukan ikut *mata*.", 98]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=164}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(141.1,141.8,t);const sj=SY[i][6].pg?SY[i][6].pg(t):0,wt=[mix(10,92,sj),mix(6,30,sj),mix(34,48,sj)].map(Math.round).join(',');{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(${wt},.62)`);q.addColorStop(.55,`rgba(${wt},.38)`);q.addColorStop(1,`rgba(${wt},0)`);g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[144.8,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 19',W/2,994,36,9,EM,a(.8));baris('*Tong Sampah Bazar*',1090,98,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 19',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t),q=g.createLinearGradient(0,330,0,900);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.25,`rgba(10,6,34,${.5*akh})`);q.addColorStop(.8,`rgba(10,6,34,${.5*akh})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,330,W,570);baris('Beli ikut perut,',470,96,a(141.6));baris('*bukan ikut mata.*',592,106,a(142.5));hias(660,120,a(143.4));jarak('JUMPA DI EPISOD 20',W/2,724,32,7,KR,a(143.9));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(144.2));jarak('Suara janaan komputer  ·  al-A\'raf 31  ·  Bukhari 5392',W/2,1846,25,1,KR,a(144.5),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
