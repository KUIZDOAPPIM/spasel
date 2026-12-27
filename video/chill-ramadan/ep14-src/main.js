// Chill Ramadan Episod 14 "Hadiah Sepuluh Malam": ucapan asal + dunia 3D (kampung, taman, surau, awan, bilik kitab, padang pasir). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P14 from './sepuluh.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=178,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(0?0:D[n]||J[n]||P6[n]||P7[n]||P5[n]||P8[n]||P9[n])());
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
const KW=Object.values(Q),TG={H:1.3,G:1.28,NN:1.22,U:1.28,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const PR={telefon:P8.telefon(),hadiah:P5.hadiah(),tahun:P14.tahun(),rak:P14.rak(),mahkota:P14.mahkota(),kertas:P14.kertas(),gantung:P14.gantung(),majalah:P14.majalah(),longgok:P14.longgok(),banding:P14.banding(),kitab:B.rehal(null,1),mn1:P9.menara(9,3)(),mn2:P9.menara(12,7)(),mn3:P9.menara(5,11)(),
 zz:BK('Zzz…',{warna:0xd8ccff,ek:1}),tudia:BK('Tu dia!',{ek:-1}),q1:BK('Malam ni!',{ek:-1}),q2:BK('Macam ni!',{ek:1}),q3:BK('Cari malam ni!',{ek:1})};
for(let i=0;i<10;i++){PR['k'+(21+i)]=P14.kotak(21+i);PR['ln'+i]=P7.lentera()}for(let i=1;i<=5;i++)PR['nur'+i]=P9.nur();for(let i=1;i<=4;i++){PR['bt'+i]=BT();PR['kx'+i]=P14.kotak(0,P14.WARNA[i*2%10])}for(let i=1;i<=3;i++)PR['lt'+i]=P7.lentera();
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>165.9?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// ---- pembantu Episod 14 ----
const mixP=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),SATU={hR:[.98,1.92,.62],pR:[1,0,0]};
const nurI=(i,t,x,y,z,k=1,s=.34,ek=.5)=>letak('nur'+i,x,y,z,s).set(t,k,ek);
const fon=(x,z,ry,s,h=[-.42,1.50,1.0],y=0)=>{const d=dunia(x,z,ry,s,h);letak('telefon',d[0],d[1]-.42+y,d[2],.40,ry+PI+.25,.25).set(1)},PF={hL:[-.42,1.38,.78],pL:[-1,-.5,0]};
const lg=(q,m)=>(t,a)=>{const k=ss(m,m+.4,t)*a;g.save();g.globalAlpha=k*.82;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-190,1782,380,84,42);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(q,W/2,1837,36,6,EM,k)};
const TUNJUK=u=>u>0?{hR:[.92,2.05,.55],pR:[1,0,0]}:{hL:[-.92,2.05,.55],pL:[-1,0,0]};
// sepuluh kotak malam di kiri kanan lorong; f(i) -> [buka,cahaya], bl=belakang (nombor tidak kelihatan)
const KZ=i=>-15-i*4.6,KX=i=>lx(KZ(i))+(i%2?1:-1)*(4.9-.10*i),lorong=(t,f,o={})=>{for(let i=0;i<10;i++){const[b,v]=f(i);letak('k'+(21+i),KX(i),0,KZ(i),o.s||1.15,(o.bl?PI:0)+(i%2?-.28:.28)).set(t,b,v,o.ny??1)}};
// barisan sepuluh kotak rapat (dua baris) di hadapan watak
const RAKZ=-1,rakT=(t,on,hari,kecil)=>letak('rak',0,1.35,RAKZ).set({t,on,hari,kecil});
const bintang=(t,x,y,z,k)=>{if(k<=.01)return;for(let i=0;i<4;i++){const a=t*4+i*PI/2;letak('bt'+(i+1),x+Math.cos(a)*1.25,y+.12*S1(t*6+i),z+Math.sin(a)*.8,.26*k,0,0,t*2+i)}};
const RL=(k=1)=>[lw(0,9,13,W2,52*k,40),lw(-8,6,3,W1,18*k,28),lw(8,6,3,W1,18*k,28),lw(0,8,-14,W1,24*k,36)],RO={sh:[0,5,0,20],bl:[-.62,1.05,-1],br:.045,g:t=>({tl:.55}),lp:RL()};
const AO=(bl=[-.5,.9,-1])=>({sh:[0,6,0,20],bl,br:.05,g:t=>({buka:0}),lp:[lw(0,10,16,W2,46,44),lw(-10,6,2,0xc8a0ff,26,34),lw(10,6,2,0xffb0a0,26,34)]});
const SO={sh:[0,2,-5,12],bl:[-.75,.85,-.35],br:.05,lp:[lw(0,9,3,W2,42,44),lw(0,4,-1.4,W1,12,24)]};
const KO=(z,o={})=>({sh:[0,4,z-4,30],bl:[-.30,.92,-1],br:.05,nyala:t=>i=>.85,lp:[lw(lx(z)+2,8,z+11,W2,36,36),lw(-8,7,z-8,W1,26,34),lw(8,7,z-12,W1,26,34),lw(0,12,z-44,W1,56,56)],...o});
const BO={sh:[0,3,1,16],bl:[-.3,.8,-1],br:.05,g:t=>({bara:0}),lp:[lw(1,8,10,W2,40,36),lw(-6,5,3,W1,24,26),lw(6,5,2,W1,24,26),lw(0,6,-12,0xffb060,40,34)]};
const LK={hL:[-.95,.98,.15],pL:[-1,-.3,-.2]};
const syU=(t,a,z,c0,c1,p={})=>[a,z,'surau',c0,c1,t=>{org('U',t,{...duduk,z:-6.6,...syarah(t),...(typeof p==='function'?p(t):p)});TITIK=[0,3.0,-4.6,.2]},SO];
// guru dan murid di surau (ilustrasi umum)
const halaqah=t=>letak('kitab',0,0,-4.9,.72);
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
// 0 tajuk
[0,3.5,'kampung',null,null,t=>{const u=t/3.5,z=-24,x=lx(z);org('A',t,{x:x-2.0,z:z+4.4,ry:PI-.45,s:1.0,hL:[-.80,1.25+.05*S1(t*2),.55],hR:[.80,1.25+.05*S1(t*2+1),.55],hx:-.05});letak('hadiah',x+1.5,0,z-1.0,.62,-.25).set(0,t);letak('nur1',x+1.5,3.4,z-1.0,.7).set(t,.55+.12*S1(t*3),.8);return[x+mix(1.4,.2,u),mix(4.6,5.0,u),mix(-3.2,-5.2,u),x*.6,mix(8.9,8.5,u),-60,48]},{sh:[0,4,-28,26],bl:[-.30,.92,-1],br:.05,nyala:t=>i=>.9,lp:[lw(lx(-24)+2,7,-14,W2,28,28),lw(-12,9,-50,W1,40,50),lw(12,9,-56,W1,40,50),lw(0,14,-100,W2,70,70)]}],
// 1 hadiah terbuka
[3.5,5.45,'kampung',null,null,t=>{const u=(t-3.5)/1.95,z=-26,x=lx(z);letak('hadiah',x,0,z,.74,.12).set(ss(3.75,5.25,t),t);return[x+mix(1.5,.4,u),mix(5.4,5.2,u),z+mix(20,18,u),x+.5,mix(5.3,5.7,u),z,43]},KO(-24)],
// 2 kepada umat
[5.45,8.1,'kampung',null,null,t=>{const u=(t-5.45)/2.65,z=-31,x=lx(z);letak('hadiah',x-.4,0,z+5.5,.36,.12).set(1,t);[['NN',-3.3,-1.6,.25],['A',-2.9,2.2,.35],['C',-1.1,-.2,.12],['N',1.1,-.2,-.12],['S',2.9,2.2,-.35],['Y',3.3,-1.6,-.25]].forEach(([n,X,dz,ry],i)=>{const e=Math.abs(S1(t*4.4+i*.9));org(n,t+i,{x:x+X,z:z+dz,ry,hL:[-.8,1.9+.12*S1(t*5+i),.5],hR:[.8,1.9+.12*S1(t*5+i+1),.5],y:.16*e,mouth:.45,brow:.8,blink:i%2?.05:1})});return[x+mix(-1.4,.3,u),mix(6.6,6.2,u),z+mix(23.5,22,u),x,mix(4.6,4.7,u),z,45]},KO(-29)],
// 3 turun dari langit
[8.1,12.0,'kampung',null,null,t=>{const u=ss(8.0,11.9,t),z=-52,x=lx(z),y=mix(27,1.2,u),X=x+2.2*S1((1-u)*3);letak('hadiah',X,y,z,.62,.5+t*.35).set(0,t);letak('nur1',X,y+1.6,z,1.6).set(t,.7,1);return[mix(4,0,u),mix(9,6.4,u),mix(-14,-24,u),mix(0,x,u),mix(20,6.4,ss(0,1,u)),z,46]},{sh:[0,4,-52,34],bl:[-.42,.80,-1],br:.05,nyala:t=>i=>.85,lp:[lw(0,9,-36,W2,40,44),lw(-12,9,-60,W1,40,50),lw(12,9,-66,W1,40,50),lw(0,14,-100,W2,70,70)]}],
// 4 papan setahun
[12.0,15.6,'awan',null,null,t=>{const u=(t-12)/3.6;letak('tahun',0,.35,4.2).set({t,k:ss(12.0,13.6,t),cari:ss(13.3,13.9,t),laju:2.4});return[mix(3.4,.6,u),mix(8.6,8.4,u),mix(32,31,u),0,mix(8.7,8.7,u),4,45]},AO()],
// 5 penceramah: satu
syU(0,15.6,19.0,[1.5,5.1,8.4,0,3.5,-6.4,40],[.7,5.0,7.2,0,3.5,-6.4,40],t=>({...SATU,hR:[.98,1.92+.10*S1(t*6),.62],brow:.6})),
// 6 354 malam
[19.0,22.95,'awan',null,null,t=>{const u=(t-19)/3.95,q=ss(21.6,22.9,t);letak('tahun',0,.35,4.2).set({t:19.2+(t-19.2)*(1-.0*q),k:ss(19.0,21.2,t),cari:ss(21.2,21.7,t),laju:2.2});HARI=[Math.round(354*ss(19.1,21.2,t)),ss(19.1,19.5,t)*(1-ss(21.5,21.8,t))];return[mix(-3.2,-.4,u),mix(8.4,8.2,u),mix(32,29.8,u),0,mix(8.7,8.4,u),4,45]},AO([.5,.9,-1])],
// 7 jenuh
[22.95,24.95,'taman',null,null,t=>{const u=(t-22.95)/2;letak('longgok',0,0,-4.5,1);org('L',t,{x:0,z:4.6,ry:.05,...tutup,hz:.10*S1(t*7),mouth:.03,marah:-.85,brow:1.3,look:[.5*S1(t*3),.4]});return[mix(1.4,.2,u),mix(5.6,5.4,u),mix(22,20.4,u),0,mix(5.4,5.3,u),0,44]},{sh:[0,4,0,18],bl:[-.62,1.02,-1],br:.045,g:t=>({tl:.5}),lp:RL()}],
// 8 tak jenuh
syU(0,24.95,26.55,[-1.2,5.0,7.6,0,3.5,-6.4,40],[-.6,5.0,6.9,0,3.5,-6.4,40],t=>({hy:.28*S1(t*7.5),hL:[-.80,1.60,.85],hR:[.80+.1*S1(t*7),1.62,.85],brow:.5})),
// 9 bulan Ramadan
[26.55,31.4,'awan',null,null,t=>{const u=(t-26.55)/4.85,e=ss(28.4,30.6,t),rm=ss(28.6,29.5,t);letak('tahun',0,.35,4.2).set({t,k:1,ram:rm,cari:1,laju:2.4,julat:t>28.9?1:0});return[mix(2.2,1.2,u),mix(8.4,8.8,e),mix(31.5,30,e),mix(0,.6,e),mix(8.7,8.6,e),4,45]},AO()],
// 10 pendapat terpencil: satu kitab jauh daripada timbunan
[31.4,35.65,'surau',null,null,t=>{const u=(t-31.4)/4.25,e=ss(32.4,34.8,t);letak('mn1',-2.6,0,-8.3,.62);letak('mn2',-.9,0,-9.0,.62);letak('mn3',-1.9,0,-6.6,.55);const x=mix(1.0,2.9,e),z=mix(-6.6,-3.6,e);letak('kitab',x,0,z,.62,-.25);nurI(1,t,x,2.0,z,.5,.5,.4);return[mix(-1.6,.8,u),mix(6.6,6.8,u),mix(10.5,12.5,u),mix(-.9,.3,e),mix(4.2,4.4,u),-6,43]},SO],
// 11 Nabi kata: masjid dan langit sahaja
[35.65,38.9,'gurun',[-5,10,-22,0,21,-100,44],[-2.5,10.5,-29,0,22,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.21,.36,-1],br:.05,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 12 sepuluh petak terakhir
[38.9,41.25,'awan',null,null,t=>{const e=ss(38.9,40.6,t),x=(8-5.5)*.66;letak('tahun',0,.35,4.2).set({t,k:1,ram:1,ten:ss(38.95,40.0,t),cari:1,julat:2,laju:2.8});return[mix(1.4,x+.4,e),mix(8.6,4.6,e),mix(30,17.3,e),mix(.6,x,e),mix(8.6,4.0,e),4,45]},AO()],
// 13 lorong sepuluh kotak menyala
[41.25,44.0,'kampung',null,null,t=>{const u=(t-41.25)/2.75,z=mix(5,-6,ss(0,1,u));lorong(t,i=>[0,.8*ss(41.4+i*.19,41.7+i*.19,t)],{ny:.4});return[lx(z)*.4+mix(1.2,-.3,u),mix(8.6,7.4,u),z,mix(.2,-.8,u),mix(4.4,4.6,u),z-26,47]},KO(-22,{sh:[0,3,-26,40]})],
// 14 kaedah
[44.0,46.0,'halaman',null,null,t=>{const u=(t-44)/2,x=0,z=5,k=back((t-44.1)/.45);org('L',t,{x,z,ry:0,hL:[-.86,1.36,.80],hR:[.86,1.36,.80],mouth:.45,brow:1,look:[0,-.5],hx:.08,y:.10*Math.abs(S1(t*7))});const d=dunia(x,z,0,1.3,[0,1.02,1.05]);letak('kertas',d[0],d[1]+.05,d[2],.66*Math.max(.02,k),0,-.12);return[mix(1.4,.2,u),mix(5.4,5.1,u),mix(20.5,18.8,u),0,mix(3.9,3.8,u),4,43]},{sh:[0,3,4,14],bl:[-.3,.62,-1],br:.055,lp:HL(1.2).concat([lw(1,7,15,W2,26,30)])}],
// 15 penceramah: sebelum tengok
syU(0,46.0,49.1,[1.4,5.1,8.2,0,3.5,-6.4,40],[.5,5.0,7.0,0,3.5,-6.4,40],t=>({hR:[.62,1.72+.05*S1(t*3),1.0],pR:[1,-.4,0],rR:[0,.2,1],brow:.3})),
// 16 bergantung pada kaedah
[49.1,52.1,'taman',null,null,t=>{const u=(t-49.1)/3,a=.13*S1(t*2.6),dr=.55*ss(51.0,51.25,t),y=9.0-dr,X=4.2*S1(a),bx=8*S1(a);letak('gantung',bx,y,1.2,.92,0,0,a);const s=1.3;const k=Q.L;SC.add(k.g);org('L',t,{x:bx+3.3*S1(a)*.8,z:1.55,y:y-2.62-2.80*s,ry:0,hL:[-.62,2.78,.05],hR:[.62,2.78,.05],pL:[-1,-.2,0],pR:[1,-.2,0],l:[.35*S1(t*4.4),-.35*S1(t*4.4)],mouth:t>51?.5:.12,brow:.9,marah:t>51?0:-.35,look:[0,t>51?.9:.5],hx:-.10});k.g.rotation.z=a*.8;return[mix(1.6,.3,u),mix(5.2,5.0,u),mix(21.5,20,u),0,mix(6.6,6.5,u),1,44]},{sh:[0,3,1,14],bl:[-.62,1.02,-1],br:.045,g:t=>({tl:.6}),lp:TL(1.1)}],
// 17 sebab apa
syU(0,52.1,54.65,[-1.4,5.1,8.0,0,3.5,-6.4,40],[-.5,5.0,6.8,0,3.5,-6.4,40],t=>({brow:t<53.3?.9:.1,marah:t<53.3?0:.12})),
// 18 malas
[54.65,58.1,'kampung',null,null,t=>{const u=(t-54.65)/3.45,z=-22,x=lx(z);org('L',t,{...duduk,x:x-.9,z:z+1,ry:.18,...PF,hR:[.55,.98,.5],mouth:.10+.30*ss(56.2,56.5,t)*(1-ss(57.2,57.5,t)),blink:t>56.3&&t<57.4?.05:.6,hx:.14,look:[-.4,-.6]});fon(x-.9,z+1,.18,1.3,undefined,-.65);[['Y',3.6,0],['A',2.0,1.4],['S',3.9,3.2]].forEach(([n,X,dz],i)=>{const Z=mix(-23,-33,u)-dz;org(n,t+i*.3,{x:lx(Z)+X,z:Z,ry:PI,...jalan(t+i*.3,5.4)})});return[x+mix(1.4,.3,u),mix(5.2,5.0,u),mix(-3.4,-5,u),x+.5,mix(4.2,4.2,u),z,44]},KO(-20)],
// 19 tu dia, rahsia dia!
[58.1,61.7,'taman',null,null,t=>{const u=(t-58.1)/3.6,k=ss(59.3,59.6,t);rakT(t,{27:ss(59.2,59.6,t)},'Kaedah','RAHSIA MALAM INI?');org('L',t,{x:-1.7,z:3.4,ry:mix(PI-.3,.25,ss(59.9,60.2,t)),hR:mixP([.68,.78,.18],[.92,2.35,.35],k),pR:[1,0,0],hL:[-.8,mix(.9,2.2,ss(60.2,60.5,t)),.3],mouth:.5*k,brow:1,y:.32*k*Math.abs(S1(t*6.6))});bl('tudia',t,59.55,2.4,4.0,4.0,.62,0,{g:.6});return[mix(1.2,.2,u),mix(7.4,7.2,u),mix(27.5,26,u),0,mix(7.6,7.5,u),0,44]},RO],
// 20 malam lain tak bangun
[61.7,63.9,'halaman',null,null,t=>{const u=(t-61.7)/2.2,n=.10*S1(t*1.9);[21,22,23,24,25].forEach((q,i)=>letak('k'+q,(i-2)*2.6,0,-.6,1.05,0).set(t,0,0,.25));org('L',t,{...duduk,x:0,z:5,ry:-.05,hL:[-.40,.98,.80],hR:[.40,.98,.80],blink:0,mouth:.10+.12*Math.max(0,S1(t*1.9)),hx:.22+n,hz:.14});bl('zz',t,61.9,2.0,4.7,4.8,.62,0,{});return[mix(1.4,.2,u),mix(6.0,5.6,u),mix(22,20.4,u),0,mix(4.2,4.1,u),3,43]},{sh:[0,3,3,16],bl:[-.3,.62,-1],br:.055,lp:HL(.9).concat([lw(1,7,16,0xb0a8ff,16,30)])}],
// 21 belajar di Syria: bilik penuh kitab
[63.9,66.2,'buku',null,null,t=>{const u=(t-63.9)/2.3;org('R',t,{...duduk,x:0,z:2,ry:.05,...pangku,hx:.20+.03*S1(t*2),blink:.6,look:[.4*S1(t*2.4),-.8]});letak('kitab',0,0,4.5,.70);nurI(1,t,0,2.2,4.3,.35,.5,.3);return[mix(-2.4,-.4,u),mix(6.4,5.8,u),mix(19.5,17.5,u),0,mix(4.0,3.9,u),0,43]},BO],
// 22 para guru
[66.2,69.05,'surau',null,null,t=>{const u=(t-66.2)/2.85;halaqah(t);org('G',t,{...duduk,x:0,z:-7.4,s:1.0,hL:[-.55,1.3+.1*S1(t*2),.85],hR:[.62,1.55+.16*S1(t*2.2),.85],mouth:cakap(t,6,.35),hy:.12*S1(t)});[['R',-2.4,-2.6,PI-.35],['Y',2.4,-2.6,PI+.35]].forEach(([n,x,z,ry],i)=>org(n,t+i,{...duduk,x,z,ry,...pangku,hx:.02}));TITIK=[0,3.4,-6.6,.12];return[mix(1.8,.4,u),mix(7.4,7.0,u),mix(10.8,9.8,u),0,mix(3.6,3.7,u),-6,43]},SO],
// 23 malam ni? macam ni? tidak
[69.05,73.45,'surau',null,null,t=>{const u=(t-69.05)/4.4,no=ss(72.45,72.7,t);[['C',-2.9,.30],['N',0,0],['S',2.9,-.30]].forEach(([n,x,ry],i)=>{const m=[69.2,70.9,71.9][i];org(n,t+i,{x,z:-3.6+(i===1?-.5:0),ry,...(i===1?TUNJUK(1):{hL:[-.55,1.3,.85],hR:[.55,1.3,.85]}),mouth:t>m&&t<m+1&&no<.5?cakap(t,8,.5):.05,marah:-.5*no,brow:.9,hy:.24*no*S1(t*9)})});bl('q1',t,69.3,-1.9,5.7,-4.2,.62,.05,{h:72.35});bl('q2',t,70.95,1.8,7.0,-4.8,.62,-.05,{h:72.35});bl('q3',t,71.95,-.5,8.5,-5.2,.62,0,{h:72.35});return[mix(-1.2,.4,u),mix(6.2,6.0,u),mix(15.6,14.6,u),0,mix(5.5,5.5,u),-4,45]},SO],
// 24 raja segala malam
[73.45,79.8,'gelap',null,null,t=>{const u=(t-73.45)/6.35,m=ss(76.4,77.5,t),e=ss(74.6,76.2,t);for(let i=0;i<10;i++){if(i===5)continue;const a=(i<5?i:i-1)/8*PI-PI,r=4.5;letak('ln'+i,Math.cos(a)*r*.86,.5,-1.0+S1(a)*r*.55+3.0*(0),.62).set(.35+.65*ss(74.8+i*.12,75.4+i*.12,t))}letak('hadiah',0,.3,.6,.60,.15).set(e,t);const y=.3+(7.4*.60)+.95;letak('mahkota',.0,mix(y+3.4,y+.45,m)+.09*S1(t*1.8)*m,.6,1.05*Math.max(.001,ss(76.3,76.8,t)),t*.5).set(m);return[mix(-3.2,.3,u),mix(6.8,6.6,u),mix(21.5,19.5,u),0,mix(6.2,6.6,u),0,45]},{sh:[0,4,0,16],bl:[-.62,1.1,-1],br:.04,g:t=>({bara:0}),lp:[lw(0,9,13,W2,40,38),lw(-7,5,3,0xffb060,24,28),lw(7,5,3,0xffb060,24,28),lw(0,7,-12,0x8a6aff,40,40)]}],
// 25 carilah: budak-budak dengan lentera di lorong kotak
[79.8,83.85,'kampung',null,null,t=>{const u=(t-79.8)/4.05,zc=mix(1,-9,u);lorong(t,i=>{const v=ss(80.6+i*.42,81.1+i*.42,t);return[v,v]},{ny:.6});[['A',-1.7,0,1],['S',1.5,-1.0,1],['N',.0,-3.4,1.02]].forEach(([n,X,dz,s],i)=>{const z=mix(-10,-21,u)+dz,x=lx(z)+X;org(n,t+i*.3,{x,z,ry:PI,s,...jalan(t+i*.3,7.4),hR:[.62,1.15,.72]});pegangL('lt'+(i+1),t,1,x,z,PI,s*(TG[n]||1),.36,1)});return[lx(zc)*.3+mix(1.4,-.2,u),mix(7.6,7.2,u),zc+3,mix(.2,-.9,u),mix(4.8,4.9,u),zc-24,46]},KO(-22,{sh:[0,3,-24,40]})],
// 26 tiap-tiap malam kita hidupkan
[83.85,85.85,'kampung',null,null,t=>{const u=(t-83.85)/2,z=-31,c=lx(z);[['NN',-3.3,.6],['A',-1.2,-.5],['S',1.0,-.4],['Y',3.2,.7]].forEach(([n,X,dz],i)=>org(n,t+i,{...duduk,x:c+X,z:z+dz,ry:PI-X*.03,...doa,hx:-.18}));return[c+mix(1.4,0,u),mix(5.2,5.8,u),mix(-12.5,-13.5,u),c*.5,mix(7.0,8.4,u),-60,47]},{sh:[0,4,-38,34],bl:[-.12,.86,-1],br:.055,nyala:t=>i=>ss(83.7+(i%8)*.16,84.0+(i%8)*.16,t),lp:[lw(2,8,-20,W2,30,32),lw(-12,9,-54,W1,40,50),lw(12,9,-58,W1,40,50),lw(0,14,-100,W2,60,70)]}],
// 27 pengalaman para ulama
[85.85,88.05,'buku',null,null,t=>{const u=(t-85.85)/2.2;letak('kitab',0,0,3.2,1.35);nurI(1,t,0,3.9,3.0,ss(86,87,t),.42,1);return[mix(2.6,.6,u),mix(7.4,6.6,u),mix(17,15,u),0,mix(4.4,4.5,u),1,43]},BO],
[88.05,91.6,'buku',null,null,t=>{const u=(t-88.05)/3.55,z=mix(10,1,u);nurI(1,t,.8*S1(t*1.3),5+.5*S1(t*2),z-13,1,.55,1);return[mix(-1.2,.8,u),mix(6.2,7.2,u),z,0,mix(6.4,7.6,u),z-20,50]},{...BO,lpT:t=>{const z=mix(10,1,(t-88.05)/3.55);return[lw(0,8,z-3,W2,34,34),lw(0,6,z-13,0xffc060,44,30),lw(-5,5,z-9,W1,22,26),lw(5,5,z-18,W1,30,30)]}}],
// 28 kaedah 1
[91.6,99.45,'taman',null,null,t=>{const u=(t-91.6)/7.85,v=ss(98.3,98.7,t);rakT(t,{29:v},'Ahad / Rabu');org('A',t,{x:-2.4,z:3.2,ry:mix(PI-.35,.3,v),hR:mixP([.68,.9,.3],[.92,2.2,.4],v),mouth:.45*v,brow:.8,y:.2*v*Math.abs(S1(t*6))});org('S',t,{x:2.3,z:3.3,ry:mix(PI+.35,-.3,v),hL:mixP([-.68,.9,.3],[-.92,2.2,.4],v),mouth:.45*v,brow:.8,y:.2*v*Math.abs(S1(t*6+1))});return[mix(2.6,-.3,u),mix(8.0,7.2,u),mix(28.5,25.6,u),0,mix(7.8,7.7,u),0,44]},RO],
[99.45,104.45,'taman',null,null,t=>{const u=(t-99.45)/5,v=ss(103.2,103.6,t);rakT(t,{21:v},'Isnin');org('L',t,{x:.6,z:3.6,ry:.05,...PF,hR:[.42,1.42+.05*S1(t*9)*(v>0?1:0),.90],hx:.14,look:[-.2,-.8*(1-v)+.6*v],mouth:.25*v,brow:.7});fon(.6,3.6,.05,1.3);return[mix(-2.6,-.4,u),mix(7.6,7.2,u),mix(26.8,25.0,u),-.2,mix(7.7,7.6,u),0,44]},RO],
[104.45,109.9,'taman',null,null,t=>{const u=(t-104.45)/5.45,v=ss(108.8,109.2,t);rakT(t,{27:v},'Selasa / Jumaat');org('C',t,{x:-2.2,z:3.6,ry:mix(PI-.3,.3,v),s:1.12,...(v>.5?TUNJUK(1):{}),mouth:.5*v,brow:.9});org('N',t,{x:2.2,z:3.6,ry:mix(PI+.3,-.3,v),s:1.12,...(v>.5?TUNJUK(-1):{}),mouth:.5*v,brow:.9});return[mix(2.4,.1,u),mix(7.4,7.2,u),mix(26.6,24.8,u),0,mix(7.7,7.6,u),0,44]},RO],
[109.9,112.05,'taman',null,null,t=>{const u=(t-109.9)/2.15,v=ss(111.4,111.75,t);rakT(t,{25:v},'Khamis');org('Y',t,{x:-1.4,z:3.4,ry:mix(PI-.3,.25,v),...dada,mouth:.3*v,brow:.7});return[mix(-1.8,-.6,u),mix(7.4,7.2,u),mix(25.4,24.6,u),0,mix(7.7,7.6,u),0,44]},RO],
[112.05,119.25,'taman',null,null,t=>{const u=(t-112.05)/7.2,v=ss(116.4,116.8,t)*(1-ss(117.5,117.9,t)),w=ss(117.9,118.5,t);rakT(t,{23:Math.max(v,w),21:w,25:w,27:w,29:w},t<117.7?'Sabtu':'Kaedah 1',t<117.7?undefined:'ITULAH');org('L',t,{x:2.0,z:3.5,ry:mix(PI+.3,-.2,w),hL:mixP([-.68,.85,.2],[-.9,2.2,.3],w),hR:mixP([.68,.85,.2],[.9,2.2,.3],w),mouth:.5*w,brow:.8,y:.3*w*Math.abs(S1(t*6.4))});org('A',t,{x:-2.2,z:3.4,ry:mix(PI-.3,.3,w),...dada,mouth:.2*w,brow:.6});return[mix(2.2,0,u),mix(7.6,7.2,u),mix(26.6,25.2,u),0,mix(7.7,7.6,u),0,44]},RO],
// 29 bukan majalah, dalam kitab
[119.25,123.85,'taman',null,null,t=>{const u=(t-119.25)/4.6,k=ss(120.75,121.35,t),e=ss(120.7,121.6,t);letak('majalah',mix(0,-7,k),4.6-1.5*k*k,1.6,1.25,.12*S1(t*2),0,.10*S1(t*2.3)+1.1*k);if(e>.01){letak('mn1',-2.6,mix(-7,0,e),.0,.72);letak('mn2',2.6,mix(-8,0,ss(120.8,121.8,t)),-.4,.72);letak('kitab',0,mix(-4,0,ss(120.75,121.5,t)),3.0,.95);nurI(1,t,0,3.1,2.8,ss(121.4,122.1,t),.42,1)}return[mix(1.4,.1,u),mix(5.8,5.6,u),mix(20,18.4,u),0,mix(5.0,4.9,u),0,44]},{sh:[0,3,1,16],bl:[-.62,1.02,-1],br:.045,g:t=>({tl:.6}),lp:TL(1.2)}],
// 30 kaedah 2: Jumaat
[123.85,130.65,'taman',null,null,t=>{const u=(t-123.85)/6.8,v=ss(129.2,129.6,t);rakT(t,{29:v},'Jumaat');org('L',t,{x:-1.6,z:3.6,ry:.12,...PF,hR:[.42,1.42,.90],hx:mix(.14,-.05,v),look:[mix(-.2,.6,v),mix(-.8,.8,v)],mouth:.03,marah:-.7*v,brow:mix(.4,1.4,v)});fon(-1.6,3.6,.12,1.3);org('S',t,{x:2.3,z:3.3,ry:mix(PI+.3,-.3,v),mouth:.3*v,brow:.8});return[mix(-2.6,-.2,u),mix(7.8,7.2,u),mix(28,25.2,u),0,mix(7.8,7.6,u),0,44]},RO],
// 31 ada dua
[130.65,136.75,'taman',null,null,t=>{const u=(t-130.65)/6.1,a=ss(133.8,134.1,t),b=ss(135.4,135.7,t);rakT(t,{27:a,29:b},'Jumaat');const h=t<133.8?0:t<135.4?-1:S1((t-135.4)*5+PI*1.5);org('L',t,{x:0,z:3.8,ry:0,hy:.55*h,hL:[-.86,1.0+.45*a,.35],hR:[.86,1.0+.45*b,.35],pL:[-1,-.2,0],pR:[1,-.2,0],rL:[0,1,.2],rR:[0,1,.2],mouth:.03,marah:-.5*a,brow:1.1,look:[.8*h,.5]});bintang(t,0,5.1,3.8,ss(135.6,136,t));return[mix(1.4,0,u),mix(7.0,6.8,u),mix(25.4,22.8,u),0,mix(7.3,7.2,u),0,44]},RO],
// 32 jangan beribadat malam tu saja
syU(0,136.75,140.45,[1.4,5.1,8.2,0,3.5,-6.4,40],[.5,5.0,6.8,0,3.5,-6.4,40],t=>({...SATU,hR:[.98+.10*S1(t*8),1.92,.62],hy:.16*S1(t*6),brow:.1,marah:.12})),
// 33 boleh jadi: 27 dan 29 kosong
[140.45,144.65,'taman',null,null,t=>{const u=(t-140.45)/4.2,a=ss(141.2,141.8,t),b=ss(142.2,142.8,t),s=ss(142.9,143.3,t);letak('k27',-2.45,0,4.0,1.12,.12).set(t,a,0,1);letak('k29',2.45,0,4.0,1.12,-.12).set(t,b,0,1);[[21,-5.4],[23,-1.9],[25,1.9],[22,5.4]].forEach(([n,x],i)=>letak('kx'+(i+1),x,0,-6.5,1.1,0).set(t,0,0,.6));nurI(1,t,.0+3.6*S1(t*2.1),4.6+.4*S1(t*5),-7.5,s,.6,1);org('L',t,{x:0,z:1.6,ry:0,hy:t<142?mix(0,-.5,a):mix(-.5,.5,b)*(1-s),hL:mixP([-.68,.85,.2],[-.95,1.55,.4],b),hR:mixP([.68,.85,.2],[.95,1.55,.4],b),pL:[-1,-.4,0],pR:[1,-.4,0],rL:[0,1,.2],rR:[0,1,.2],mouth:.03,marah:-.7*b,brow:1.2*a,look:[t<142?-.6*a:.6*(1-s),-.5]});return[mix(-1.4,0,u),mix(6.6,6.2,u),mix(22.8,21.6,u),0,mix(4.6,4.6,u),1,44]},{sh:[0,3,0,18],bl:[-.62,1.02,-1],br:.045,g:t=>({tl:.45}),lp:RL(1)}],
// 34 bukan nas qat'i: masjid dan langit
[144.65,149.75,'gurun',null,null,t=>{const u=(t-144.65)/5.1,e=ss(0,1,u);return[mix(5,-2,u),mix(11,13,e),mix(-16,-28,u),0,mix(24,33,e),-100,45]},{sh:[0,6,-90,50],bl:[-.17,.44,-1],br:.05,g:t=>({bayu:.5}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 35 pendapat para ulama
[149.75,151.45,'buku',null,null,t=>{const u=(t-149.75)/1.7;letak('kitab',0,0,3.2,1.35);nurI(1,t,0,3.9,3.0,1,.42,1);return[mix(-2.2,-.8,u),mix(6.8,6.4,u),mix(16,15,u),0,mix(4.4,4.5,u),1,43]},BO],
// 36 kaedah 2: Sabtu, Ahad, Isnin, Selasa, Rabu, Khamis
[151.45,156.2,'taman',null,null,t=>{const u=(t-151.45)/4.75,q=t<153.8,a=ss(152.9,153.2,t)*(1-ss(153.65,153.85,t)),b=ss(155.2,155.5,t);rakT(t,{21:a,27:b},q?'Sabtu':'Ahad');const h=q?-a:-.4*b;org('L',t,{x:.2,z:3.8,ry:0,...PF,hR:[.42,1.42+.10*S1(t*12),.90],hx:.10,hy:.35*h,mouth:.03,marah:-.4,brow:1,look:[.6*h,.2]});fon(.2,3.8,0,1.3);return[mix(-2.2,-.3,u),mix(7.4,7.2,u),mix(25.8,24.8,u),0,mix(7.7,7.6,u),0,44]},RO],
[156.2,160.25,'taman',null,null,t=>{const u=(t-156.2)/4.05,q=t<158.45,a=ss(157.4,157.7,t)*(1-ss(158.3,158.5,t)),b=ss(159.5,159.8,t);rakT(t,{29:a,25:b},q?'Isnin':'Selasa');org('L',t,{x:0,z:3.8,ry:0,hy:.4*S1(t*4),hL:[-.95,2.05,.35],hR:[.95,2.05,.35],pL:[-1,.1,0],pR:[1,.1,0],mouth:.03,marah:-.7,brow:1.2,look:[.7*S1(t*4),.4]});bintang(t,0,5.1,3.8,1);return[mix(2.2,.3,u),mix(7.4,7.2,u),mix(25.6,24.6,u),0,mix(7.7,7.6,u),0,44]},RO],
[160.25,166.1,'taman',null,null,t=>{const u=(t-160.25)/5.85,q=t<162.25,a=ss(161.5,161.8,t)*(1-ss(162.1,162.3,t)),b=ss(164.2,164.55,t),d=ss(162.3,162.7,t);rakT(t,{27:a,21:b},q?'Rabu':'Khamis');const p={x:0,z:3.8,ry:0,hy:.3*S1(t*4.6),hz:.14*S1(t*4.6+1),mouth:.03,marah:-.7,brow:1.2,blink:d>.5?.05:1};org('L',t,d>.5?{...duduk,...p,...pangku,hx:.05}:{...p,...tutup});bintang(t,0,d>.5?4.6:5.1,3.8,1);return[mix(-2.0,0,u),mix(7.4,7.2,u),mix(25.6,24.8,u),0,mix(7.7,7.6,u),0,44]},RO],
// 37 banding
[166.1,170.6,'halaman',null,null,t=>{const u=(t-166.1)/4.5;letak('banding',0,1.0,1).set(clamp((t-166.4)/.36,0,7));return[mix(2.0,0,u),mix(8.6,8.3,u),mix(26.5,25,u),0,mix(8.5,8.6,u),0,44]},{sh:[0,5,1,16],bl:[-.3,.62,-1],br:.055,lp:[lw(0,9,14,W2,50,40),lw(-7,6,4,W1,18,34),lw(7,6,4,W1,18,34)]}],
// 38 buka kesepuluh-sepuluhnya (nombor membelakangi kamera: tiada tarikh dipilih)
[170.6,TAMAT+.1,'kampung',null,null,t=>{const u=ss(170.6,177.4,t),z=mix(3,8,u),f=i=>ss(171.0+i*.27,171.5+i*.27,t);lorong(t,i=>[f(i),f(i)],{bl:1});[['L',.2,-18,1],['A',-1.9,-22,1],['S',2.0,-23,1],['NN',-1.9,-31,1],['Y',1.8,-32,1],['C',-.4,-26.5,.95],['N',.6,-36,.95]].forEach(([n,X,Z,s],i)=>{const m=171.2+i*.25,k=ss(m,m+.4,t);org(n,t+i,{x:lx(Z)+X,z:Z,ry:i%2?-.35:.35,s,hL:[-.9,mix(.9,2.05,k)+.14*S1(t*5+i)*k,.35],hR:[.9,mix(.9,2.05,k)+.14*S1(t*5+i+1)*k,.35],y:.22*k*Math.abs(S1(t*4.8+i)),mouth:.45*k,brow:.9,hx:-.08,blink:(i+Math.floor(t/1.3))%3?1:.05})});for(let i=0;i<5;i++){const k=ss(172+i*.4,173+i*.4,t);nurI(i+1,t+i*3,KX(i*2)*.9,3+mix(0,7+i*1.1,ss(172+i*.4,176.5,t))+.3*S1(t*1.4+i),KZ(i*2),k,.45,1)}return[lx(z)*.3+mix(1.2,0,u),mix(9.4,11,u),z+mix(2,3,u),-.3,mix(6.0,7.4,u),-22,mix(46,48,u)]},KO(-20,{sh:[0,4,-24,40],nyala:t=>i=>1})]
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
 if(n!=='jalan'){const p=op.pg?op.pg(t):0;s.langit.u.pg.value=p;s.c0??=s.fog.color.clone();s.fog.color.copy(s.c0).lerp(_a.set(0xe0a08c),p);s.sun.color.set(0xa9b4ff).lerp(_a.set(0xffd2a0),p);s.hemi.color.set(0x8d84e6).lerp(_a.set(0xd0b8e0),p)}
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
[3.62,5.35,[[3.7, "*Lailatul Qadar*", 100], [4.5, "ialah *hadiah*", 92]]],
[5.42,8.0,[[5.47, "kepada umat"], [6.2, "*Nabi Muhammad ﷺ*", 96]]],
[8.15,11.95,[[8.2, "yang bahkan *tidak diberikan*"], [9.9, "hadiah ini kepada"], [10.7, "mana-mana *Nabi lain*.", 84]]],
[12.05,15.5,[[12.1, "Jadi, setahun ada"], [13.5, "*satu malam* ja", 104], [14.6, "Lailatul Qadar."]]],
[15.62,18.9,[[15.68, "Setahun, *satu malam* sahaja", 84], [17.27, "*Lailatul Qadar*.", 96]]],
[19.03,21.8,[[19.08, "Bulan Islam, *354 hari*", 88], [20.3, "bulan Islam."]]],
[21.85,22.85,[[21.88, "*Satu* ja Lailatul Qadar.", 88]]],
[22.97,24.85,[[23.0, "*“Oh, jenuh carilah, ustaz!”*", 88]]],
[24.98,26.5,[[25.0, "*Tak jenuh.*", 108]]],
[26.6,30.05,[[26.65, "Sebab Lailatul Qadar ini"], [28.0, "berlaku pada"], [28.9, "*bulan Ramadan*.", 100]]],
[30.15,31.35,[[30.19, "Dia *bukan* sepanjang tahun tu.", 84]]],
[31.45,35.55,[[31.5, "Ada pendapat *sepanjang tahun*,", 80], [33.0, "tapi pendapat tu"], [34.0, "*sangat terpencil*.", 92]]],
[35.68,38.85,[[35.72, "Nabi ﷺ kata, *carilah*", 88], [36.8, "Lailatul Qadar tu"], [37.6, "*10 malam yang terakhir*.", 88]],ruj('HADIS RIWAYAT BUKHARI 2020',36.2)],
[38.95,41.2,[[39.0, "Nabi ﷺ sebut pula"], [39.7, "*sepuluh malam*.", 104]]],
[41.3,43.95,[[41.35, "*Sepuluh malam yang terakhir*", 88], [42.6, "pula Nabi ﷺ sebut."]]],
[44.02,45.95,[[44.07, "*Kaedah* mencari", 92], [44.9, "Lailatul Qadar."]]],
[46.05,49.05,[[46.1, "Sebelum tengok *kaedah* ni,"], [47.42, "suka saya sebut:"]]],
[49.15,52.05,[[49.2, "tak perlulah *bergantung sangat*", 84], [50.6, "dengan kaedah ni."]]],
[52.15,54.6,[[52.2, "Sebab apa saya sebut macam tu?"], [53.3, "Sebab *saya tak suka*,", 88]]],
[54.72,58.0,[[54.77, "saya *tak mahu*", 88], [55.6, "orang-orang kita *malas*.", 88]]],
[58.15,61.65,[[58.2, "Bila dia tengok kaedah,"], [59.35, "habis dia kata, *“Tu dia!", 88], [60.4, "*Rahsia dia!”*", 100]]],
[61.75,63.8,[[61.8, "Malam lain *tak bangun*.", 96]]],
[63.95,66.15,[[64.0, "Dan sepanjang saya"], [64.8, "belajar di *Syria* dulu,", 88]]],
[66.25,69.0,[[66.3, "saya *tak pernah dengar*", 88], [67.5, "daripada mulut para ulama Syria"]]],
[69.08,72.35,[[69.13, "“Lailatul Qadar *malam ni*,"], [70.8, "kaedah dia *macam ni*,"], [72.0, "cari *malam ni*.”"]]],
[72.42,73.4,[[72.46, "*Tidak.*", 124]]],
[73.55,79.7,[[73.6, "Kami ditarbiah, Lailatul Qadar itu", 78], [76.3, "ialah *raja segala malam*", 92], [78.27, "kepada umat Nabi Muhammad ﷺ."]]],
[79.9,83.8,[[79.95, "Maka *carilah* dia pada", 88], [80.9, "sepuluh malam yang terakhir."], [82.5, "*Sepuluh malam.*", 100]]],
[83.86,85.8,[[83.9, "*Tiap-tiap malam*", 100], [84.7, "kita *hidupkan*.", 96]]],
[85.92,89.8,[[85.97, "Cuma, *pengalaman para ulama*,", 84], [88.15, "pengalaman para ulama kita,"]]],
[89.88,91.55,[[89.92, "para ulama *Ahli Sunnah", 88], [90.5, "*Wal Jamaah*:", 88]]],
[91.68,99.35,[[91.73, "Jika awal Ramadan *Ahad atau Rabu*,", 76], [95.0, "Lailatul Qadar diharapkan, insya-Allah,", 76], [97.1, "pada *malam 29*.", 96]],lg('KAEDAH 1',92.0)],
[99.5,104.4,[[99.55, "Kalau mula hari *Isnin*,", 84], [102.3, "maka *malam 21*.", 96]],lg('KAEDAH 1',99.6)],
[104.5,109.8,[[104.55, "Kalau *Selasa atau Jumaat*,", 84], [108.4, "maka *malam ke-27*.", 96]],lg('KAEDAH 1',104.6)],
[109.95,112.0,[[110.0, "Jika hari *Khamis*,", 84], [110.9, "maka *malam ke-25*.", 96]],lg('KAEDAH 1',110.0)],
[112.1,117.5,[[112.15, "Dan jika *Sabtu*, Lailatul Qadar,", 80], [114.6, "insya-Allah,"], [115.7, "pada *malam ke-23*.", 96]],lg('KAEDAH 1',112.2)],
[118.0,119.2,[[118.05, "Itu *kaedah pertama*.", 100]]],
[119.3,123.7,[[119.35, "Ini bukan dalam *majalah* disebut,", 80], [120.95, "dalam *kitab yang pelbagai*.", 88]]],
[123.95,130.55,[[124.0, "Jika awal Ramadan bermula *Jumaat*,", 76], [126.9, "maka Lailatul Qadar diharapkan", 76], [128.8, "pada *malam ke-29*.", 96]],lg('KAEDAH 2',124.2)],
[130.7,136.7,[[130.75, "Ada *dua*. Ramadan start *Jumaat*,", 80], [133.25, "ada ulama kata *27*,", 88], [134.6, "ada ulama kata *29*.", 88]]],
[136.85,140.35,[[136.9, "Tapi *jangan* beribadat", 92], [138.2, "*malam tu saja*.", 100]]],
[140.55,143.5,[[140.6, "Boleh jadi dak, *tak jadi*", 88], [141.6, "malam 27 dengan malam 29?"]]],
[143.58,144.6,[[143.62, "*Boleh jadi.*", 112]]],
[144.72,149.65,[[144.77, "Kerana ini *bukan nas*", 92], [146.2, "*yang qat’i*", 92], [147.3, "daripada Nabi ﷺ."]]],
[149.8,151.4,[[149.85, "Ini *pendapat para ulama*.", 92]]],
[151.6,153.75,[[151.62, "Jika bermula hari *Sabtu*,", 80], [152.5, "maka *malam 21*.", 92]],lg('KAEDAH 2',151.6)],
[153.9,156.15,[[153.93, "Jika *Ahad*,", 84], [154.6, "maka *malam ke-27*.", 92]],lg('KAEDAH 2',153.9)],
[156.3,158.4,[[156.33, "Jika hari *Isnin*,", 84], [157.0, "maka *malam 29*.", 92]],lg('KAEDAH 2',156.3)],
[158.5,160.2,[[158.53, "Jika *Selasa*,", 84], [159.1, "maka *malam 25*.", 92]],lg('KAEDAH 2',158.5)],
[160.3,162.2,[[160.33, "Jika *Rabu*,", 84], [161.0, "maka *malam 27*.", 92]],lg('KAEDAH 2',160.3)],
[162.35,166.0,[[162.4, "Jika *Khamis*,", 84], [163.4, "maka *malam ke-21*.", 92]],lg('KAEDAH 2',162.4)],
[166.3,170.5,[[166.4, "Dua kaedah. *Tujuh hari.*", 88], [168.9, "*Semuanya tak sama.*", 100]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=122}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(170.9,171.7,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[175.6,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 14',W/2,994,36,9,EM,a(.8));baris('*Hadiah Sepuluh Malam*',1086,92,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 14',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MALAM',W/2,1690,40,12,KR,al);baris('*'+n+'*',1640,190,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t);baris('Jangan pilih satu malam.',430,84,a(171.2));baris('*Hidupkan sepuluh.*',556,116,a(172.2));hias(622,120,a(173.0));jarak('JUMPA DI EPISOD 15',W/2,686,32,7,KR,a(173.6));jarak('CHILL RAMADAN',W/2,740,25,8,EM,a(173.9));jarak('Suara: penceramah dalam klip asal',W/2,1812,27,1,KR,a(174.2),'center',500);jarak('Klip asal: TikTok @izzahalfaroqiah  ·  Gambaran simbolik',W/2,1852,25,1,KR,a(174.4),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
