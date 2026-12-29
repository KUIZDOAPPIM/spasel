// Teras siri Chill Ramadan (Episod 22 ke atas): dunia, watak, prop, pembantu lakonan, kapsyen automatik dan window.lukis(t). Babak setiap episod ada dalam epNN-src/babak.js.
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as P6 from './pulang.js';import * as P7 from './kata.js';import * as P5 from './mimpi.js';import * as P8 from './ubah.js';import * as P9 from './hidayah.js';import * as P15 from './sahur.js';import {titis,hatiK} from './jari.js';import {jemaah,tidur} from './tarawih.js';import * as P19 from './tong.js';import * as P20 from './kerusi.js';import * as P18 from './rindu.js';import * as P21 from './ketupat.js';import * as P16 from './jari.js';import * as P11 from './malam_dicari.js';import * as PBR from './baru.js';import * as BU from './bina.js';import * as AS from './asas.js';import * as WT from './watak.js';import * as P17 from './raya.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان كريم')));
const EP=new URLSearchParams(location.search).get('ep'),DIR=`/ep${EP}-src/`,js=async f=>(await fetch(DIR+f)).json();
const W=1080,HH=1920,V0=3.4,MUL=await js('mulut.json'),KT=await js('kata.json'),SK=await js('skrip.json'),TAMAT=KT.tamat,AKHIR=KT.akhir+.38,S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(0?0:D[n]||J[n]||P6[n]||P7[n]||P5[n]||P8[n]||P9[n]||P15[n]||P19[n]||PBR[n])());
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
Q.MK=O('tudung',0x4f6fb0,{...DW,tdg:0xe59a6a,trim:0xffe6c0,kulit:0x9a6440}); // mak Naim
{const p=Q.LR.prt=new T.Group();p.add(sph(.60,mat(0x2aa39a,{roughness:.8}),0,0,0,[1.02,.92,.92],36));for(const y of[.26,.02,-.22])p.add(sph(.045,mat(0xf3cf7a,{metalness:.35,roughness:.3}),0,y,.545*Math.sqrt(1-y*y*2.2)+.02));p.position.set(0,1.10,.16);p.visible=false;Q.LR.tor.add(p)} // perut raya
const KW=Object.values(Q),TG={LR:1.3,H:1.3,G:1.28,NN:1.22,U:1.28,AY:1.3,NT:1.24,PL:1.3,MN:1.24,MK:1.22,I:1.24,Y:1.3,L:1.3,R:1.3};
let HARI=null;
// ---- prop ----
const BK=P7.belon,BT=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.cos(a)*q,S1(a)*q)}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffd25a,emissive:0xffa820,emissiveIntensity:.6,roughness:.4}));const g=new T.Group();g.add(m);return g};
const MJ=(w,h,d,c)=>{const k=new K();k.b(w,.18,d,c,0,h,0,{r:.6});for(const u of[-1,1])for(const v of[-1,1])k.b(.2,h,.2,0x8a5a34,u*(w/2-.25),0,v*(d/2-.25),{r:.7});return k.jadi()},KA={kasar:1,kw:0xc8283a,tw:'#ffe6c8'};
const KC=(f)=>{const k=new K();f(k);return k.jadi()};
// prop dibina hanya apabila dipakai; akhiran nombor (nur3, kt2) = salinan baharu
const PR={},PB={kad:()=>P21.kad('Angah'),kal:P21.kalS,bul:P21.bulanS,hd:P21.hidR,bkr:P21.balangR,prt:P21.papanRT,pj:P21.pejabat,ik:P21.ikan,btn:P21.butang,bau:P21.bau,kt:P21.ketu,
 mj:P20.mejaB,jd:P20.jamD,k:()=>P20.kerusi(false),ka:()=>P20.kerusi(),dk:P20.dulangK,cm:P20.cermin,pp:P20.paip,rf:P20.rafia,bk2:P20.buku2,
 tel:P8.telefon,kepompong:P8.kepompong,ramaB:P8.ramaB,kuc:P15.kucing,kucT:P15.kucingT,jamL:P15.jamL,gb:P15.gebar,dapur:P15.dapur,awanA:P15.awanAyam,aw:()=>P15.awanP(3),awB:()=>P15.awanP(8),nasi:P15.nasiP,bilik:P15.bilik,air:P15.airG,gem:P15.gema,
 dinding:P11.dinding,rak:P11.rak,bal:P11.balang,kereta:P11.kereta,penuh:P11.penuh,begK:P11.begK,seribu:P11.seribu,
 td:()=>tidur(),tdY:()=>tidur(0xb8608a),jem:()=>jemaah(),jh:P9.juadah,nur:P9.nur,timbun:B.timbun,hidang:B.hidang,kos:B.kosong,kitab:()=>B.rehal(null,1),bakul:B.bakul,mangkuk:B.mangkuk,
 telB:P16.telB,jr:P16.jari,hantar:P16.butang,gerai:P16.gerai,dl:()=>P16.dulang()(),dlk:()=>P16.dulang(0)(),rehal:P16.rehal,ktk:P16.kotak,nota:P16.nota,cl:P16.cili,ht:()=>hatiK(),htk:()=>hatiK(0xffb84a),ts:titis,
 fonB:P17.fonB,ls:P17.langsir,tgg:P17.tangga,skT:P17.songkokT,kp:P17.kopiah,rdg:P17.rendang,sdk:P17.senduk,asp:P17.asapM,png:()=>P17.pinggan(0x3f86c8),pnm:()=>P17.pinggan(0xe0707a),pnh:()=>P17.pinggan(0x4fa070),pnk:()=>P17.pinggan(0xe9a04e),ktg:P17.ketupat,ktk2:()=>P17.ketupat('#e9b04e','#8fc04a'),pl:()=>P17.pelita(),plt:()=>P17.pelita(1.2),kln:P17.klinik,gbr:P17.gambar,cw:()=>P17.cawan(),cwb:()=>P17.cawan(0x5a9ad0),btl:()=>P17.bantal(),btb:()=>P17.bantal(0x3f8f83),pisah:P17.pisah,
 sj:P18.sejG,mt:P18.sejT,tb:P18.tasbih,lb:P18.labah,srg:P18.sarang,qr:P18.mushaf,rkD:P18.rakD,hb:P18.habukL,rik:P18.riak,kk:P18.kakiS,
 tong:P19.tong,tongb:()=>P19.tong('biru'),gd:P19.geraiD,mf:P19.murtF,mb:P19.murtB,ay:P19.ayamP,ns:P19.nasiB,bd:P19.bandung,bg:()=>P19.begP(),bgb:()=>P19.begP(0x3f7ac8),mk:P19.menaraKuih,rt:P19.roti,ak:P19.airK,pyp:P19.penyapu,snr:P19.senarai,pg:P19.pingganN,bk:P19.bungkusB,dn:P19.daun,
 lt:P7.lentera,le:P7.lentera,neraca:P7.neraca,tabung:P7.tabung,sy:P7.syiling,bunga:P7.bunga,beg:P6.beg,hati:P6.hati,rmh:P6.rumahKecil,tanda:P6.tanda,hadiah:P5.hadiah,jamP:P5.jamPasir,pancar:E.pancar,bt:BT,
 mejaK:()=>MJ(3.0,.9,1.8,0xc98a4e),mejaR:()=>MJ(4.6,.9,2.0,0xc98a4e),mejaP:()=>MJ(7.4,1.0,2.0,0xb5733c),mejaD:()=>MJ(6.6,1.73,2.2,0xc98a4e),
 tkr:()=>KC(k=>{k.b(6.4,.06,3.6,0xa8405f,0,0,0,{r:.95});k.b(6.0,.07,3.2,0xf0dcc0,0,.005,0,{r:.95});for(let i=0;i<9;i++)k.b(.22,.08,3.2,i%2?0x3f9a8a:0xe9b04e,-2.6+i*.65,.005,0,{r:.95})}),
 krm:()=>KC(k=>k.a(new T.CapsuleGeometry(.11,.18,6,12),0x5a2a18,0,0,0,{rz:.6,r:.25}))};
