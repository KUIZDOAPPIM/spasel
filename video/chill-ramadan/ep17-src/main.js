// Chill Ramadan Episod 17 "Malam Raya": suara janaan komputer + dunia 3D (rumah, dapur, klinik, surau, kampung, halaman berpelita). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {titis} from './jari.js';import * as P17 from './raya.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=141,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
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
Q.DR=O('jambul',0x7a4ac0,{lengan:0x7a4ac0,trim:0xf3cf7a,kolar:0x8f62d0,pants:0x7a4ac0,sampin:0x9a2f5a,kulit:0xe8ae80}); // adik berbaju raya
Q.AL=O('jambul',0x2f9d92,{...DW,lengan:0x2f9d92,trim:0xffffff,kolar:0x2f9d92,pants:0x247a72,kulit:0xdba274}); // Along, uniform klinik
Q.TW=O('songkok',0x5f86a0,{...DW,sampin:0x3f6a5a,pants:0x6a5a4a,topi:0xfaf6ff,kopiah:true,rambut:0x8e8896,janggut:0xd6d0da,kulit:0xcf946a}); // Tok Wan
const KW=Object.values(Q),TG={TW:1.26,AL:1.3,H:1.3,G:1.28,NN:1.22,U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const BL0=[];for(const u of[-1,1])for(let i=0;i<6;i++)BL0.push([u*(4.3+.10*i),8.6-i*2.9,1.5]);for(const u of[-1,1])BL0.push([u*2.6,-7.0,1.3]);
const PR={fon:P8.telefon(),fonB:P17.fonB(),lsr:P17.langsir(),tg:P17.tangga(),skT:P17.songkokT(),kp:P17.kopiah(),rdg:P17.rendang(),sdk:P17.senduk(),asp:P17.asapM(),pgA:P17.pinggan(0xe9a04e,'Along'),kt1:P17.ketupat(),kt2:P17.ketupat('#e9b04e','#8fc04a'),pl1:P17.pelita(1.2),pl2:P17.pelita(),bp:P17.barisP(BL0),kln:P17.klinik(),gbr:P17.gambar(),stet:P17.stet(),cw1:P17.cawan(),cw2:P17.cawan(0x5a9ad0),btl:P17.bantal(),btl2:P17.bantal(0x3f8f83),btl3:P17.bantal(0xe9a04e),pisah:P17.pisah(),
 kucing:P15.kucing(),dapur:P15.dapur(),nsi:P15.nasiP(),gema:P15.gema(),jd:P9.juadah(),mejaR:MJ(3.6,.95,1.8,0xc98a4e),mejaR2:MJ(2.6,.95,1.6,0xb97a40),mejaD:MJ(6.6,1.73,2.2,0xc98a4e),tgk:(()=>{const k=new K();k.c(.13,.14,1.52,0xc9a566,0,0,0,{r:.7},12);return k.jadi()})(),
 b1:BK('Songkok mana?',{ek:-1}),b2:BK('Jangan lari!',{warna:0xffd8c8,ek:1}),alm:BK('Alamak!',{...KA,ek:-1})};
for(let i=0;i<4;i++)PR['pg'+i]=P17.pinggan([0x3f86c8,0x4fae9a,0xe8708f,0x8a62c8][i]);for(let i=1;i<=4;i++)PR['bt'+i]=BT();for(let i=1;i<=4;i++)PR['ts'+i]=titis();for(let i=1;i<=5;i++)PR['nur'+i]=P9.nur();
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>133.4?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// ---- pembantu Episod 17 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(q,W/2,1836,40,5,EM,k)};
// antara muka panggilan video: bingkai, nama, masa, tiga butang
const panggil=(q,m)=>(t,a)=>{const k=ss(m,m+.3,t)*a;g.save();g.globalAlpha=k;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=5;g.beginPath();g.roundRect(34,300,W-68,HH-340,60);g.stroke();g.font='600 42px Sans2';g.fillStyle='rgba(18,10,44,.62)';g.beginPath();g.roundRect(70,1540,130+g.measureText(q).width,96,48);g.fill();g.fillStyle='#4ade80';g.beginPath();g.arc(120,1588,13,0,7);g.fill();g.fillStyle='#fff';g.font='600 42px Sans2';g.textAlign='left';g.fillText(q,150,1603);const d=Math.max(0,Math.floor(t-m)+3);g.fillStyle='rgba(18,10,44,.62)';g.beginPath();g.roundRect(W-260,1540,190,96,48);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText('0:'+String(d).padStart(2,'0'),W-165,1603);
 [[-190,'rgba(18,10,44,.66)'],[0,'#e8404e'],[190,'rgba(18,10,44,.66)']].forEach(([x,c],i)=>{g.save();g.translate(W/2+x,1752);g.fillStyle=c;g.beginPath();g.arc(0,0,66,0,7);g.fill();g.fillStyle=g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';if(i===0){g.beginPath();g.roundRect(-12,-32,24,42,12);g.fill();g.beginPath();g.arc(0,-6,24,.2,PI-.2);g.stroke();g.beginPath();g.moveTo(0,19);g.lineTo(0,33);g.stroke()}else if(i===1){g.lineWidth=17;g.beginPath();g.arc(0,26,36,PI*1.17,PI*1.83);g.stroke();for(const u of[-1,1]){g.beginPath();g.moveTo(u*30,2);g.lineTo(u*34,14);g.stroke()}}else{g.beginPath();g.roundRect(-34,-20,44,40,9);g.fill();g.beginPath();g.moveTo(15,-5);g.lineTo(34,-18);g.lineTo(34,18);g.lineTo(15,5);g.fill()}g.restore()});g.restore()};
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)];
const DO=(o={})=>({sh:[0,2,-3,14],bl:[.33,.42,-1],br:.07,lp:DS(),...o});
const DP=(k=1)=>[lw(-.2,8,-3.6,W2,27*k,34),lw(1.4,4.2,-4.6,0xffa050,14*k,16),lw(0,8,8,0x9a90ff,14,40)];
const DD=(x=0,z=-3,k=1)=>[lw(0,9,5,0x8a86ff,13,46),lw(x,3.2,z,0xffb060,26*k,16),lw(6,6,2,0x7a90ff,8,26)]; // rumah Tok Wan: satu pelita
const HM=(rumah=1,o={})=>({sh:[0,3,2,20],bl:[-.20,.52,-1],br:.055,g:t=>({rumah,buka:0,pelita:z=>1}),lp:[lw(0,7,11,W2,40,30),lw(0,8.5,-8.5,W1,34*rumah,34),lw(-7,8,8,0x9a90ff,24,40)],...o});
const HR=(o={})=>({sh:[0,4,2,18],bl:[-.55,.95,-1],br:.07,si:1.7,hi:1.9,ei:.55,arah:[-.5,.9,.5],g:t=>({tl:0}),...o});
const KL=(o={})=>DO({sh:[0,3,-5,14],g:t=>({tikar:0,mundur:1}),lp:[lw(0,9,2,0xf4faff,44,40),lw(-6,7,-2,0xdff4ff,18,26),lw(5,5,0,0xffe8d0,14,24)],...o});
const kc=(x,y,z,s,ry,o)=>letak('kucing',x,y,z,s,ry).set(o),tw=(t,p,topi=1)=>{org('TW',t,p);Q.TW.hat.visible=!!topi};
const ktp=(t,x=3.3,y=8.7,z=-9.6,s=.9)=>{letak('kt1',-x,y,z,s,.2,0,.06*S1(t*1.2));letak('kt2',x,y+.3,z,s,-.2,0,.06*S1(t*1.2+1))};
const jawab=(d=1)=>({hR:[mix(.55,.74,d),mix(1.2,2.42,d),mix(.8,.42,d)],pR:[1,-.5,0]}); // telefon di telinga kanan
const fonT=(n,t,x,z,ry,sk,y=0)=>{const q=dunia(x,z,ry,sk,[.86,2.52,.36]);letak('fon',q[0],q[1]+y,q[2],.34*sk,ry+PI/2-.2,0,.16).set(1)};
// senduk dari kuali W ke tangan H (melepasi tangan sedikit)
const kacau=(W,H,s=.8)=>{const o=letak('sdk',...W,s),d=new T.Vector3(H[0]-W[0],H[1]-W[1],H[2]-W[2]),l=d.length();o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.multiplyScalar(1/l));o.scale.set(s,l*1.18/2.7,s)},stet=(x,z,ry,sk,y=0)=>letak('stet',x,y,z,sk,ry);
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk: halaman penuh pelita
[0,3.5,'halaman',null,null,t=>{const u=t/3.5;letak('bp',0,0,0).set(t,i=>back(ss(.15+i*.10,.5+i*.10,t)));org('DR',t,{x:-1.5,z:7.2,ry:.35,s:1.0,...lompat(t,.18),...sorak,mouth:.45,brow:.8});org('L',t+1,{x:1.5,z:6.8,ry:-.3,s:.92,hR:[.8,2.3+.15*S1(t*5),.4],mouth:.4,brow:.6});return[mix(1.4,-.2,u),mix(5.0,5.2,u),mix(21.5,19.8,u),0,mix(6.6,6.5,u),0,46]},HM(1)],
// 1 rumah ni, bising
[3.5,7.1,'dalam',null,null,t=>{const u=(t-3.5)/3.6,x=-4.4+10.6*ss(3.5,5.5,t)-8.4*ss(5.7,7.4,t);ktp(t);org('L',t,{x:-2.3,z:-5.6,ry:.2,hy:.6*S1(t*3.2),hL:[-.72,2.55,.35],hR:[.72,2.55,.35],pL:[-1,.2,0],pR:[1,.2,0],mouth:.35,marah:-.4,brow:1});org('Y',t,{x:2.4,z:-6.2,ry:-.3,...jalan(t*.0,5),hL:[-.42,1.35+.1*S1(t*5),1.0],hR:[.42,1.35+.1*S1(t*5+1),1.0],mouth:cakap(t,6,.4),brow:.6});org('DR',t,{x,z:-2.4,ry:t<5.55?PI/2-.3:-PI/2+.3,s:1.05,...jalan(t,10),mouth:.6,brow:.8});kc(x+(t<5.55?-1.6:1.6),.02+.14*Math.abs(S1(t*10)),-1.5,.62,t<5.55?1.2:-1.2,{t,mul:.3});bl('b1',t,4.3,-1.3,6.5,-5.2,.46,0,{h:6.9});bl('b2',t,5.35,1.45,5.7,-5.0,.46,0,{h:6.95});return[mix(1.4,-.2,u),mix(7.2,6.7,u),mix(14.4,13.2,u),0,mix(3.7,3.8,u),-4,43]},DO()],
// 2 langsir terbalik
[7.1,10.2,'dalam',null,null,t=>{const u=(t-7.1)/3.1,k=ss(9.3,9.75,t),n=ss(7.3,8.6,t);letak('lsr',1.05,mix(6.4,7.45,back(n)),-7.4,.74).set(t,1);letak('tg',-1.35,.02,-5.2,1.0,.15);org('Y',t,{x:-1.35,z:-5.2,y:1.95,ry:.45-.35*k,s:.92,hL:[mix(-.7,-.55,k),mix(2.55,.9,k),.5],hR:[mix(.75,.10,k),mix(2.6,2.05,k),mix(.4,.95,k)],hz:.32*k,mouth:.05,marah:-.4*k,brow:.5+.6*k,look:[.6,.1]});return[mix(-1.0,.2,u),mix(6.0,5.6,u),mix(9.8,8.8,u),.1,mix(4.7,4.6,u),-5,43]},DO()],
// 3 cari songkok
[10.2,12.25,'dalam',null,null,t=>{const u=(t-10.2)/2.05,q=S1(t*4.6);org('L',t,{...duduk,x:0,z:-4.6,s:1.1,hy:.6*q,hx:.12,hL:[-.95,1.25+.2*q,.75],hR:[.92,1.90+.12*q,.62],mouth:.25,marah:-.5,brow:1,look:[.7*q,-.3]});const p=dunia(0,-4.6,0,1.43,[1.02,1.75+.12*q,.80]);letak('btl',p[0]+.15,p[1],p[2],.60,.2,0,.5);letak('btl2',-1.7,.05,-2.4,.8,.4);letak('btl3',1.55,.05,-1.9,.75,-.3,0,.06);return[mix(-1.2,.1,u),mix(5.6,5.3,u),mix(8.6,7.8,u),0,mix(3.7,3.7,u),-4,42]},DO()],
// 4 kucing dalam songkok
[12.25,14.35,'dalam',null,null,t=>{const u=(t-12.25)/2.1;letak('skT',0,.04,-2.6,1.05);kc(0,.16,-2.6,.92,.0,{t,buka:t>13.5?0:mix(.45,1,ss(12.9,13.1,t)),mul:.02,hy:.18*S1(t*1.4),hx:.05});org('L',t,{...duduk,x:1.55,z:-6.6,ry:-.2,s:1.05,hL:[-.4,.9,.9],hR:[.45,.9,.9],mouth:0,marah:-.2,brow:1.1,look:[-.5,-.4],hz:.12});return[mix(1.2,.0,u),mix(4.4,4.1,u),mix(7.4,6.2,u),mix(.25,.2,u),mix(2.9,2.8,u),-3,42]},DO()],
// 5 adik dah pakai baju raya
[14.35,18.5,'dalam',null,null,t=>{const u=(t-14.35)/4.15,k=ss(17.0,17.2,t),r=ss(14.6,15.7,t);ktp(t);org('DR',t,{x:0,z:-3.4,s:1.32,ry:PI*2*r,y:.25*Math.abs(S1(r*PI*2)),hL:[mix(-.85,-.52,k),mix(1.35,.95,k),.35],hR:[mix(.85,.52,k),mix(1.35,.95,k),.35],pL:[-1,0,-.4],pR:[1,0,-.4],mouth:mix(.6,.03,k),brow:mix(.8,1.1,k),look:[0,.05],blink:t>17.7&&t<17.86?0:1});[[-2.1,5.3,.30],[2.0,5.9,.36],[2.35,3.6,.26],[-2.4,3.3,.24]].forEach(([x,y,s],i)=>letak('bt'+(i+1),x,y+.12*S1(t*3+i),-3.9,s*back(ss(15.6+i*.1,16+i*.1,t))*(1-k)+.001,0,0,.4*S1(t*2+i)));return[mix(-1.2,.0,u),mix(4.6,4.4,u),mix(9.0,7.6,u),0,mix(3.9,3.9,u),-3.4,42]},DO()],
// 6 mak tanya dari dapur
[18.5,22.25,'dalam',null,null,t=>{const u=(t-18.5)/3.75;letak('dapur',-.6,.02,-9.1).set({t,api:1,wap:1.2,lampu:1});letak('rdg',.05,2.78,-9.05,.78);org('I',t,{x:.1,z:-4.6,ry:-.12,s:1.05,hR:[.78,1.95+.10*S1(t*8)*(t>20.1),.75],hL:[-.55,1.0,.5],mouth:t>20.15&&t<22?cakap(t,7,.5):.12,brow:.8,hz:.05*S1(t*2),look:[.2,0]});const q=dunia(.1,-4.6,-.12,1.3,[.80,1.95+.10*S1(t*8)*(t>20.1),.88]);letak('sdk',q[0],q[1]+1.6,q[2],.72,0,PI,.25);return[mix(1.4,.1,u),mix(5.7,5.4,u),mix(7.6,6.4,u),.1,mix(4.0,4.0,u),-5,42]},DO({sh:[0,3,-6,12],g:t=>({tikar:0,mundur:1}),lp:[...DP(1.0),lw(0,5.6,2.6,W2,26,18)]})],
// 7 ayah diam
[22.25,24.1,'dalam',null,null,t=>{const u=(t-22.25)/1.85;letak('lsr',1.3,7.45,-7.6,.74).set(t,1);org('Y',t,{x:0,z:-4.4,s:1.1,hL:[-.55,.95,.45],hR:[.55,.95,.45],mouth:0,marah:-.35,brow:1.3,blink:t>23.2&&t<23.32?0:1,look:[t>23.35?-.9:0,.05],hz:.02});const v=clamp((t-22.7)/1.3);letak('ts1',.98,5.0-1.0*v,-3.4,.8*S1(PI*Math.min(1,v*1.02))+.01);return[mix(.2,0,u),4.7,mix(5.4,4.3,u),0,mix(4.3,4.35,u),-4,42]},DO()],
// 8 ayah lari
[24.1,26.4,'halaman',null,null,t=>{const u=(t-24.1)/2.3,z=mix(3.6,10.5,u),x=mix(.5,-1.2,u);org('Y',t,{x,z,ry:-.12,...jalan(t,11),y:.22*Math.abs(S1(t*11)),lean:.05*S1(t*11),bow:.18,mouth:.7,marah:-.5,brow:1.2,hx:-.1});letak('bp',0,0,0).set(t);bl('alm',t,24.75,mix(1.5,.9,u),mix(6.1,6.4,u),z-1.2,mix(.50,.42,u));return[mix(2.0,.6,u),mix(5.2,5.0,u),mix(17.5,20.5,u),mix(.4,-.2,u),mix(4.4,4.4,u),mix(-3,4,u),44]},HM(1)],
// 9 mak susun pinggan
[26.4,32.65,'dalam',null,null,t=>{const u=(t-26.4)/6.25,T0=[28.79,29.55,30.15,30.71,31.49],XZ=[[-1.65,-3.3],[0,-3.6],[1.65,-3.3],[-.92,-1.9],[.92,-1.9]];ktp(t);const i=T0.filter(m=>t>m-.25).length,a=XZ[Math.min(4,Math.max(0,i-1))],b=XZ[Math.min(4,Math.max(0,i-2))],k=i?ss(T0[i-1]-.25,T0[i-1]+.05,t):0,hx=mix(b[0],a[0],k)*.38;org('I',t,{...duduk,x:0,z:-6.2,s:1.1,hR:[clamp(.45+hx,-.1,.95),1.0-.12*S1(PI*k),1.1],hL:[-.45,1.0,.95],hx:.2,hy:.22*hx,mouth:.12+(i?.18*S1(PI*k):0),brow:.6,look:[hx*.6,-.5]});XZ.forEach(([x,z],j)=>{const v=(t-T0[j]+.18)/.32;if(v>0)letak(j<4?'pg'+j:'pgA',x,.06+1.6*Math.max(0,1-v)**2,z,.66*clamp(v*2)).set(0)});return[mix(-1.2,.1,u),mix(8.0,7.6,u),mix(9.2,8.4,u),0,mix(2.35,2.35,u),-3.6,43]},DO({lp:DS(1.0)})],
// 10 yang satu tu, untuk Along
[32.65,35.2,'dalam',null,null,t=>{const u=(t-32.65)/2.55,k=ss(33.7,34.3,t);letak('pgA',0,.42,-2.0,1.05,.0,.26).set(k);letak('pg2',-2.7,.06,-3.2,.9);letak('pg3',2.7,.06,-3.1,.9);org('I',t,{...duduk,x:0,z:-6.4,s:1.05,hL:[-.36,1.05,.95],hR:[.36,1.05,.95],hx:.18,mouth:.1+.12*k,brow:.7,look:[0,-.5]});return[mix(.9,-.1,u),mix(6.4,6.0,u),mix(7.4,6.2,u),0,mix(2.15,2.05,u),-3,42]},DO({lp:DS(.95)})],
// 11 telefon bunyi
[35.2,36.5,'dalam',null,null,t=>{const u=(t-35.2)/1.3;letak('fonB',0,3.55,-3,.80,.10).set(t,ss(35.25,35.35,t));return[mix(-.8,.1,u),mix(4.2,4.0,u),mix(8.4,7.6,u),0,mix(4.3,4.3,u),-3,42]},DO({lp:DS(.6)})],
// 12 Along kerja malam ni
[36.5,41.45,'dalam',null,null,t=>{const u=(t-36.5)/4.95,c=(t>36.6&&t<37.05)||(t>37.9&&t<39.4)||(t>40.1&&t<41.05),h=ss(40.0,40.5,t);letak('kln',0,0,-9.4);org('AL',t,{x:.1,z:-7.6,y:.35,s:1.12,...jawab(1),hL:[-.5,1.55,.95],mouth:c?cakap(t,6,.4):.03,marah:-.55*h-.15,brow:.6+.4*h,look:[-.1,-.35*h],hx:.10*h,blink:kelip(t,1)});fonT('AL',t,.1,-7.6,0,1.456,.35);stet(.1,-7.6,0,1.456,.35);return[mix(1.2,-.1,u),mix(5.4,5.1,u),mix(3.6,2.2,u),0,mix(4.5,4.6,u),-7.6,42]},KL()],
// 13 tak apa, nak
[41.45,45.75,'dalam',null,null,t=>{const u=(t-41.45)/4.3,c=(t>41.7&&t<42.85)||(t>43.8&&t<45.05),f=ss(45.05,45.4,t);org('I',t,{x:-.1,z:-4.6,s:1.08,...jawab(1),hL:[-.30,1.35,.75],pL:[.4,-1,0],mouth:c?cakap(t,5,.35):mix(.12,0,f),marah:-.35*f,brow:mix(.9,.8,f),look:[0,-.45*f],hx:.08*f,blink:kelip(t,2)});fonT('I',t,-.1,-4.6,0,1.24*1.08);return[mix(-.9,0,u),mix(5.0,4.8,u),mix(6.4,4.6,u),0,mix(4.2,4.35,u),-4.6,41]},DO({lp:DS(.85)})],
// 14 mak kacau rendang
[45.75,50.0,'dalam',null,null,t=>{const u=(t-45.75)/4.25,d=ss(46.2,46.9,t),k=ss(47.4,47.9,t),a=t*3.4;letak('dapur',-.4,.02,-9.1).set({t,api:1,wap:.5,lampu:1});letak('rdg',.25,2.78,-9.05,.80);letak('asp',.25,3.4,-8.9,.8).set(t,.9);const x=-1.75,z=-6.9,ry=PI/2-.22,h=[mix(-.45,-.40+.12*Math.cos(a),k),mix(1.6,1.85,k),mix(.9,1.12+.08*S1(a),k)];org('I',t,{x,z,ry,hL:h,hR:[.45,mix(1.7,1.15,d),.85],hx:.14,mouth:0,marah:-.4,brow:.6,look:[0,-.4]});const f=dunia(x,z,ry,1.24,[.45,1.75,1.0]);letak('fon',mix(f[0],.05,d),mix(f[1],2.35,d)+.35*S1(PI*d),mix(f[2],-7.92,d),mix(.42,.36,d),.4*(1-d),-PI/2*d,PI/2*d).set(1-.6*d);if(k>.02){const q=dunia(x,z,ry,1.24,[h[0],h[1],h[2]+.08]);kacau([.25+.3*Math.cos(a),3.28,-8.95+.2*S1(a)],q,.8)}return[mix(2.4,.6,u),mix(6.4,6.1,u),mix(6.4,5.0,u),mix(-.3,-.4,u),mix(4.2,4.2,u),-7,42]},DO({sh:[0,3,-6,12],g:t=>({tikar:0,mundur:1}),lp:[...DP(1.0),lw(-1.5,5.4,1.5,W2,16,16)]})],
// 15 asap ni pedih mata, katanya
[50.0,54.65,'dalam',null,null,t=>{const u=(t-50)/4.65,a=t*2.6,w=ss(51.7,52.2,t)*(1-ss(53.3,53.8,t)),s=ss(53.8,54.2,t);letak('dapur',-1.2,.02,-9.4).set({t,api:0,wap:0,lampu:1});letak('mejaD',.1,.02,-3.6,1);letak('rdg',.1,1.95,-3.5,.80);letak('asp',.1,2.7,-3.8,.72).set(t,.62);org('I',t,{x:.1,z:-5.9,y:.55,s:1.05,hL:[-.40+.10*Math.cos(a)*(1-w),1.75,1.25+.08*S1(a)*(1-w)],hR:[mix(.5,.33,w),mix(1.3,2.50+.05*S1(t*9),w),mix(1.0,.98,w)],pR:[1,-.4,0],hx:.10,mouth:.02,marah:-.6,brow:1,blink:w>.5?0:mix(.6,.8,s),look:[0,-.5]});{const q=dunia(.1,-5.9,0,1.24*1.05,[-.40+.10*Math.cos(a)*(1-w),1.75,1.33+.08*S1(a)*(1-w)]);kacau([.35+.25*Math.cos(a)*(1-w),2.55,-3.35+.15*S1(a)*(1-w)],[q[0],q[1]+.55,q[2]],.72)}for(let i=1;i<3;i++){const v=((t-51.4)*.5+i*.5)%1,q=dunia(.1,-5.9,0,1.24*1.05,[(i>1?1:-1)*.33,2.55-.95*v,1.02]);if(t>51.4+(i-1)*.5)letak('ts'+i,q[0],q[1]+.55,q[2],.62*S1(PI*Math.min(1,v*1.1))*(i>1?1-w:1)+.005)}return[mix(-.8,.1,u),mix(5.3,5.1,u),mix(4.0,2.4,u),.1,mix(4.3,4.45,u),-5,42]},DO({sh:[0,3,-4,14],g:t=>({tikar:0,mundur:1}),lp:[...DP(.9),lw(0,7,3,W2,18,26)]})],
// 16 takbir bergema dari surau
[54.65,58.0,'kampung',null,null,t=>{const u=(t-54.65)/3.35;letak('gema',0,27,-172,1).set(t,1);return[lx(-60)+mix(-1.8,.4,u),mix(9.6,10.6,u),mix(-47,-54,u),0,mix(19.5,21,u),-130,46]},{sh:[0,8,-110,60],bl:[.30,.36,-1],br:.05,nyala:t=>i=>1,lp:[lw(0,14,-100,W2,80,80),lw(-14,9,-104,W1,40,50),lw(14,9,-104,W1,40,50),lw(lx(-60),9,-70,W1,30,40)]}],
// 17 cukupkan bilangan puasa, besarkan Dia
[58.0,62.2,'surau',null,null,t=>{const u=(t-58)/4.2;org('U',t,{...duduk,x:0,z:-7.6,...pangku,mouth:cakap(t,2.4,.35),brow:.5,blink:kelip(t,1),hx:-.04});org('Y',t+1,{...duduk,x:-2.05,z:-5.6,ry:.42,...pangku,mouth:cakap(t+.1,2.4,.35),brow:.5,s:.95});org('A',t+2,{...duduk,x:2.05,z:-5.4,ry:-.42,...pangku,mouth:cakap(t+.2,2.4,.4),brow:.6,s:1.1});for(let i=0;i<5;i++)nurI(i+1,t,(i-2)*1.35+.2*S1(t+i),4.7+1.6*(((t*.16+i*.21)%1)),-7.6+.6*(i%2),.75*S1(PI*((t*.16+i*.21)%1)),.22,.3);return[mix(-1.4,.1,u),mix(6.0,5.7,u),mix(8.4,7.2,u),0,mix(3.5,3.5,u),-6,43]},SO],
// 18 tiba-tiba senyap
[62.2,65.6,'dalam',null,null,t=>{const u=(t-62.2)/3.4,k=ss(62.6,63.4,t);ktp(t);letak('lsr',-.2,8.0,-9.6,.62).set(t,1,.03);org('L',t,{x:-2.55,z:-5.4,ry:.15+.15*k,s:.98,hL:[-.5,1.0,.6],hR:[.12,1.45,.62],pR:[1,-.5,.2],mouth:0,brow:.5,look:[.5*k,.35*k],hx:-.08*k,hy:.3*k});org('I',t,{x:2.5,z:-5.6,ry:-.12,...dada,mouth:0,marah:-.1,brow:.5,look:[-.3*k,.3*k],hx:-.06*k});org('DR',t,{x:0,z:-3.9,s:1.12,hL:[-.5,.85,.5],hR:[.5,.85,.5],mouth:0,brow:.7,look:[.3*k,.5*k],hx:-.12*k});kc(-1.35,.02,-1.7,.66,.35,{t:t*.4,buka:1,mul:0,hx:-.2*k,look:[.3,.4]});return[mix(1.0,-.1,u),mix(6.6,6.3,u),mix(13.6,12.4,u),0,mix(3.8,3.9,u),-4,43]},DO({lp:DS(.8)})],
// 19 adik tengok luar tingkap
[65.6,67.95,'dalam',null,null,t=>{const u=(t-65.6)/2.35;letak('mejaR',6.3,.02,-8.6,.78);letak('mejaR2',6.3,.76,-8.6,.6);letak('pl1',5.2,3.2,-30,1.8).set(t,1);org('DR',t,{x:6.2,z:-8.6,y:1.30,ry:PI+.25,s:1.12,hL:[-.55,1.5,.9],hR:[.55,1.5,.9],hy:.08*S1(t*2)});kc(4.1,.02,-7.0,.66,2.6,{t});return[mix(3.4,4.6,u),mix(6.4,6.2,u),mix(4.4,2.6,u),mix(6.2,6.3,u),mix(5.7,5.8,u),-9,43]},DO({sh:[6,3,-7,12],lp:[lw(6,8,-3,W2,30,24),lw(3,6,2,W1,14,24),lw(7,7,-13,0x9ab0ff,14,16)]})],
// 20 rumah sebelah, satu pelita saja
[67.95,70.8,'halaman',null,null,t=>{const u=ss(67.95,71,t);letak('pl1',1.0,0,2.6,1.25).set(t,1);return[mix(-1.4,.3,u),mix(6.2,5.0,u),mix(25,17,u),mix(0,.5,u),mix(6.2,4.8,u),mix(-6,-1,u),44]},{sh:[0,3,2,20],bl:[-.20,.52,-1],br:.055,g:t=>({rumah:.05,buka:0,pelita:z=>0}),lp:[lw(1.0,3.2,3.4,0xffa850,16,11),lw(0,14,14,0x8a90ff,40,60),lw(-8,9,-6,0x7a88ff,22,40)]}],
// 21 siapa duduk situ, mak?
[70.8,74.4,'dalam',null,null,t=>{const u=(t-70.8)/3.6,k=ss(72.7,73.0,t);ktp(t);org('DR',t,{x:-1.45,z:-4.2,ry:mix(.35,.62,k),s:1.12,hL:[-.5,1.0,.6],hR:t<72.6?[1.0,1.75,.35]:[.5,1.1,.7],mouth:t>70.95&&t<72.55?cakap(t,7,.45):.03,brow:.9,look:[.6,.5],hx:-.10});org('I',t,{x:1.6,z:-4.6,ry:-.45,s:1.0,...pangku,mouth:t>73&&t<73.65?cakap(t,5,.35):.03,marah:-.25*k,brow:.7,look:[-.5,-.35],hx:.08});return[mix(.9,-.1,u),mix(5.4,5.1,u),mix(8.2,7.2,u),.05,mix(4.0,4.0,u),-4.4,42]},DO({lp:DS(.9)})],
// 22 dia sorang-sorang
[74.4,78.35,'dalam',null,null,t=>{const u=(t-74.4)/3.95;letak('mejaR',-1.35,.02,-3.4,.74);letak('gbr',-1.75,.86,-3.5,.62,.35);letak('pl2',-.60,.86,-3.2,.85).set(t,1);tw(t,{...duduk,x:1.2,z:-4.8,ry:-.42,s:1.05,...pangku,mouth:0,marah:-.45,brow:.8,look:[-.55,-.3],hx:.12,blink:t>76.6&&t<77?0:kelip(t,2)},0);return[mix(1.8,.2,u),mix(5.6,5.0,u),mix(8.8,7.0,u),mix(.1,-.1,u),mix(3.5,3.5,u),-4,42]},DO({lp:DD(-.6,-2.4,1.0)})],
// 23 Nabi pesan
[78.35,82.4,'gurun',[-3.5,10,-20,0,21,-100,45],[1.5,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 24 dia kenyang, jiran sebelah lapar
[82.4,88.0,'dalam',null,null,t=>{const u=(t-82.4)/5.6,k=ss(85.1,85.7,t);letak('pisah',0,0,0);letak('jd',-2.65,.06,-2.4,.50);org('R',t,{...duduk,x:-2.65,z:-5.6,s:.95,hL:[-.34,.95,.98],hR:[.34,.95+.10*S1(t*5),.98],mouth:.35,blink:t>84.4&&t<86.6?0:1,brow:.6,sq:.03*S1(t*3)});tw(t,{...duduk,x:2.65,z:-5.6,s:.98,hL:[-.32,.80,.92],hR:[.32,.80,.92],pL:[1,0,-.3],pR:[-1,0,-.3],mouth:0,marah:-.6,brow:.9,look:[0,-.5],hx:.14},0);letak('pg0',2.65,.06,-2.5,.95);letak('pl2',4.0,.05,-3.0,.75).set(t,.8);return[mix(-.6,.2,u),mix(6.8,6.5,u),mix(15.4,14.2,u),mix(-.25,.15,u),mix(3.7,3.7,u),-4,42]},DO({lpT:t=>[lw(-3.4,6.0,.6,W2,mix(80,60,ss(85.1,85.8,t)),13),lw(3.6,4.4,.8,0xb8b0ff,mix(14,42,ss(85.1,85.8,t)),11),lw(0,10,10,0x9a90ff,20,44)]})],
// 25 dia lapar kawan
[88.0,94.3,'dalam',null,null,t=>{const u=(t-88)/6.3,k=ss(92.2,93,t);letak('mejaR',.2,.02,-3.4,.86);letak('cw1',-.75,1.0,-3.2,.86).set(t,1);letak('cw2',1.10,1.0,-3.2,.86,PI).set(t,1);letak('pl2',.2,1.0,-3.9,.72).set(t,1);letak('btl',2.45,.04,-3.7,.95);letak('btl2',-2.0,.02,-4.0,.95);tw(t,{...duduk,x:-1.75,z:-4.2,ry:mix(.85,.70,k),y:.28,s:1.0,hL:[-.45,.95,.85],hR:[.45,1.05,.95],mouth:.0,marah:mix(-.2,-.5,k),brow:.8,look:[.35,mix(-.1,-.4,k)],hx:.05+.08*k,blink:kelip(t,2)},0);return[mix(1.9,.4,u),mix(6.0,5.6,u),mix(9.6,8.4,u),mix(0,0,u),mix(3.2,3.1,u),-4,43]},DO({lp:DD(.2,-3.0,1.15)})],
// 26 mak pandang pinggan Along, mak bangun
[94.3,98.25,'dalam',null,null,t=>{const u=(t-94.3)/3.95,b=ss(96.95,97.45,t),s=1.05,S=1.24*s;letak('pgA',0,.36,-2.5,.90,.0,.24).set(.7);const dd=b<.98;org('I',t,{...(dd?duduk:{}),x:0,z:-5.4,s,y:dd?.5*S*b:0,hL:[-.36,mix(1.05,.95,b),mix(.95,.5,b)],hR:[.36,mix(1.05,.95,b),mix(.95,.5,b)],mouth:mix(.02,.30,ss(96.3,97,t)),marah:-.3*(1-ss(96,96.6,t)),brow:mix(.6,1,b),look:[0,mix(-.6,.1,ss(96.2,96.7,t))],hx:mix(.2,-.02,ss(96.2,97,t))});return[mix(-.9,.1,u),mix(6.8,6.4,u),mix(9.2,8.4,u),0,mix(2.55,2.75,u),-4,43]},DO()],
// 27 jom, makan rumah kami
[98.25,102.05,'halaman',null,null,t=>{const u=(t-98.25)/3.8,k=ss(100.0,100.4,t);letak('pl1',1.0,0,-.8,1.1).set(t,1);org('I',t,{x:-1.95,z:2.2,ry:.62,s:1.0,hR:[mix(.5,.85,k),mix(1.1,1.65,k),mix(.8,.9,k)],hL:[-.4,1.2,.8],mouth:(t>98.5&&t<99.1)||(t>100&&t<101.7)?cakap(t,6,.45):.2,brow:.9,look:[.5,.05]});org('DR',t,{x:-.25,z:-.6,ry:.35,s:1.0,y:.12*Math.abs(S1(t*6))*k,hR:[.85,2.25+.2*S1(t*9),.4],mouth:.5,brow:.8,look:[.4,.3]});tw(t,{x:2.0,z:1.6,ry:-.62,s:1.0,hL:[-.4,1.05,.75],hR:[.35,1.35,.70],mouth:0,brow:1.2*k+.3,look:[-.5,0],blink:kelip(t,1)},0);return[mix(1.4,.1,u),mix(5.0,4.7,u),mix(15.4,13.6,u),.05,mix(4.0,4.0,u),1,43]},{sh:[0,3,2,18],bl:[-.20,.52,-1],br:.055,g:t=>({rumah:.10,buka:0,pelita:z=>0}),lp:[lw(.45,4.4,5.2,0xffc890,34,16),lw(0,12,14,0xa0a0ff,30,50),lw(-7,7,-4,0x8a90ff,20,34)]}],
// 28 dia cuma cari kopiah dia
[102.05,107.15,'dalam',null,null,t=>{const u=(t-102.05)/5.1,c=ss(104.2,104.5,t)*(1-ss(105.2,105.5,t)),n=ss(105.45,106.15,t),h=t>106.15,sk=1.26*1.05,sg=h?ss(106.15,106.5,t):0;letak('mejaR',1.95,.02,-5.0,.66);tw(t,{x:-.1,z:-4.6,s:1.05,hy:.55*S1((t-104.3)*6)*c,hx:.12*ss(102.8,103.2,t)*(1-ss(104.1,104.3,t)),hL:c>.5?[-.7,2.0,.7]:[mix(-.45,-.78,S1(PI*n)),mix(1.0,2.9,S1(PI*Math.min(1,n*.6+.0))*(n>0)),.5],hR:[mix(.45,.80,ss(105.4,105.6,t)*(1-ss(106.3,106.7,t))),mix(1.0,2.95,ss(105.5,106,t)*(1-ss(106.3,106.7,t))),.45],pL:[-1,-.2,0],pR:[1,-.2,0],mouth:.45*sg,marah:-.5*(1-sg)*(1-c),brow:mix(1.1,.8,sg),look:[c*.6*S1((t-104.3)*6),-.3*ss(102.8,103.2,t)*(1-ss(104.1,104.3,t))],blink:t>103.3&&t<103.55?0:h&&t>106.6?0:1},h);if(!h)letak('kp',mix(1.85,-.1,n),mix(.86,sk*2.97,n)+1.0*S1(PI*n),mix(-5.0,-4.66,n),.82*sk,0,-.09*n,-.5*S1(PI*n));return[mix(.8,.2,u),mix(5.0,4.8,u),mix(7.4,6.4,u),mix(.5,.2,u),mix(4.1,4.2,u),-4.6,43]},DO({lp:[lw(0,9,5,0xa098ff,22,46),lw(-2,4.6,-1.4,0xffb868,30,18),lw(5,6,2,0x8aa0ff,10,26)]})],
// 29 pinggan Along, ada orang guna
[107.15,110.7,'dalam',null,null,t=>{const u=(t-107.15)/3.55,m=t*5;ktp(t,3.6,9.0);letak('jd',0,.06,-.5,.58);letak('pgA',0,.10,-3.6,.88).set(.45);letak('nsi',0,.26,-3.68,.56);tw(t,{...duduk,x:0,z:-6.6,s:1.02,hL:[-.35,.95,.95],hR:[mix(.45,.16,.5+.5*S1(m)),mix(1.05,1.9,.5+.5*S1(m)),1.0],mouth:.3+.2*Math.abs(S1(m)),blink:t>109.6?0:1,brow:.8});org('I',t,{...duduk,x:2.55,z:-5.0,ry:-.55,...beri,mouth:.35,brow:.8,look:[-.5,.1]});org('Y',t+1,{...duduk,x:-2.6,z:-5.0,ry:.55,...pangku,mouth:.4,brow:.7,look:[.5,.1]});org('L',t+2,{...duduk,x:-2.25,z:-8.4,ry:.25,...pangku,mouth:.4,brow:.7});org('DR',t,{...duduk,x:2.15,z:-8.4,ry:-.25,s:1.12,...sorak,mouth:.5,brow:.8});return[mix(-1.4,.1,u),mix(9.2,8.8,u),mix(13.4,12.2,u),0,mix(3.0,3.1,u),-4.4,43]},DO({lp:DS(1.1)})],
// 30 telefon bunyi lagi
[110.7,112.15,'dalam',null,null,t=>{const u=(t-110.7)/1.45;letak('fonB',0,3.55,-3,.80,-.10).set(t,ss(110.75,110.85,t)*(1-ss(111.95,112.1,t)));return[mix(.8,-.1,u),mix(4.2,4.0,u),mix(8.2,7.4,u),0,mix(4.3,4.3,u),-3,42]},DO({lp:DS(.8)})],
// 31 siapa duduk tempat Along tu?
[112.15,114.75,'dalam',null,null,t=>{const u=(t-112.15)/2.6,k=ss(112.8,113.1,t);letak('kln',0,0,-9.4);org('AL',t,{x:0,z:-7.2,y:.35,s:1.18,hL:[-.55,1.25,.9],hR:[.30,1.55,1.05],hx:.04,hz:.13*k,mouth:t>112.25&&t<114.5?cakap(t,7,.5):.15,brow:.7+.6*k,look:[0,.05],lean:.05*k});stet(0,-7.2,0,1.534,.35);return[mix(.4,0,u),mix(5.0,4.9,u),mix(3.0,2.0,u),0,mix(4.6,4.7,u),-7.2,42]},KL()],
// 32 dia tolong jaga tempat kau
[114.75,119.1,'dalam',null,null,t=>{const u=(t-114.75)/4.35;ktp(t,2.9,8.6);tw(t,{x:0,z:-4.9,s:1.06,hR:[.85,2.05+.14*S1(t*7)*(t>116.6),.6],hL:[-.4,1.0,.6],mouth:mix(.1,.45,ss(116.2,116.8,t)),brow:.9,blink:t>117.6?0:1,hz:.05*S1(t*2)});org('I',t,{x:-2.15,z:-5.0,ry:.38,hR:[.55,1.5,.95],hL:[-.4,1.0,.7],mouth:(t>115&&t<115.75)||(t>116.75&&t<118.3)?cakap(t,6,.45):.25,brow:.8,look:[.25,.05]});org('DR',t,{x:1.75,z:-3.8,ry:-.28,s:1.05,...lompat(t,.14),hR:[.85,2.3+.2*S1(t*9),.4],hL:[-.55,1.1,.5],mouth:.55,brow:.8});return[mix(-.5,0,u),mix(5.1,4.9,u),mix(8.2,7.4,u),0,mix(4.3,4.3,u),-4.6,43]},DO({lp:DS(1.0)})],
// 33 Ramadan dah pergi; yang baik jangan ikut
[119.1,124.8,'halaman',null,null,t=>{const u=(t-119.1)/5.7,k=ss(121.7,123.2,t);letak('bp',0,0,-3).set(t);[['L',-3.35,1.6,.1],['TW',-1.3,.6,.04],['I',1.3,.7,-.04],['Y',3.35,1.6,-.1]].forEach(([n,x,z,ry],i)=>org(n,t+i,{x,z,ry,s:.95,...pangku,mouth:.1+.2*k,brow:.6,look:[0,mix(.6,0,k)],hx:mix(-.16,.06,k),hy:mix(0,-x*.10,k)}));Q.TW.hat.visible=true;org('DR',t,{x:0,z:4.2,s:1.08,hL:[mix(-.5,-.26,k),mix(.9,1.45,k),mix(.5,.95,k)],hR:[mix(.5,.26,k),mix(.9,1.45,k),mix(.5,.95,k)],mouth:.1+.4*k,brow:.8,look:[0,mix(.6,-.4,k)],hx:mix(-.18,.12,k)});for(let i=1;i<6;i++){const v=clamp((t-119.4-i*.15)/4.8);if(i<5)nurI(i,t,(i-2.5)*1.5+.3*S1(t+i),5.4+10*v*v+1.6*v,-1-6*v,S1(PI*Math.min(1,v+.08)),.34,.45)}nurI(5,t,.4*S1(t*1.2)*(1-k),mix(7.6,1.95,k),mix(3.2,5.45,k),ss(119.6,120.4,t),mix(.38,.26,k),.6);return[mix(-1.2,.1,u),mix(4.8,4.9,u),mix(21,19,u),0,mix(5.2,4.9,u),1,44]},HM(1)],
// 34 esok, tengok kiri, tengok kanan
[124.8,129.75,'siang',null,null,t=>{const u=(t-124.8)/4.95,l=ss(127.35,127.65,t)*(1-ss(128.15,128.4,t)),r=ss(128.25,128.55,t)*(1-ss(129.3,129.6,t)),p=ss(125.7,126.4,t)*(1-ss(127.0,127.3,t));letak('kt1',-2.0,8.2,1.2,.85,.2,0,.07*S1(t*1.3));letak('kt2',2.0,8.5,1.2,.85,-.2,0,.07*S1(t*1.3+1));org('DR',t,{x:0,z:3.6,s:1.32,hL:[mix(-.6,-.22,p),mix(.9,1.62,p),mix(.4,.70,p)],hR:[mix(.6,.22,p),mix(.9,1.62,p),mix(.4,.70,p)],hy:.95*(r-l)*1,ry:.25*(r-l),look:[.6*(r-l),0],mouth:.25+.2*p,brow:.7+.3*(l+r)});return[mix(1.2,0,u),mix(4.8,4.6,u),mix(16.6,14.8,u),0,mix(4.1,4.1,u),3,42]},HR({lp:[lw(0,5.2,10,0xfff0d8,26,16)]})],
// 35 pelita yang menyala sorang-sorang
[129.75,133.75,'halaman',null,null,t=>{const u=(t-129.75)/4,d=ss(131.5,132.7,t),n=ss(132.5,132.9,t),x=mix(6.0,2.35,d);letak('pl1',-1.0,0,2.6,1.15).set(t,1);org('DR',t,{x,z:2.4,ry:-.75,s:1.12,...(d<.98?jalan(t,7):{}),hL:[-.30,1.30,.98],hR:[.30,1.30,.98],mouth:.35,brow:.8,look:[-.4,.1]});const q=dunia(x,2.4,-.75,1.12,[0,1.12,1.12]);letak('pl2',mix(q[0],.25,n),mix(q[1],1.38,n),mix(q[2],2.75,n),1.15).set(t,1);if(n>.0)letak('tgk',.25,0,2.75,.91);return[mix(-1.6,.2,u),mix(4.2,4.0,u),mix(14.6,13.2,u),mix(-.4,.35,u),mix(3.8,3.7,u),1,42]},{sh:[0,3,2,16],bl:[-.20,.52,-1],br:.055,g:t=>({rumah:.06,buka:0,pelita:z=>0}),lpT:t=>[lw(-.5,3.4,4.4,0xffa850,mix(16,28,ss(131.6,132.9,t)),12),lw(0,14,14,0x8a90ff,34,60),lw(-8,9,-6,0x7a88ff,18,40)]}],
// 36 penutup: halaman Tok Wan penuh cahaya
[133.75,TAMAT+.1,'halaman',null,null,t=>{const u=ss(133.75,140,t),f=i=>back(ss(134.0+i*.13,134.4+i*.13,t));letak('bp',0,0,0).set(t,f);tw(t,{x:.2,z:2.2,s:.98,hR:[.85,2.2+.15*S1(t*5),.4],hL:[-.45,1.0,.6],mouth:.45,brow:.8,blink:kelip(t,3)});org('I',t+1,{x:2.15,z:2.6,ry:-.14,s:.95,...dada,mouth:.4,brow:.8});org('L',t+2,{x:-3.1,z:2.0,ry:.14,s:.95,hL:[-.8,2.2+.15*S1(t*5+1),.4],mouth:.4,brow:.7});org('Y',t+3,{x:3.9,z:1.4,ry:-.25,s:.92,...pangku,mouth:.35,brow:.7});org('DR',t,{x:-1.45,z:4.4,s:1.0,...lompat(t,.16),...sorak,mouth:.55,brow:.8});kc(.85,.02,5.0,.56,-.1,{t,mul:.1,buka:kelip(t,2)});return[mix(1.4,0,u),mix(4.8,5.6,u),mix(18.5,24,u),0,mix(5.0,6.3,u),1,45]},HM(1,{g:t=>({rumah:mix(.06,1,ss(134,136.5,t)),buka:0,pelita:z=>ss(134,136,t)}),lpT:t=>{const k=ss(134,136.5,t);return[lw(0,7,12,W2,mix(20,44,k),32),lw(0,8.5,-8.5,W1,34*k,34),lw(-7,8,8,0x9a90ff,24,40)]}})]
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
[3.69,7.0,[[3.71, "*Malam raya*.", 108], [5.37, "Rumah ni, bising.", 88]]],
[7.27,10.1,[[7.33, "Ayah pasang *langsir*.", 90], [9.32, "*Terbalik*.", 108]]],
[10.39,12.2,[[10.45, "Angah cari *songkok*.", 92]]],
[12.32,14.3,[[12.35, "Songkok, *kucing dah duduk*.", 90]]],
[14.55,18.4,[[14.61, "Adik dah pakai *baju raya*.", 90], [17.1, "Raya, *esok*.", 104]],lb2('9:15 MALAM',17.1)],
[18.73,22.2,[[18.79, "Mak tanya dari *dapur*.", 88], [20.19, "“Zakat fitrah, *dah bayar?*”", 92]]],
[22.46,24.05,[[22.52, "Ayah *diam*.", 104]]],
[24.13,26.3,[[24.19, "Lepas tu, ayah *lari*.", 100]]],
[26.62,32.6,[[26.68, "Mak susun *pinggan*.", 90], [28.75, "Satu, dua, tiga,", 86], [30.67, "empat, *lima*.", 92]]],
[32.83,35.1,[[32.89, "Yang satu tu,", 86], [33.8, "untuk *Along*.", 108]]],
[35.36,36.45,[[35.42, "Telefon *bunyi*.", 96]]],
[36.54,41.4,[[36.6, "“Mak.", 88], [37.89, "Along *kerja* malam ni.", 90], [40.13, "Tak dapat *balik*.”", 90]],lb2('KLINIK · 9:40 MALAM',36.8,600)],
[41.64,45.65,[[41.7, "“Tak apa, *nak*.", 96], [43.82, "Kerja *elok-elok*.”", 96]]],
[46.0,49.95,[[46.06, "Mak letak telefon.", 86], [48.14, "Mak kacau *rendang*.", 92]]],
[50.15,54.5,[[50.24, "*Lama.*", 108], [51.64, "“Asap ni, *pedih mata*,”", 90], [53.14, "katanya.", 84]]],
[54.85,57.95,[[54.91, "Masa tu, *takbir* bergema,", 88], [56.93, "dari surau.", 86]],null,"اللهُ أَكْبَرُ"],
[58.18,62.15,[[58.24, "Allah suruh, *cukupkan*"], [59.74, "*bilangan puasa*,", 96], [60.8, "dan besarkan Dia.", 88]],ruj('SURAH AL-BAQARAH : 185',58.6)],
[62.38,65.5,[[62.44, "Rumah yang bising tu,", 86], [63.91, "tiba-tiba *senyap*.", 104]]],
[65.82,67.9,[[65.88, "Adik tengok luar *tingkap*.", 90]]],
[68.04,70.7,[[68.1, "Rumah sebelah,", 86], [69.18, "ada *satu pelita* saja.", 96]]],
[70.9,72.65,[[70.96, "“Siapa duduk situ, *mak?*”", 92]]],
[72.99,78.2,[[73.05, "“*Tok Wan*.", 100], [74.6, "Anak dia *jauh*.", 88], [76.54, "Dia *sorang-sorang*.”", 92]]],
[78.56,82.35,[[78.62, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS · ADABUL MUFRAD 112',79.2)],
[82.52,87.95,[[82.58, "Bukan orang *beriman*,", 90], [84.08, "yang dia *kenyang*, tapi", 86], [85.56, "jiran sebelah dia, *lapar*.", 88]],ruj('HADIS · ADABUL MUFRAD 112',82.7)],
[88.23,94.2,[[88.29, "Kadang-kadang, jiran kita,", 82], [90.22, "bukan lapar *nasi*.", 90], [92.38, "Dia lapar *kawan*.", 108]]],
[94.52,98.2,[[94.58, "Mak pandang *pinggan Along*.", 88], [97.06, "Mak *bangun*.", 104]]],
[98.49,102.0,[[98.55, "“Tok Wan.", 88], [100.04, "Jom, makan *rumah kami*.”", 94]]],
[102.3,107.05,[[102.36, "Tok Wan *tak jawab*.", 90], [104.37, "Dia cuma,", 86], [105.27, "cari *kopiah* dia.", 100]]],
[107.38,110.6,[[107.44, "Malam tu, *pinggan Along*,", 90], [109.21, "ada orang guna.", 88]]],
[110.81,112.1,[[110.87, "Telefon *bunyi lagi*.", 96]]],
[112.24,114.7,[[112.3, "“Mak, siapa duduk", 86], [113.56, "*tempat Along* tu?”", 94]],panggil('Along',112.2)],
[114.94,119.0,[[115.0, "“Ni *Tok Wan*.", 94], [116.76, "Dia tolong *jaga tempat kau*.”", 82]],panggil('Rumah',112.2)],
[119.35,124.7,[[119.41, "*Ramadan* dah pergi.", 96], [121.6, "Tapi yang *baik* tu,", 88], [122.89, "jangan bagi *ikut sekali*.", 92]]],
[125.03,129.7,[[125.09, "Esok, sebelum pakai baju baru,", 80], [127.41, "tengok *kiri*,", 94], [128.31, "tengok *kanan*.", 94]]],
[129.97,133.7,[[130.03, "Mana tahu, ada *pelita*,", 90], [131.97, "yang menyala *sorang-sorang*.", 90]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=122}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(133.95,134.7,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[137.6,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 17',W/2,994,36,9,EM,a(.8));baris('*Malam Raya*',1090,112,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 17',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t),q=g.createLinearGradient(0,330,0,900);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.25,`rgba(10,6,34,${.5*akh})`);q.addColorStop(.8,`rgba(10,6,34,${.5*akh})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,330,W,570);baris('Selamat Hari Raya,',470,92,a(134.6));baris('*maaf zahir dan batin.*',592,104,a(135.6));hias(660,120,a(136.5));jarak('JUMPA DI EPISOD 18',W/2,724,32,7,KR,a(137.0));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(137.3));jarak('Suara janaan komputer  ·  al-Baqarah 185  ·  Adabul Mufrad 112',W/2,1846,25,1,KR,a(137.6),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
