// Chill Ramadan Episod 21 "Syawal Enam": suara janaan komputer + dunia 3D (rumah raya, pejabat, bandar, halaman, rumah nenek). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {titis,hatiK} from './jari.js';import {jemaah,tidur} from './tarawih.js';import * as P19 from './tong.js';import * as P20 from './kerusi.js';import * as P18 from './rindu.js';import * as P21 from './ketupat.js';import * as P17 from './raya.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const W=1080,HH=1920,V0=3.4,TAMAT=142,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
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
Q.NT=O('tudung',0x8f6fc0,{...DW,tdg:0xf6c2cc,trim:0xf3dca6,kaca:true,kulit:0xd69a6c}); // nenek di rumah
Q.PL=O('songkok',0x7a3fa0,{...DW,sampin:0xc8902a,janggut:0x4a3a44,kulit:0xc98f62}); // Pak Long
Q.MN=O('tudung',0xe0607a,{...DW,tdg:0x7fd0b0,trim:0xffe6b0,kulit:0xe0a878}); // Mak Ngah
{const p=Q.LR.prt=new T.Group();p.add(sph(.60,mat(0x2aa39a,{roughness:.8}),0,0,0,[1.02,.92,.92],36));for(const y of[.26,.02,-.22])p.add(sph(.045,mat(0xf3cf7a,{metalness:.35,roughness:.3}),0,y,.545*Math.sqrt(1-y*y*2.2)+.02));p.position.set(0,1.10,.16);p.visible=false;Q.LR.tor.add(p)} // perut raya
const KW=Object.values(Q),TG={LR:1.3,H:1.3,G:1.28,NN:1.22,U:1.28,AY:1.3,NT:1.24,PL:1.3,MN:1.24,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const KC=(f)=>{const k=new K();f(k);return k.jadi()};
const PR={kad1:P21.kad('Angah'),kad2:P21.kad('Nenek','#8f5fb0'),kal:P21.kalS(),bul:P21.bulanS(),hd:P21.hidR(),bkr:P21.balangR(),prt:P21.papanRT(),pj:P21.pejabat(),ik:P21.ikan(),btn:P21.butang(),bau:P21.bau(),kt:P21.ketu(),kt2:P21.ketu(),kt3:P21.ketu(),
 mj:P20.mejaB(),jd:P20.jamD(),tel:P8.telefon(),kuc:P15.kucing(),bg1:P19.begP(0x3f7ac8),mejaK:MJ(3.0,.9,1.8,0xc98a4e),mejaR:MJ(4.6,.9,2.0,0xc98a4e),mejaP:MJ(7.4,1.0,2.0,0xb5733c),rdg:P17.rendang(),asp:P17.asapM(),ls:P17.langsir(),png:P17.pinggan(0x3f86c8),
 lt1:P7.lentera(),nur:P9.nur(),lb:P18.labah(),srg:P18.sarang(),td:tidur(),bilik:P15.bilik(),aw1:P15.awanP(3),aw2:P15.awanP(8),aw3:P15.awanP(5),gem:P15.gema(),
 tkr:KC(k=>{k.b(6.4,.06,3.6,0xa8405f,0,0,0,{r:.95});k.b(6.0,.07,3.2,0xf0dcc0,0,.005,0,{r:.95});for(let i=0;i<9;i++)k.b(.22,.08,3.2,i%2?0x3f9a8a:0xe9b04e,-2.6+i*.65,.005,0,{r:.95})}),
 ang:BK('Angaaah…',{warna:0xffd8a8}),trr:BK('Trrring!',{warna:0xd8f0ff}),esk:BK('Esok lah!',{warna:0xe4f6b8})};
for(let i=1;i<=5;i++){PR['k'+i]=P20.kerusi(false);PR['nur'+i]=P9.nur();PR['kg'+(i-1)]=P17.ketupat()}for(let i=0;i<7;i++)PR['le'+i]=P7.lentera();for(let i=0;i<4;i++)PR['rk'+i]=P6.rumahKecil();for(let i=0;i<2;i++)PR['krm'+i]=KC(k=>k.a(new T.CapsuleGeometry(.11,.18,6,12),0x5a2a18,0,0,0,{rz:.6,r:.25}));
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null;Q.LR.prt.visible=false};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>135?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// ---- pembantu Episod 21 ----
const lb2=(q,m,w=430)=>(t,a)=>{const k=ss(m,m+.35,t)*a;g.save();g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(typeof q==='function'?q(t):q,W/2,1836,40,5,EM,k)};
const DS=(k=1)=>[lw(0,9.5,4,W2,44*k,44),lw(-5,6,2,W1,16*k,26),lw(5,6,1,W1,16*k,26)];
const DO=(o={})=>({sh:[0,2,-5,14],bl:[.33,.42,-1],br:.07,lp:DS(),...o});
const DK=(o={})=>({sh:[0,2,-5,14],bl:[.33,.42,-1],br:.055,lp:[lw(1,9.5,4,0xbcb4ff,30,44),lw(-4.5,5.5,-1,0xffc890,15,20),lw(5,7,-6,0x8f8aff,16,26)],...o});
const HM=(rumah=1,o={})=>({sh:[0,3,2,20],bl:[-.20,.52,-1],br:.055,g:t=>({rumah,buka:0,pelita:z=>1}),lp:[lw(0,7,11,W2,40,30),lw(0,8.5,-8.5,W1,34*rumah,34),lw(-7,8,8,0x9a90ff,24,40)],...o});
const DM=(k=1,x=2,z=1)=>[lw(0,9,5,0x9a90ff,30*k,46),lw(x,5,z,0xffb860,20*k,22),lw(5,8,-3,0x8aa0ff,20*k,34)];
const ZM=-5,AA=PI,AI=PI+1.12,AL=PI-1.12,AD=PI+2.12,AC=PI-2.12,tpt=(a,r=3.3)=>[r*S1(a),ZM+r*Math.cos(a),a+PI];
const YK={I:.60,NT:.62,MN:.60,D:.80,C:.80},kd=(n,t,x,z,ry,p={})=>org(n,t,{x,z,ry,l:[-1.38,-1.38],...p,y:(YK[n]??.50)+(p.dy||0)});
const atas={hL:[-.42,1.30,1.02],hR:[.42,1.30,1.02],pL:[-1,-.3,0],pR:[1,-.3,0]},riba={hL:[-.36,1.02,.74],hR:[.36,1.02,.74]};
const lam=(t,m,d=.3)=>ss(m,m+d,t),cam3=(t,a,z,A,Z)=>{const u=clamp((t-a)/(z-a));return A.map((v,i)=>mix(v,Z[i],u))};
const jm=(x,y,z,s,o)=>letak('jd',x,y,z,s).set(o);
// ketupat di atas lantai atau meja
const kt=(t,x,y,z,s=1,ry=0,o={},n='kt')=>letak(n,x,y,z,s,ry).set({t,buka:kelip(t,4),...o});
const mjk=(L=[AA,AI,AL])=>{letak('mj',0,0,ZM);L.forEach((a,i)=>{const[u,v,r]=tpt(a);letak('k'+(i+1),u,0,v,1,r)})};
const duk=(n,t,a,p={})=>{const[x,z,ry]=tpt(a);kd(n,t,x,z,ry,{...atas,...p})};
const perut=k=>{const p=Q.LR.prt;p.scale.setScalar(Math.max(.001,k));p.visible=k>.02};
// suap: tangan kanan berulang ke mulut
const suap=(t,f=5)=>{const k=.5+.5*S1(t*f);return{hL:[-.42,1.30,1.02],pL:[-1,-.3,0],hR:[mix(.55,.12,k),mix(1.32,1.98,k),mix(1.05,.98,k)],pR:[1,-.3,0],mouth:.12+.38*Math.abs(S1(t*f+.6)),brow:.7}};
const rayu=t=>({aL:1.2+.3*S1(t*6),aR:2.2+.35*S1(t*9),mul:.35,brow:.8,marah:.15,hz:.10*S1(t*4.2)});
const kunj=(t,a,z,h,hp,o={})=>{mjk();letak('hd',0,2.07,ZM,1);perut(o.pr||.45);duk('LR',t,AA,o.L||{mouth:.4,brow:.8,look:[.3,-.5]});duk(h,t,AI,{mouth:cakap(t,7,.4),brow:.7,hR:[.72,1.75+.12*S1(t*7),.85],...hp});kt(t,2.62,0,-3.0,.92,-.55,rayu(t));return cam3(t,a,z,o.A||[2.0,7.6,13.4,0,4.2,-6,44],o.Z||[.2,7.1,11.6,0,4.2,-6,44])};
const esok=(t,a,z,pr=.6)=>{const u=(t-a)/(z-a);mjk();letak('hd',0,2.07,ZM,1);perut(pr);duk('LR',t,AA,{...suap(t,9),hy:.12*S1(t*3),look:[0,-.2],blink:.7});const[x,,]=tpt(AA);kt(t,1.55,2.07,-6.2,.62,-.45,{aL:.6+.5*Math.abs(S1(t*10)),aR:.6+.5*Math.abs(S1(t*10)),mul:.55,buka:0,brow:.8,sq:.05*Math.abs(S1(t*10))});return[mix(-.9,-.2,u),mix(5.6,5.4,u),mix(3.4,2.2,u),.25,mix(4.1,4.1,u),-7.6,43]};
const tid=(t,x,z,s,n='L')=>{letak('td',x,.05,z,s);baring(n,x-.54*s,.05+1.02*s,z,{s:s/(TG[n]||1)*1.3,blink:0,sq:.025*S1(t*2.2),mouth:.12+.1*S1(t*2.2)})};
const SY=[
// 0 tajuk
[0,3.5,'dalam',null,null,t=>{letak('mejaR',0,0,-6.0,1.0);letak('kad1',-.95,2.55,-6.1,.66,.14,-.10).set(0);kt(t,1.15,.99,-5.8,.86,-.2,{aL:.5,aR:2.2+.35*S1(t*7),mul:.4,brow:.8,hz:.06*S1(t*3),topi:0});return cam3(t,0,3.5,[-1.2,6.4,8.7,0,5.75,-6.2,45],[.3,6.0,7.2,0,5.5,-6.2,45])},DO({lp:[lw(0,8,-1,W2,40,26),lw(2.3,4,-3.5,W1,18,16),lw(-6,6,2,W1,10,26)]})],
// 1 habis Ramadan, Angah semangat
[3.5,5.85,'halaman',null,null,t=>{const u=(t-3.5)/2.35,k=lam(t,4.8,.3),j=.10*Math.abs(S1((t-4.8)*7))*k;org('LR',t,{x:0,z:4,y:j*2,hL:[mix(-.62,-1.0,k),mix(.82,1.92,k),mix(.2,.1,k)],hR:[mix(.62,1.0,k),mix(.82,1.92,k),mix(.2,.1,k)],pL:[-1,-.9,0],pR:[1,-.9,0],rL:[1,0,0],rR:[-1,0,0],mouth:.25+.35*k,marah:.35*k,brow:.6,sq:-.04*k});return[mix(2.2,.2,u),mix(5.8,5.1,u),mix(17.5,14.6,u),0,mix(4.0,4.0,u),4,43]},HM(1)],
// 2 dia nak puasa enam
[5.85,7.95,'dalam',null,null,t=>{const u=(t-5.85)/2.1,k=back(lam(t,6.6,.35));org('LR',t,{x:-1.25,z:-5.6,ry:.25,hR:[.85,1.85,.85],pR:[1,-.4,0],mouth:cakap(t,8,.4),brow:.9,look:[.5,0],hL:[-.62,.95,.3]});letak('kad1',1.25,mix(2.4,3.5,clamp(k)),-5.3,.78*Math.max(.01,k),-.12,0,.03*S1(t*3)).set(0);return[mix(-1.0,0,u),mix(4.9,4.8,u),mix(6.6,5.8,u),.05,3.75,-5.6,43]},DO()],
// 3 Nabi pesan
[7.95,11.35,'gurun',[3.5,10,-20,0,21,-100,45],[-1.5,10.8,-28,0,22.5,-100,44],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 4 Ramadan (pelita besar) + enam pelita kecil = setahun
[11.35,16.8,'dalam',null,null,t=>{const u=(t-11.35)/5.45,f=lam(t,15.1,.7);letak('le6',0,0,-6.3,1.42*lam(t,11.6,.5)+.001).set(lam(t,12.1,.5));for(let i=0;i<6;i++){const m=13.5+i*.2,k=lam(t,m,.3);letak('le'+i,(i-2.5)*.74,0,-3.6-.22*Math.abs(i-2.5),.40*back(k)+.001).set(k)}for(let i=1;i<=5;i++)nurI(i,t,(i-3)*1.35,4.6+.5*S1(t*1.4+i)-.35*Math.abs(i-3),-5.6,.7*f,.16,.5);return[mix(1.2,0,u),mix(5.6,5.2,u),mix(8.6,6.8,u),0,mix(3.3,3.2,u),-5,43]},{sh:[0,2,-5,14],bl:[.33,.42,-1],br:.05,lpT:t=>[lw(0,9.5,3,mix2(0x9a90ff,W2,lam(t,15,.8)),mix(14,34,lam(t,15,.8)),40),lw(0,3.2,-2.2,W1,18,16)]}],
// 5 enam hari je, senang
[16.8,20.65,'dalam',null,null,t=>{const u=(t-16.8)/3.85,k=lam(t,19.6,.3);letak('k1',.65,0,-6.2,1.05,-.08);kd('LR',t,.65,-6.1,-.08,{hL:[-.72,2.62,-.28],hR:k>.5?[.95,1.95,.55]:[.72,2.62,-.28],pL:[-1,.1,0],pR:[1,k>.5?-.6:.1,0],l:[-1.38+.15*S1(t*5),-1.38-.15*S1(t*5)],mouth:t>19.7&&t<20.3?.6:.42,blink:t>18.2&&t<19.6?0:1,brow:.8,hx:-.10,hz:.08*S1(t*2),bow:-.10});letak('kal',-2.35,5.0,-10.2,1.0,0,0,-.03).set(1);return[mix(-1.6,-.1,u),mix(5.2,5.0,u),mix(6.0,4.8,u),.05,mix(3.95,3.95,u),-6.2,43]},DO()],
// 6 yang dia lupa: ketupat
[20.65,23.35,'dalam',null,null,t=>{const u=(t-20.65)/2.7,k=lam(t,21.6,.8),b=t>22.05?Math.exp(-(t-22.05)*4)*S1((t-22.05)*18):0;letak('mj',0,0,-5);kt(t,0,mix(-.9,2.07,k),mix(-7.6,-5.2,k),1.05,0,{aL:mix(.2,1.0,lam(t,22.2)),aR:mix(.2,1.0,lam(t,22.2)),mul:t>22.3?.45:0,marah:.45,mm:0,brow:t>22.2?.6+.5*S1(t*11):0,look:[0,-.1],sq:.12*b});return[mix(.8,0,u),mix(4.8,4.3,u),mix(4.6,1.6,u),0,mix(3.75,3.85,u),-5.4,42]},DO({lpT:t=>[lw(0,1.2,-1.6,0xffb050,30*lam(t,21.4,.6),16),lw(0,9.5,-9,0x9a90ff,26,30),lw(4,7,2,W2,mix(26,14,lam(t,21.2,.6)),30)]})],
// 7-8 rumah Pak Long
[23.35,25.95,'dalam',null,null,t=>{for(let i=0;i<5;i++)letak('kg'+i,-4.2+i*2.1,10.6-.5*Math.abs(i-2)*-.5,-9.6,.72,0,0,.07*S1(t*1.6+i));return kunj(t,23.35,25.95,'PL',{},{pr:.35})},DO()],
[25.95,27.55,'dalam',null,null,t=>esok(t,25.95,27.55,.45),DO()],
// 9-10 rumah Mak Ngah
[27.55,29.85,'dalam',null,null,t=>{letak('ls',0,10.9,-9.35,1.18).set(t);return kunj(t,27.55,29.85,'MN',{hR:[.62,1.55+.1*S1(t*8),1.0]},{pr:.6,A:[-2.0,7.4,13.0,0,4.2,-6,44],Z:[-.2,7.0,11.4,0,4.2,-6,44]})},DO({lp:[lw(0,9.5,4,0xffc8b8,46,44),lw(-5,6,2,0xff9a90,16,26),lw(5,6,1,W1,16,26)]})],
[29.85,31.45,'dalam',null,null,t=>{letak('ls',0,10.9,-9.35,1.18).set(t);return esok(t,29.85,31.45,.65)},DO({lp:[lw(0,9.5,4,0xffc8b8,46,44),lw(-5,6,2,0xff9a90,16,26),lw(5,6,1,W1,16,26)]})],
// 11-12 jamuan pejabat
[31.45,33.9,'dalam',null,null,t=>{letak('pj',0,0,-9.15);return kunj(t,31.45,33.9,'U',{},{pr:.78})},DO({lp:[lw(0,9.5,4,0xf0f4ff,48,44),lw(-5,6,2,0xc8d8ff,16,26),lw(5,6,1,W1,14,26)]})],
[33.9,34.9,'dalam',null,null,t=>{letak('pj',0,0,-9.15);return esok(t,33.9,34.9,.85)},DO({lp:[lw(0,9.5,4,0xf0f4ff,48,44),lw(-5,6,2,0xc8d8ff,16,26),lw(5,6,1,W1,14,26)]})],
// 13 kucing pun buat rumah terbuka
[34.9,38.75,'halaman',null,null,t=>{const u=(t-34.9)/3.85,b=lam(t,36.3,.3);perut(.95);letak('prt',0,0,-2.2,1.42);letak('mejaK',0,0,4.4,.72);letak('ik',.05,.78,4.35,.52,.2);letak('kuc',-1.55,0,3.7,1.18,.35).set({t,mata:kelip(t,1),mul:.35+.25*S1(t*8),hy:.25*S1(t*2),hx:-.05});org('LR',t,{...duduk,x:1.75,z:3.6,ry:-.45,...suap(t,7),mouth:t>37.2?.1:.35,look:[-.5,-.4],brow:.9});kt(t,3.15,0,2.4,.80,-.5,{...rayu(t),aL:1.4});return[mix(1.6,.1,u),mix(5.0,4.9,u),mix(18.0,15.8,u),.15,mix(3.75,3.75,u),3.5,43]},HM(1)],
// 14 kad masih kosong
[38.75,41.15,'dalam',null,null,t=>{const u=(t-38.75)/2.4;letak('kad1',0,3.7,-6.2,1.0,.05*S1(t),0,-.02).set(0);letak('srg',-1.72,5.85,-6.05,.52).set(1);const y=mix(5.4,3.55,ss(39.4,40.5,t))+.12*S1(t*2.4);letak('lb',.95,y,-5.6,.62,-.2).set({t,buka:kelip(t,2),mul:.3,look:[-.4,.1],benang:9});return[mix(-1.0,-.1,u),mix(4.4,4.4,u),mix(3.4,2.2,u),0,mix(4.0,4.05,u),-6.2,43]},DO()],
// 15 butang baju dah tak kuat
[41.15,44.05,'dalam',null,null,t=>{const u=(t-41.15)/2.9,m=42.9,k=clamp((t-m)/.75),v=t>m?0:.03*S1(t*47)*lam(t,42.2,.5);perut(1.12+.06*lam(t,42.2,.6)+v+(t>m?-.04*S1((t-m)*18)*Math.exp(-(t-m)*4):0));org('LR',t,{x:0,z:-5.6,hL:[-1.0,1.32,.30],hR:[1.0,1.32,.30],pL:[-1,-.4,-.3],pR:[1,-.4,-.3],mouth:t>m?.6:.05,marah:t>m?-.5:.1,brow:t>m?1.3:.4,look:[t>m?.5:0,t>m?.1:-.8],hx:t>m?0:.16});if(t>42.0){const q=k<1?[mix(0,2.45,k),1.72+3.4*k-1.75*k*k,mix(-4.35,-3.6,k)]:[2.45+.6*(t-m-.75),3.4-6*(t-m-.75)**2,-3.6];if(t<44)letak('btn',q[0],q[1],q[2],.34,t>m?t*9:0,t>m?t*13:0)}const h=t>m+.75?Math.exp(-(t-m-.75)*4)*S1((t-m-.75)*20):0;kt(t,2.45,0,-5.6,.82,-.35,{aL:.4,aR:t>m+.75?2.4:.4,mul:t>m+.75?.5:.2,mm:t>m+.75?-.6:0,buka:t>m+.75?0:1,hz:-.25*h,sq:.18*h,look:[-.6,.3],brow:.6});return[mix(-.9,.3,u),mix(4.6,4.5,u),mix(5.8,5.4,u),mix(.35,.75,u),3.45,-5.6,43]},DO()],
// 16 dua puluh Syawal, baru gelabah
[44.05,45.6,'dalam',null,null,t=>{const u=(t-44.05)/1.55;letak('kal',0,3.75,-6.2,1.12,0,0,.02*S1(t*6)).set(20);return[mix(.6,0,u),4.2,mix(2.6,1.2,u),0,4.05,-6.2,43]},DO()],
[45.6,47.15,'dalam',null,null,t=>{const u=(t-45.6)/1.55;perut(.6);letak('kal',-2.5,4.6,-10.2,1.0).set(20);org('LR',t,{x:0,z:-5.4,hL:[-.85,2.75,.15],hR:[.85,2.75,.15],pL:[-1,.2,0],pR:[1,.2,0],mouth:.75,marah:-.7,brow:1.4,hz:.10*S1(t*21),lean:.05*S1(t*17),look:[.3*S1(t*15),.1],y:.04*Math.abs(S1(t*19))});return[mix(.5,0,u),4.8,mix(3.6,2.0,u),0,3.95,-5.4,43]},DO()],
// 17 hari pertama: ketupat ikut pergi kerja
[47.15,51.35,'bandar',null,null,t=>{const u=(t-47.15)/4.2,z=mix(-3,3.6,u),p=lam(t,50.35,.18);org('L',t,{x:-.55,z,ry:.04+.9*0,...jalan(t,5.6),hR:[.62,.86,.2],mouth:.10,brow:.5,hy:.75*p,look:[.8*p,0],marah:.35*p});beg2('bg1',-.55,z,.04,1.3,1,.30,.72);const m=lam(t,49.2,.35),y=.12*Math.abs(S1(t*9));if(m>0)kt(t,mix(3.6,1.75,m),y*(1-p),z-1.5,1.0,-.15,p>.4?{aL:.2,aR:.2,look:[.8,.7],mul:0,brow:.9,hz:.02}:{aL:.6+.3*S1(t*9),aR:.6-.3*S1(t*9),mul:.4,brow:.7,marah:.2,look:[-.5,.1],kaki:t*9,hz:.08*S1(t*9)});return[mix(1.5,.4,u),5.0,z+mix(13.6,12.0,u),.35,mix(3.95,3.95,u),z-1,43]},{sh:[0,3,0,16],bl:[-.3,.62,-1],br:.06,pg:t=>.85,lp:BL(1.25)}],
// 18 hari kedua: masuk mimpi
[51.35,53.85,'dalam',null,null,t=>{const u=(t-51.35)/2.5,k=back(lam(t,52.0,.5));letak('bilik',0,-1.75,-10.68);tid(t,1.75,-3.6,.86);letak('aw1',.30,4.55,-4.6,.50*Math.max(.001,k));letak('aw2',-1.55,3.60,-3.6,.13*Math.max(.001,k));letak('aw3',-1.45,3.05,-3.3,.08*Math.max(.001,k));[['kt',.35,1.0],['kt2',-.85,.72],['kt3',1.45,.72]].forEach(([n,x,s],i)=>{const b=Math.abs(S1(t*6.5+i*1.1));kt(t,x,4.95+.30*b*k,-4.3,.62*s*Math.max(.001,k),0,{aL:1.9+.5*S1(t*13+i),aR:1.9-.5*S1(t*13+i),mul:.5,brow:.8,hz:.16*S1(t*6.5+i),sq:.06*(1-b),buka:i?0:1,topi:i===0},n)});return[mix(1.0,0,u),mix(5.9,5.7,u),mix(10.4,9.0,u),mix(.1,0,u),mix(4.25,4.3,u),-3.8,42]},DO({lp:DM(1.5,1.5,2)})],
// 19 hari ketiga: bau rendang panggil nama
[53.85,57.35,'dalam',null,null,t=>{const u=(t-53.85)/3.5,m=lam(t,54.9,.9),k=lam(t,55.7,.6),f=.10*S1(t*4);letak('mejaK',2.15,0,-5.4,.80);letak('rdg',2.15,.88,-5.4,.80);kt(t,3.1,0,-6.6,1.0,-.5,{aL:1.0+.5*S1(t*7),aR:1.0+.5*S1(t*7),mul:.3,brow:.7,marah:.25,look:[-.6,-.3]});letak('bau',0,0,0).set(t,[2.1,1.9,-5.2],[-.75,4.05,-4.3],1,m);org('L',t,{x:-1.55+.35*k,z:-5.6,ry:.42,y:.55*k+f*k,rx:.12*k,hL:[-.8,.95,-.35],hR:[.8,.95,-.35],l:[.5*k,.35*k],blink:k>.5?0:1,mouth:k>.5?.12:.02,brow:.9,hx:-.14*k,look:[.6,0]});bl('ang',t,55.95,.95,5.15,-4.6,.44,0,{g:.6});return[mix(-1.0,.1,u),mix(5.4,5.2,u),mix(7.6,6.7,u),.45,mix(3.75,3.8,u),-5.6,43]},DO()],
// 20 hari keempat, hari kelima
[57.35,59.6,'dalam',null,null,t=>{const u=(t-57.35)/2.25;letak('kad1',0,3.6,-6.2,1.0,.04*S1(t*2),0,.02).set(3+lam(t,57.95,.3)+lam(t,59.0,.3));return[mix(.9,0,u),mix(4.3,4.3,u),mix(3.0,1.8,u),0,3.95,-6.2,43]},DO()],
// 21 dia dah kuat
[59.6,61.0,'dalam',null,null,t=>{const u=(t-59.6)/1.4,j=.12*S1(t*13);org('L',t,{x:-.75,z:-5.4,ry:.05,hL:[-.30,1.42,.70],hR:[.30,1.36,.74],pL:[-1,-.3,0],pR:[1,-.3,0],mouth:.05,marah:.35,brow:.3,blink:.75,hx:-.08,look:[0,0]});kt(t,1.62+j*.6,0,-5.0,1.0,-1.0,{aL:1.25,aR:1.25,fL:.9,fR:.9,mul:.35,mm:.9,buka:0,marah:.8,hz:-.26+j*.3,kaki:t*16});return[mix(.5,.1,u),4.8,mix(5.8,5.2,u),.45,3.7,-5.4,43]},DO()],
// 22 dua puluh sembilan Syawal, tinggal satu lagi
[61.0,64.6,'dalam',null,null,t=>{const u=(t-61)/3.6;letak('kal',-1.35,3.85,-6.3,.84,.12).set(29);letak('kad1',1.42,3.55,-6.0,.80,-.12).set(5);nurI(1,t,2.02,2.78,-5.5,.8*lam(t,63.1,.4)*(.75+.25*S1(t*7)),.13,.5);return[mix(-.9,0,u),mix(4.4,4.4,u),mix(6.4,5.4,u),0,4.0,-6.2,43]},DO({lp:DS(.92)})],
// 23 pukul lima petang, telefon bunyi
[64.6,67.2,'dalam',null,null,t=>{const u=(t-64.6)/2.6,r=lam(t,66.0,.05),k=lam(t,66.6,.3);jm(-2.35,5.55,-10.2,.86,{t,jam:5,buka:1,mul:.2,brow:0,look:[.5,-.5]});letak('mejaK',-1.25,0,-4.9,.86);letak('tel',-1.25+.04*S1(t*61)*r,1.62,-4.75,.42,.30,-.12,.09*S1(t*53)*r).set(1);bl('trr',t,66.0,-.55,3.45,-4.4,.42,0,{g:1});org('L',t,{x:1.35,z:-5.7,ry:-.45,hL:[-mix(.62,.95,k),mix(.82,1.55,k),mix(.2,.95,k)],mouth:r?.25:.05,brow:r?1.2:.5,look:[-.7*r,-.4*r],hy:-.35*r});return[mix(1.2,0,u),mix(5.1,4.9,u),mix(6.4,5.4,u),0,mix(3.8,3.7,u),-5.7,43]},DO({lp:DS(.92)})],
// 24 nenek: datanglah rumah nenek
[67.2,72.05,'dalam',null,null,t=>{const u=(t-67.2)/4.85,x=.1,z=-5.5,ry=-.10;org('NT',t,{x,z,ry,hR:[.86,2.35,.42],pR:[1,-.7,0],hL:[-.62,1.35+.10*S1(t*4),.75],pL:[-1,-.4,0],mouth:t>67.4&&t<71.7?cakap(t,5.5,.42):.12,brow:.9,hz:.06*S1(t*2),look:[-.1,0]});const h=dunia(x,z,ry,TG.NT,[.95,2.42,.42]);letak('tel',h[0],h[1]+.05,h[2],.34,-1.1,0,.12).set(.7);letak('mejaR',2.55,0,-7.6,.9);letak('rdg',2.55,.98,-7.6,.82);letak('asp',2.55,1.6,-7.6,.5).set(t,1);letak('lt1',-2.6,0,-7.2,.62).set(1);return[mix(-1.1,.1,u),mix(4.8,4.7,u),mix(5.6,4.2,u),.25,mix(3.65,3.7,u),-5.6,43]},DO({lp:[lw(0,9,4,W2,36,44),lw(-3,4,-3,W1,18,20),lw(5,6,1,0xb8a8ff,12,26)]})],
// 25 Angah nak jawab, esok lah
[72.05,74.3,'dalam',null,null,t=>{const u=(t-72.05)/2.25,x=-.35,z=-5.4,ry=.10,k=lam(t,72.7,.25);org('L',t,{x,z,ry,hR:[.92,2.42,.42],pR:[1,-.8,-.1],hL:[-.55,.95,.35],mouth:k*(t<73.9?.35:.1),brow:.9,look:[-.5,.4],hz:.08});const h=dunia(x,z,ry,1.3,[1.0,2.50,.42]);letak('tel',h[0],h[1]+.05,h[2],.36,-1.2,0,.12).set(.6);kt(t,-2.25,.10*Math.abs(S1(t*8)),-6.6,1.05,.35,{aL:2.3+.3*S1(t*12),aR:2.3-.3*S1(t*12),mul:.55,brow:.9,marah:.2,look:[.4,.2]});bl('esk',t,73.3,-1.35,5.55,-5.4,.42,0,{g:.6});return[mix(.9,0,u),mix(4.9,4.8,u),mix(4.4,3.2,u),-.4,3.95,-5.6,43]},DO({lp:DS(.92)})],
// 26 tapi nenek kata, perlahan
[74.3,76.55,'dalam',null,null,t=>{const u=(t-74.3)/2.25,x=0,z=-5.5,ry=-.05;org('NT',t,{x,z,ry,hR:[.86,2.35,.42],pR:[1,-.7,0],hL:[-.36,1.25,.80],pL:[-1,-.4,0],mouth:.02,marah:-.55,brow:.7,look:[-.3,-.8],hx:.16});const h=dunia(x,z,ry,TG.NT,[.95,2.42,.42]);letak('tel',h[0],h[1]+.05,h[2],.34,-1.1,0,.12).set(.5);return[mix(-.5,0,u),4.6,mix(2.8,1.2,u),0,3.75,-5.5,42]},DK()],
// 27 tahun ni belum ada orang datang
[76.55,79.8,'dalam',null,null,t=>{const u=(t-76.55)/3.25;mjk([AA,AI,AL,AD,AC]);letak('hd',0,2.07,ZM,1);duk('NT',t,AA,{hL:[-.36,1.15,.85],hR:[.86,2.35,.42],pR:[1,-.7,0],mouth:t<78.95?cakap(t,4,.28):0,marah:-.6,brow:.8,look:[-.2,-.7],hx:.12});const[x,z,ry]=tpt(AA),h=dunia(x,z,ry,TG.NT,[.95,2.42,.42]);letak('tel',h[0],h[1]+.6,h[2],.34,-1.1,0,.12).set(.5);return cam3(t,76.55,79.8,[.5,6.6,9.6,0,4.0,-6,44],[-.8,8.8,14.0,0,4.1,-6,44])},DK()],
// 28 Nabi pesan
[79.8,83.45,'gurun',[-3.5,11,-26,0,22,-100,44],[1.5,10.2,-20,0,21,-100,45],t=>{},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]}],
// 29 kalau dijemput, pergilah
[83.45,85.65,'halaman',null,null,t=>{const u=(t-83.45)/2.2,w=ss(83.4,85.3,t),x=mix(-4.6,-1.15,w),m=w<1;org('G',t,{x:1.55,z:2.6,ry:-.45,hR:[.95,1.75+.14*S1(t*8),.55],pR:[1,-.4,0],hL:[-.7,1.35,.75],mouth:.45,brow:.9,look:[-.6,0]});org('Y',t,{x,z:3.6,ry:mix(1.2,.75,w),...(m?jalan(t,6.4):{}),mouth:.4,brow:.9,look:[.4,.1]});return[mix(-1.6,0,u),mix(5.3,5.1,u),mix(17.6,15.6,u),0,3.95,3,43]},HM(1)],
// 30 kalau tengah puasa, doakan tuan rumah
[85.65,88.45,'dalam',null,null,t=>{const u=(t-85.65)/2.8;letak('tkr',0,.02,-4.9,1.2);org('Y',t,{...duduk,x:-1.35,z:-5.2,ry:.40,...doa,blink:0,mouth:.06+.10*Math.abs(S1(t*4)),brow:.6,hx:-.04});org('G',t,{...duduk,x:1.35,z:-5.2,ry:-.40,...riba,mouth:.40,brow:.8,look:[-.5,0],blink:kelip(t,2)});for(let i=1;i<=3;i++){const v=((t-85.8)*.42+i*.33)%1;nurI(i,t,[-.7,.2,1.3][i-1],2.6+2.6*v,-5.6,.8*S1(PI*v)*lam(t,86.6,.4),.15,.4)}return[mix(1.2,0,u),mix(5.0,4.8,u),mix(5.8,4.8,u),0,3.05,-5,43]},DO()],
// 31 sebulan pusing rumah orang
[88.45,91.45,'halaman',null,null,t=>{const u=(t-88.45)/3,X=mix(-4.2,4.0,u);for(let i=0;i<4;i++)letak('rk'+i,-3.6+i*2.4,.15+.15*(i%2),4.4,.108,.12*(i-1.5));const f=(t-88.45)*1.45,b=Math.abs(S1(f*PI));perut(.55);org('LR',t,{x:X,z:6.6,ry:1.1,s:.46,y:.85*b,l:[.5*S1(f*PI*2),-.5*S1(f*PI*2)],hL:[-.8,2.1,.3],hR:[.8,2.1,.3],mouth:.6,brow:1});const b2=Math.abs(S1((f-.45)*PI));kt(t,X-1.15,.8*b2,6.4,.46,1.0,{aL:2.2,aR:2.2,mul:.5,brow:.9});return[mix(-.6,.6,u),mix(8.6,8.4,u),mix(18.4,17.8,u),mix(-.5,.5,u),mix(2.6,2.6,u),4.6,41]},HM(1)],
// 32 rumah nenek sebelah je; tak pernah singgah
[91.45,95.85,'halaman',null,null,t=>{const u=(t-91.45)/4.4,w=clamp((t-92.6)/2.3),x=mix(-5.4,5.6,w),d=lam(t,94.7,.6);org('NT',t,{x:.55,z:-.6,ry:0,s:1,hR:[mix(.95,.50,d),mix(2.35+.14*S1(t*8),1.0,d),mix(.45,.45,d)],pR:[1,-.3,0],hL:[-.5,1.0,.4],mouth:.35*(1-d),marah:-.6*d,brow:.8,hy:.7*(w-.5),look:[1.2*(w-.5),-.4*d]});org('LR',t,{x,z:4.4,ry:1.35,...jalan(t,9),hR:[.85,2.35,.45],pR:[1,-.7,0],mouth:.45,brow:.6,look:[0,.1],hx:.10});const h=dunia(x,4.4,1.35,1.3,[.92,2.42,.45]);letak('tel',h[0],h[1],h[2],.32,.2,0,.12).set(.5);kt(t,x-1.9,.16*Math.abs(S1(t*9)),4.2,.92,1.0,{aL:.8,aR:2.2,mul:.45,brow:.8,kaki:t*10});perut(.6);return[mix(-1.0,.2,u),mix(5.8,5.6,u),mix(18.0,16.6,u),mix(0,.2,u),4.1,1,44]},HM(1)],
// 33 balang kuih penuh, tak luak
[95.85,98.95,'dalam',null,null,t=>{const u=(t-95.85)/3.1;letak('mejaP',0,0,-5.6);letak('bkr',0,1.09,-5.3,.70);org('NT',t,{x:mix(-1.5,-.7,u),z:-7.2,ry:.1,hR:[.40+.16*S1(t*6),1.62,.98],pR:[1,-.4,0],hL:[-.45,1.45,.95],pL:[-1,-.4,0],mouth:.02,marah:-.35,brow:.6,look:[.2,-.8],hx:.20});return[mix(1.4,.1,u),mix(5.0,4.7,u),mix(4.8,3.8,u),0,mix(3.15,3.15,u),-6,43]},DK()],
// 34 kerusi dah siap susun sejak raya pertama
[98.95,102.45,'dalam',null,null,t=>{mjk([AA,AI,AL,AD,AC]);letak('hd',0,2.07,ZM,1);letak('kal',-2.6,6.6,-10.25,.72).set(29);return cam3(t,98.95,102.45,[1.5,7.8,13.2,0,4.0,-6,44],[-.1,7.2,11.0,0,4.05,-6,44])},DK()],
// 35 "nek, Angah puasa"
[102.45,104.65,'dalam',null,null,t=>{const u=(t-102.45)/2.2,k=lam(t,103.4,.3);org('L',t,{x:1.15,z:-5.3,ry:-.42,hR:[mix(.62,.95,k),mix(.82,2.62,k),mix(.2,-.1,k)],pR:[1,mix(-.5,.2,k),0],mouth:t>102.75&&t<104.35?cakap(t,8,.4):.12,marah:-.35,brow:1,look:[-.5,-.3],hx:.06});org('NT',t,{x:-1.35,z:-5.6,ry:.55,hL:[-.4,1.2,.75],hR:[.4,1.2,.75],mouth:.10,brow:1.0,look:[.4,.2]});return[mix(-.8,.1,u),mix(4.9,4.8,u),mix(5.0,4.2,u),0,3.7,-5.5,43]},DO({lp:DS(.9)})],
// 36 nenek senyum; nenek pun
[104.65,107.35,'dalam',null,null,t=>{const u=(t-104.65)/2.7,k=lam(t,105.0,.4);org('NT',t,{x:0,z:-5.5,ry:.12,hL:[-.30,1.40,.92],hR:[.30,1.40,.92],pL:[-1,-.4,0],pR:[1,-.4,0],mouth:t>106.05&&t<106.9?cakap(t,6,.45):.42*k,brow:.7+.5*k,blink:t>105.2&&t<106.05?0:1,hz:.10*k*S1(t*2.2),look:[.3,0]});return[mix(-.7,0,u),4.7,mix(3.0,1.6,u),0,3.75,-5.5,42]},DO({lp:DS(.95)})],
// 37 nenek pun puasa enam
[107.35,110.15,'dalam',null,null,t=>{const u=(t-107.35)/2.8,k=back(lam(t,108.3,.4));org('NT',t,{x:-1.25,z:-5.8,ry:.30,hR:[.85,1.75,.85],pR:[1,-.4,0],hL:[-.5,1.0,.4],mouth:.40,brow:.9,look:[.5,0]});letak('kad2',1.05,3.35,-5.0,.66*Math.max(.001,k),-.12,0,.02*S1(t*3)).set(5);if(k>.3)nurI(1,t,1.55,2.72,-4.4,.7*(.75+.25*S1(t*7)),.10,.4);return[mix(-.8,.1,u),4.7,mix(4.4,3.4,u),.05,3.75,-5.6,43]},DO({lp:DS(.95)})],
// 38 dari pagi dia tunggu kawan berbuka
[110.15,113.05,'dalam',null,null,t=>{const u=(t-110.15)/2.9,j=mix(8.2,17.2,ss(0,1,u));mjk([AA,AI,AL]);letak('hd',0,2.07,ZM,1);duk('NT',t,AA,{hL:[-.34,1.62,1.0],hR:[.34,1.62,1.0],mouth:.02,brow:.6,marah:-.3,look:[.8,.1],hy:.55,hz:.05*S1(t*1.6)});jm(-2.7,6.0,-10.35,.86,{t,jam:j,buka:kelip(t,1),mul:.05,marah:-.3,look:[.6,-.6]});return cam3(t,110.15,113.05,[1.4,6.8,9.6,-.2,4.15,-6,44],[.2,6.5,8.4,-.2,4.15,-6,44])},DK({lpT:t=>{const v=ss(110.2,113,t);return[lw(1,9.5,4,mix2(0xfff0d8,0xffb890,v),mix(46,32,v),44),lw(-4.5,5.5,-1,0xffc890,15,20),lw(5,7,-6,mix2(0xcfe4ff,0xff9a70,v),24,26)]}})],
// 39 ketupat duduk diam, dia tunggu sama
[113.05,117.05,'dalam',null,null,t=>{const u=(t-113.05)/4,k=lam(t,115.0,.4);mjk([AA,AI,AL]);letak('png',0,2.07,-4.1,.9);duk('L',t,AL,{...riba,mouth:.12,brow:.6,look:[-.5,-.4],hy:.1});duk('NT',t,AI,{...riba,mouth:.15,brow:.7,look:[.5,-.4],hy:-.1});kt(t,0,2.20,-4.1,.84,0,{aL:.12,aR:.12,fL:.5,fR:.5,mul:k?.02:0,marah:-.15,brow:.7,look:[k*.8*S1((t-115)*1.7),k*.3-.1],hz:.02*S1(t*1.5)});jm(-2.7,6.7,-10.35,.70,{t,jam:7.35,buka:1,mul:.1,look:[.6,-.6]});return[mix(.9,0,u),mix(6.6,6.1,u),mix(8.6,7.2,u),0,mix(4.0,4.0,u),-6,43]},DO({lp:DS(.95)})],
// 40 azan; dua biji kurma
[117.05,119.35,'dalam',null,null,t=>{const u=(t-117.05)/2.3,k=lam(t,118.2,.4);mjk([AA,AI,AL]);letak('hd',0,2.07,ZM,1);letak('gem',-1.0,8.0,-10.3,.5).set(t,.5*(1-lam(t,118.4,.5)));const S={hL:[-.42,1.30,1.02],pL:[-1,-.3,0],hR:[mix(.42,.10,k),mix(1.3,1.92,k),1.02],pR:[1,-.3,0],mouth:k>.6?.35:.1,brow:.7,look:[0,-.2]};for(const[n,a,i]of[['L',AL,0],['NT',AI,1]]){duk(n,t,a,S);const[x,z,ry]=tpt(a),h=dunia(x,z,ry,TG[n],[mix(.42,.10,k),mix(1.3,1.92,k),1.18]);letak('krm'+i,h[0],h[1]+(n==='L'?.5:.62),h[2],1.4)}kt(t,0,.45,-8.0,1.15,0,{aL:1.0,aR:1.0,mul:.45,brow:.9});jm(-2.7,6.4,-10.35,.72,{t,jam:7.42,buka:kelip(t,1),mul:.4,look:[.6,-.6]});return[mix(1.2,.1,u),mix(7.2,6.8,u),mix(9.8,8.4,u),0,4.0,-6,43]},DO()],
// 41 satu pinggan rendang, dua orang
[119.35,122.25,'dalam',null,null,t=>{const u=(t-119.35)/2.9;mjk([AA,AI,AL]);letak('png',0,2.07,-4.5,1.15);letak('rdg',0,2.22,-4.5,.56);letak('asp',0,2.8,-4.5,.4).set(t,1);duk('L',t,AL,{...suap(t,5),look:[-.5,-.3]});duk('NT',t,AI,{...suap(t+.5,4.4),look:[.5,-.3]});kt(t,0,.75,-8.0,1.15,0,{aL:1.9+.3*S1(t*7),aR:1.9-.3*S1(t*7),mul:.5,brow:.9,buka:kelip(t,2),hz:.06*S1(t*5)});return[mix(-.8,0,u),mix(6.5,6.2,u),mix(8.4,7.2,u),0,mix(3.95,3.95,u),-6,43]},DO()],
// 42 malam tu kad Angah penuh
[122.25,124.4,'dalam',null,null,t=>{const u=(t-122.25)/2.15;letak('kad1',0,3.65,-6.2,1.0,.04*S1(t*2)).set(5+lam(t,123.75,.35));for(let i=1;i<=5;i++){const v=clamp((t-123.85)/1.2);nurI(i,t,S1(i*1.257)*(.5+2.2*v),3.4+Math.cos(i*1.257)*(.5+2.2*v),-5.7,(t>123.85?1:0)*(1-v),.18,.5)}return[mix(-.8,0,u),4.3,mix(3.0,2.0,u),0,4.0,-6.2,43]},DO({lp:DS(.95)})],
// 43 yang dia ingat, gelak nenek
[124.4,127.25,'dalam',null,null,t=>{const u=(t-124.4)/2.85,g1=lam(t,125.6,.3);org('NT',t,{x:-.95,z:-5.5,ry:.25,hR:[.14,1.95,.92],pR:[1,-.4,0],hL:[-.40,1.15,.72],mouth:.35+.4*g1+.12*S1(t*17)*g1,brow:1,blink:g1>.4?0:1,hx:-.10*g1,hz:.07*S1(t*9)*g1,y:.05*Math.abs(S1(t*12))*g1});org('L',t,{x:1.35,z:-6.0,ry:-.45,...riba,hL:[-.5,1.0,.4],hR:[.5,1.0,.4],mouth:.42,brow:.8,look:[-.6,0],blink:kelip(t,1)});kt(t,2.75,.10*Math.abs(S1(t*7)),-5.2,.80,-.5,{topi:1,aL:2.0+.4*S1(t*9),aR:2.0-.4*S1(t*9),mul:.55,buka:0,brow:.9,hz:.14*S1(t*7)});return[mix(-.6,.2,u),mix(4.8,4.7,u),mix(4.2,3.2,u),mix(.2,.1,u),3.7,-5.6,43]},DO()],
// 44 tak payah berturut pun boleh; yang penting mula
[127.25,131.95,'dalam',null,null,t=>{const u=(t-127.25)/4.7,m=lam(t,130.9,.3);letak('bul',0,4.15,-7.2,.88).set(1+5*clamp((t-128.3)/1.5));org('L',t,{x:-1.55,z:-4.4,ry:.45,s:.70,hR:[.92,2.05,.55],pR:[1,-.5,0],hL:[-.62,.95,.2],mouth:t>127.5&&t<131.6?cakap(t,7,.4):.4,brow:.8,look:[.6,.4]});kt(t,1.75,0,-4.4,.72,-.4,{aL:mix(.4,2.2,m),aR:.4,mul:.4,brow:.8,look:[-.5,.5]});return[mix(1.0,0,u),mix(4.9,4.7,u),mix(6.6,5.6,u),0,mix(3.75,3.75,u),-6.4,43]},DO()],
// 45 cari satu rumah yang kau belum singgah
[131.95,135.65,'halaman',null,null,t=>{const u=(t-131.95)/3.7,z=mix(9.5,4.6,u),x=.75;org('L',t,{x,z,ry:PI-.12,...jalan(t,5),s:1,mouth:0});kt(t,x+1.85,.12*Math.abs(S1(t*7)),z+.2,.95,PI+.2,{aL:.6,aR:.6,kaki:t*8});org('NN',t,{x:-1.75,z:-5.2,ry:.12,hR:[.9,2.2+.15*S1(t*7),.4],pR:[1,-.3,0],mouth:.4,brow:.9});lt(t,x,z,PI-.12,1.3,1);return[mix(1.6,.3,u),mix(6.6,6.2,u),z+mix(14.5,13.6,u),0,mix(5.0,5.4,u),z-6,44]},HM(1,{g:t=>({rumah:mix(.25,1.15,lam(t,133.4,1.4)),buka:lam(t,133.8,.9),pelita:z=>1})})],
// 46 penutup
[135.65,TAMAT+.1,'dalam',null,null,t=>{const u=ss(135.65,141,t);mjk([AA,AI,AL,AD,AC]);letak('hd',0,2.07,ZM,1);duk('NT',t,AA,{hR:[.85,2.35+.16*S1(t*5),.40],mouth:.45,brow:.9,blink:kelip(t,1)});duk('L',t,AL,{hy:.35,mouth:.45,brow:.8,hL:[-.75,2.1+.14*S1(t*5+1),.5]});duk('MN',t,AI,{hy:-.35,mouth:.4,brow:.8});duk('D',t,AD,{hy:-1.0,mouth:.4});duk('C',t,AC,{hy:1.0,mouth:.4});kt(t,0,2.07,-3.7,.56,0,{topi:1,aL:2.1+.3*S1(t*6),aR:2.1-.3*S1(t*6),mul:.5,brow:.9,hz:.08*S1(t*4)});letak('kuc',2.9,0,-1.6,.72,-.5).set({t,mata:kelip(t,3),mul:.3});return[mix(1.8,0,u),mix(8.6,8.9,u),mix(12.6,15.6,u),0,mix(4.4,5.3,u),-6,45]},DO()]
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
[3.65,7.9,[[3.71, "Habis *Ramadan*,", 90], [4.85, "Angah *semangat*.", 92], [5.98, "Dia nak, *puasa enam*.", 92]]],
[8.06,11.3,[[8.12, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS · MUSLIM 1164',8.6)],
[11.59,16.75,[[11.65, "Siapa puasa *Ramadan*,", 86], [13.06, "kemudian ikut *enam* hari Syawal,", 82], [15.14, "macam puasa *setahun*.", 90]],ruj('HADIS · MUSLIM 1164',11.7)],
[17.04,20.6,[[17.1, "*Enam* hari je.", 94], [18.36, "Sebulan punya masa.", 86], [19.88, "*Senang.*", 100]]],
[20.95,23.3,[[21.01, "Yang dia *lupa*,", 92], [22.03, "*ketupat.*", 116]]],
[23.64,27.5,[[24.78, "Rumah *Pak Long*.", 92], [26.06, "“*Esok lah*, mula.”", 94]],lb2('2 SYAWAL',23.7,400)],
[27.64,31.4,[[28.79, "Rumah *Mak Ngah*.", 92], [29.98, "“*Esok lah*, mula.”", 94]],lb2('3 SYAWAL',27.7,400)],
[31.55,34.88,[[32.81, "Jamuan *pejabat*.", 92], [34.02, "“*Esok lah.*”", 100]],lb2('10 SYAWAL',31.6,420)],
[35.04,38.7,[[36.43, "*Kucing* pun,", 92], [37.29, "buat *rumah terbuka*.", 90]],lb2('15 SYAWAL',35.1,420)],
[39.08,44.0,[[39.14, "Kad puasa dia, masih *kosong*.", 84], [41.31, "*Butang* baju dia,", 90], [42.48, "dah *tak kuat*.", 92]]],
[44.37,47.1,[[44.43, "*Dua puluh* Syawal.", 94], [45.73, "Baru dia *gelabah*.", 92]]],
[47.37,51.3,[[47.43, "Hari *pertama*, dia puasa.", 86], [49.43, "*Ketupat*, ikut pergi kerja.", 86]],lb2('PUASA 1',47.5,380)],
[51.56,53.8,[[51.62, "Hari *kedua*,", 86], [52.44, "ketupat masuk *mimpi*.", 90]],lb2('PUASA 2',51.7,380)],
[54.07,57.3,[[54.13, "Hari *ketiga*, bau *rendang*,", 86], [55.89, "panggil *nama* dia.", 92]],lb2('PUASA 3',54.2,380)],
[57.58,60.95,[[57.64, "Hari *keempat*. Hari *kelima*.", 86], [59.77, "Dia dah *kuat*.", 98]]],
[61.2,64.55,[[61.26, "*Dua puluh sembilan* Syawal.", 86], [63.03, "Tinggal, *satu lagi*.", 94]]],
[64.77,67.15,[[64.83, "Pukul *lima* petang,", 88], [66.03, "*telefon* bunyi.", 94]]],
[67.41,72.0,[[67.47, "“Angah. *Datanglah*,", 90], [69.11, "rumah *nenek*.", 92], [70.17, "Nenek ada masak *rendang*.”", 86]]],
[72.22,74.25,[[72.28, "Angah nak jawab,", 86], [73.32, "“*esok lah*”.", 100]]],
[74.44,79.75,[[74.5, "Tapi nenek kata, *perlahan*:", 86], [76.75, "“Tahun ni, *belum ada*", 90], [78.2, "orang datang.”", 90]]],
[80.08,83.4,[[80.14, "Nabi ﷺ *pesan*:", 104]],ruj('HADIS · MUSLIM 1431',80.6)],
[83.64,88.4,[[83.7, "Kalau *dijemput*, pergilah.", 88], [85.85, "Kalau tengah *puasa*,", 86], [87.03, "*doakan* tuan rumah.", 90]],ruj('HADIS · MUSLIM 1431',83.8)],
[88.73,91.4,[[88.79, "*Sebulan*, Angah pusing", 88], [90.29, "rumah *orang*.", 94]]],
[91.64,95.8,[[91.7, "Rumah *nenek*, sebelah je.", 86], [94.11, "Dia *tak pernah* singgah.", 88]]],
[96.21,102.4,[[96.27, "Balang kuih, *penuh*. Tak luak.", 84], [99.23, "*Kerusi* dah siap susun,", 86], [100.79, "sejak raya *pertama*.", 90]]],
[102.78,104.6,[[102.84, "“*Nek.*", 96], [103.47, "Angah *puasa*.”", 96]]],
[104.83,107.3,[[104.89, "Nenek *senyum*.", 92], [106.16, "“Nenek *pun*.”", 108]]],
[107.74,113.0,[[107.8, "Rupanya, nenek pun *puasa enam*.", 82], [110.32, "Dari pagi, dia tunggu", 86], [111.76, "*kawan berbuka*.", 96]]],
[113.33,117.0,[[113.39, "*Ketupat*, duduk diam.", 88], [115.05, "Kali ni, dia *tunggu sama*.", 88]]],
[117.25,122.2,[[117.31, "*Azan.* Dua biji *kurma*.", 90], [119.55, "Satu pinggan *rendang*.", 88], [121.09, "*Dua* orang.", 100]],lb2('WAKTU BERBUKA',117.4,540)],
[122.48,127.2,[[122.54, "Malam tu, kad Angah *penuh*.", 84], [124.61, "Tapi yang dia ingat,", 86], [125.96, "*gelak nenek*.", 104]]],
[127.52,131.9,[[127.58, "Puasa enam, *tak payah*", 88], [129.0, "*berturut* pun boleh.", 88], [130.3, "Yang penting, *mula*.", 94]]],
[132.13,135.6,[[132.19, "Dan cari *satu rumah*,", 90], [133.6, "yang kau *belum singgah*.", 88]]]];
function kapsyen(t){for(const[a,z,L,x,ar]of CAP){if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t);let y=ar?408:x&&L.length===1?478:L.length>2?372:L.length>1&&!x?378:420;if(ar){arab(ar,y-4,ar.length>30?84:118,kel*ss(a,a+.5,t));y+=164}for(const[m,s,sz=78]of L){const k=ss(m,m+.34,t);baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(t,kel*ss(a,a+.4,t))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(135.75,136.45,t);const sj=SY[i][6].pg?SY[i][6].pg(t):0,wt=[mix(10,92,sj),mix(6,30,sj),mix(34,48,sj)].map(Math.round).join(',');{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(${wt},.62)`);q.addColorStop(.55,`rgba(${wt},.38)`);q.addColorStop(1,`rgba(${wt},0)`);g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[139.2,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 21',W/2,994,36,9,EM,a(.8));baris('*Syawal Enam*',1090,112,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 21',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t),q=g.createLinearGradient(0,330,0,900);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.25,`rgba(10,6,34,${.5*akh})`);q.addColorStop(.8,`rgba(10,6,34,${.5*akh})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,330,W,570);baris('Jangan “esok lah”.',470,96,a(136.2));baris('*Hari ni lah.*',592,106,a(137.1));hias(660,120,a(137.8));jarak('JUMPA DI EPISOD 22',W/2,724,32,7,KR,a(138.3));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(138.6));jarak('Suara janaan komputer  ·  Muslim 1164  ·  Muslim 1431',W/2,1846,25,1,KR,a(138.9),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