Object.assign(PB,PBR.PBARU,{fon:P8.telefon});
const ambil=n=>{const f=PB[n]||PB[n.replace(/\d+$/,'')];if(!f)throw Error('tiada prop '+n);return f()};
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n]||(PR[n]=ambil(n));SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{HARI=null;TAG=[];TITIK=null;Q.LR.prt.visible=false};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>AKHIR?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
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
// dapur (dinding belakang z=-9.1) dan senduk dari kuali W ke tangan H
const DPL=(k=1)=>[lw(-.2,8,-3.6,W2,27*k,34),lw(1.4,4.2,-4.6,0xffa050,14*k,16),lw(0,8,8,0x9a90ff,14,40)];
const KD=(o={})=>({sh:[0,3,-6,12],bl:[.33,.42,-1],br:.07,g:()=>({tikar:0,mundur:1}),lp:DPL(1.1),...o});
const kacau=(W,H,s=.8)=>{const o=letak('sdk',...W,s),d=new T.Vector3(H[0]-W[0],H[1]-W[1],H[2]-W[2]),l=d.length();o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.multiplyScalar(1/l));o.scale.set(s,l*1.18/2.7,s)};
// watak mengacau rendang di belakang meja: kuali di (x,y,z), watak n di belakangnya
const masak=(n,t,x=0,z=-6.8,p={},f=2.6)=>{letak('mejaK',x,0,z+1.75,1.25);const Y=1.24;letak('rdg',x,Y,z+1.75,1.05);letak('asp',x,Y+.95,z+1.7,.62).set(t,1);const s=TG[n]||1,h=[.42+.14*S1(t*f),1.98,.98+.10*Math.cos(t*f)],H=dunia(x-.1,z,0,s,h);org(n,t,{x:x-.1,z,hR:h,pR:[1,-.4,0],hL:[-.55,1.25,.7],hx:.12,look:[.1,-.6],...p});kacau([x+.14*S1(t*f+.5),Y+.55,z+1.75+.10*Math.cos(t*f+.5)],H)};
// surah suara, sorotan muka dekat: kamera dua pertiga badan
const dekat=(u,x,z,y=3.75,d=6.2,o=.6)=>[mix(x+o,x+o*.1,u),mix(y+.9,y+.8,u),z+mix(d+.9,d,u),x,y,z,43];
const LM=(o={})=>({g:()=>({tp:1}),sh:[0,3,1,18],bl:[-.34,.52,-1],br:.05,lp:[lw(0,8,9,W2,30,30),lw(0,6,-8,W1,26,26),lw(-9,7,6,0x9a90ff,18,36)],...o});
const BP=(o={})=>({sh:[0,3,0,22],arah:[-.55,.62,.62],bl:[-.10,.115,-1],br:.05,pg:t=>1,si:1.7,hi:1.15,g:t=>({tali:.55,isi:1,senja:1}),fk:.42,lp:[lw(0,8,9,0xffe0b8,34,34),lw(-4,6,-8,W2,30,26),lw(4,6,-20,W2,30,30)],...o});
const BN=(o={})=>({sh:[0,3,1,18],bl:[.17,.40,-1],br:.055,g:t=>({tali:.10,isi:0}),lp:[lw(.5,8.5,6.5,0xffcf90,40,26),lw(-7,8,8,0x8f8aff,30,40),lw(4,7,-14,0x7a88ff,16,40)],...o});
const ramai=(t,z0=-7,z1=-54,n=20,k=1)=>{const L=[];for(let i=0;i<n;i++){const d=i%2?1:-1,q=((i*.618+d*t*.018*(1+.3*(i%3)))%1+1)%1,z=mix(z0,z1,q),sx=i%2?1:-1,e=z0>10?0:1-ss(0,.09,q),x=sx*mix(1.0+(i*7%5)*.62,7.4,e),j=(i*7+(i>>1)*3+(i>>2))%6;L.push([j,x,z,mix(d>0?PI*sx*-1:0,d>0?-sx*PI/2:sx*PI/2,ss(0,.35,e)),(j===2?1.0:1.28)*k*ss(1,.96,q),.08*Math.abs(S1(t*4+i))])}letak('jem',0,0,0).set(L)};
const arka=(n,u,a,b,h,s,rz=0)=>{if(u<=0||u>=1)return;const p=letak(n,mix(a[0],b[0],u),mix(a[1],b[1],u)+h*4*u*(1-u),mix(a[2],b[2],u),s,0,0,rz*u);return p};
const fonT=(n,t,x,z,ry,sk,y=0)=>{const q=dunia(x,z,ry,sk,[.86,2.52,.36]);letak('fon',q[0],q[1]+y,q[2],.34*sk,ry+PI/2-.2,0,.16).set(1)};
const sujud=(n,t,x,z,ry,sk=1,y=.09)=>{const q=Q[n],S=(TG[n]||1)*sk,a=2.16,c=Math.cos(a),s=S1(a),hy=1.36+.012*S1(t*1.6),py=hy-.95*c,pz=-.02-.95*s,L=(X,Y,Z)=>{const v=Y-py,w=Z-pz;return[X,v*c+w*s,-v*s+w*c]};SC.add(q.g);q.g.visible=true;q.g.rotation.order='YXZ';q.pose({x:x+S*pz*S1(ry),y:y+S*py,z:z+S*pz*Math.cos(ry),ry,rx:a,s:S,hx:-.60,blink:0,mouth:0,hL:L(-.66,.13,1.32),hR:L(.66,.13,1.32),pL:[-1,-.5,-.8],pR:[1,-.5,-.8],rL:[0,.2,1],rR:[0,.2,1]});q.legs.forEach(l=>l.visible=false);q.eyes.visible=q.mouth.visible=false;letak('kk',x,y,z,S,ry)};
const DM=(k=1,x=2,z=1)=>[lw(0,9,5,0x9a90ff,30*k,46),lw(x,5,z,0xffb860,20*k,22),lw(5,8,-3,0x8aa0ff,20*k,34)];
const ZM=-5,AA=PI,AI=PI+1.12,AL=PI-1.12,AD=PI+2.12,AC=PI-2.12,tpt=(a,r=3.3)=>[r*S1(a),ZM+r*Math.cos(a),a+PI];
const YK={I:.60,NT:.62,MN:.60,MK:.60,D:.80,C:.80},kd=(n,t,x,z,ry,p={})=>org(n,t,{x,z,ry,l:[-1.38,-1.38],...p,y:(YK[n]??.50)+(p.dy||0)});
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
// titik cahaya lembut
let TITIK=null;const CH=[0,1,2].map(i=>{const q=new T.Sprite(new T.SpriteMaterial({map:D.titikT(),color:[0xffd890,0xfff4d8,0xffc070][i],transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));q.sz=[9,4,18][i];q.op=[.36,.45,.14][i];return q});
const _a=new T.Color(),_b=new T.Color();function mix2(a,b,k){return _a.set(a).lerp(_b.set(b),k).getHex()}
// ---------- 2D ----------
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=270;sm.height=480;const sg=sm.getContext('2d',{willReadFrequently:true});
const KR='#faf1de',EM='#f6cf86',PD=.32,UG='#c9bfe8';
function babak3(t,i,al){const[a,z,n,act,op]=SY[i],c0=op.cam?.[0],c1=op.cam?.[1],s=set(n);SC=s;KW.forEach(k=>{k.g.visible=false;k.g.removeFromParent()});Object.values(PR).forEach(p=>{p.visible=false;p.removeFromParent()});reset();U.t.value=t;
 const u=(t-a)/(z-a),e=op.ez?ss(0,1,u):u*.75+.25*ss(0,1,u),pasang=c=>{cam.fov=c[6];cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4],c[5]);cam.setViewOffset(W,HH,0,c[7]??op.dy??-150,W,HH);cam.updateProjectionMatrix();cam.updateMatrixWorld()};if(c0)pasang(c0.map((q,j)=>mix(q,c1[j],e)));const kc=act?.(t,u,a,z);if(kc)pasang(kc);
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
// ---------- masa ikut suara: m(baris, perkataan) ----------
const nrm=q=>q.toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),tk=(i,j)=>{const w=KT.L[i];if(!w)throw Error('tiada baris '+i);if(typeof j==='string'){let[q,n]=j.split('#');n=+n||1;const e=w.find(e=>nrm(e[2])===nrm(q)&&!--n);if(!e)throw Error(`tiada kata "${j}" dalam baris ${i}`);return e}return w[j<0?w.length+j:(j||0)]};
const m=(i,j=0)=>tk(i,j)[0],me=(i,j=-1)=>tk(i,j)[1];
const ucap=(t,i,a=0,b=-1,r=.08)=>t>m(i,a)-.05&&t<me(i,b)+.05?.08+.62*mulut(t):r; // mulut watak ikut suara antara dua perkataan
const kam=(u,A,Z)=>A.map((v,i)=>mix(v,Z[i],u));
const LBL=(q,w)=>w||110+q.length*32;
// kapsyen automatik daripada skrip.json: "|" baris baharu, "||" kad baharu, *condong*
const CAP=[];SK.baris.forEach((b,i)=>{let n=0;const kd=b.t.split('||');kd.forEach((q,c)=>{const br=q.split('|').map(s=>{const w=s.trim().split(/\s+/).filter(e=>e.includes('ﷺ')||/[\p{L}\p{N}]/u.test(e)),a=KT.L[i][n][0];n+=w.length;return[a,s.trim().replace(/~[\p{L}\p{N}_]+/gu,'').replace(/_/g,' ')]});CAP.push({i,c,L:br,b,akhir:KT.L[i][n-1][1]})})});
CAP.forEach((q,k)=>{q.a=q.L[0][0]-.06;const nx=CAP[k+1];q.z=Math.min(nx?nx.L[0][0]-.14:AKHIR+.1,q.akhir+(nx?2.0:.6));let z=[0,112,100,90,82][q.L.length]||78;for(const[,s]of q.L){const w=lebar(s,100);z=Math.min(z,960/w*100)}q.sz=z});
function kapsyen(t){for(const q of CAP){const{a,z,L,b,c,sz}=q;if(t<a-.05||t>z+.12)continue;const kel=1-ss(z-.2,z+.02,t),ar=b.ar&&c===(b.arc||0)&&b.ar;let y=ar?408:L.length===1?470:L.length>2?372:410;if(ar){arab(ar,y-4,ar.length>30?80:112,kel*ss(a,a+.5,t));y+=150}for(const[mm,s]of L){const k=ss(mm-.04,mm+.30,t);baris(s,y,sz,k*kel,{dy:22*(1-k),maks:980});y+=Math.max(sz,70)*1.2}
 const mj=kel*ss(a,a+.4,t);if(b.r)jarak(b.r,W/2,1846,27,3,EM,mj);if(b.lb&&(c===0||b.lbs))pil(b.lb,mj)}}
const pil=(q,k)=>{g.save();g.font='600 40px Sans2';const w=g.measureText(q).width+q.length*5+90;g.globalAlpha=k*.86;g.fillStyle='#2a1650';g.beginPath();g.roundRect(W/2-w/2,1776,w,92,46);g.fill();g.strokeStyle=EM;g.lineWidth=3;g.stroke();g.restore();jarak(q,W/2,1836,40,5,EM,k)};
let SY=[];
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(t<V0+.4){const a=ss(.1,.9,t)*(1-ss(V0-.3,V0+.1,t)),q=g.createLinearGradient(0,500,0,1260);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.35,`rgba(10,6,34,${.42*a})`);q.addColorStop(.78,`rgba(10,6,34,${.42*a})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,500,W,760)}const tj=t<V0,akh=ss(AKHIR+.1,AKHIR+.8,t),AX=x=>AKHIR+.55+x;const sj=SY[i][4].pg?SY[i][4].pg(t):0,wt=[mix(10,92,sj),mix(6,30,sj),mix(34,48,sj)].map(Math.round).join(',');{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,`rgba(${wt},.62)`);q.addColorStop(.55,`rgba(${wt},.38)`);q.addColorStop(1,`rgba(${wt},0)`);g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.12*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.0,760,300],[TAMAT-2.8,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD '+EP,W/2,994,36,9,EM,a(.8));baris(`*${SK.tajuk}*`,1090,SK.saizTajuk||112,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP '+EP,968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(HARI){const[n,al]=HARI;jarak('MINIT',W/2,1740,44,14,KR,al);baris('*'+n+'*',1680,220,al)}
 if(akh>0){const a=x=>ss(x,x+.7,t),q=g.createLinearGradient(0,330,0,900);q.addColorStop(0,'rgba(10,6,34,0)');q.addColorStop(.25,`rgba(10,6,34,${.5*akh})`);q.addColorStop(.8,`rgba(10,6,34,${.5*akh})`);q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,330,W,570);baris(SK.tutup[0],470,96,a(AX(0)));baris(SK.tutup[1],592,106,a(AX(.9)));hias(660,120,a(AX(1.6)));jarak(SK.seterusnya||`JUMPA DI EPISOD ${+EP+1}`,W/2,724,32,7,KR,a(AX(2.1)));jarak('CHILL RAMADAN',W/2,778,25,8,EM,a(AX(2.4)));jarak('Suara janaan komputer'+(SK.sumber?'  ·  '+SK.sumber:''),W/2,1846,25,1,KR,a(AX(2.7)),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};

// ---------- muat babak episod ----------
Object.assign(globalThis,{T,K,PI,rng,mix,ss,clamp,U,LOD,mat,sph,murid,BU,AS,WT,D,B,E,J,P5,P6,P7,P8,P9,P11,P15,P16,P17,P18,P19,P20,P21,PBR,W,HH,V0,TAMAT,AKHIR,SK,S1,r,cam,ada,set,O,DW,DY,Q,TG,BK,BT,MJ,KA,KC,PR,PB,letak,mulut,kelip,tenang,org,jalan,doa,dada,duduk,pangku,syarah,lx,W1,W2,WL,AP,lw,dunia,HL,TL,SL,DL,back,bl,beri,pegang,cakap,lompat,sorak,tutup,sesal,pegangL,PL,PT,nur,KM,saf,qiam,baring,LS,LS2,lt,beg2,BL,GL,siap,nurI,AO,SO,DS,DO,DK,HM,DM,LM,BP,BN,ramai,arka,fonT,sujud,DPL,KD,kacau,masak,dekat,ZM,AA,AI,AL,AD,AC,tpt,YK,kd,atas,riba,lam,cam3,jm,kt,mjk,duk,perut,suap,rayu,tid,tx,PX,m,me,ucap,kam,g,baris,jarak,arab,hias,pil,EM,KR,UG,lebar,ambil,mergeGeometries,PW:{get titik(){return TITIK},set titik(v){TITIK=v},tag:q=>TAG.push(q),get sc(){return SC}}});
const X=(await import(DIR+'babak.js')).default,mulaS=k=>k==='T'?0:k==='X'?AKHIR:typeof k==='number'?m(k)-.24:m(k[0],k[1])-(k[2]??.18);
// kunci watak baharu: daftar semula
KW.length=0;KW.push(...Object.values(Q));
SY=X.map(([k,n,f,op],i)=>[mulaS(k),i+1<X.length?mulaS(X[i+1][0]):TAMAT+.1,n,f,typeof op==='function'?op():op||DO()]);
SY.forEach((s,i)=>{if(s[1]<=s[0])throw Error('urutan babak salah: '+JSON.stringify(X[i][0]))});window.SYT=SY.map(s=>[s[0],s[1],s[2]]);window.CAPT=CAP.map(q=>[q.a,q.z,q.L.map(e=>e[1])]);
window.SEDIA=1;
