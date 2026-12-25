// Chill Ramadan Episod 5 "Satu Ramadan Lagi": suara asal penuh + dunia 3D (awan mimpi, padang pasir, kampung). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';import * as J from './jalan.js';import * as E5 from './mimpi.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان')));
const W=1080,HH=1920,V0=3.4,TAMAT=96,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(D[n]||J[n]||E5[n])());
// ---- watak ----
const O=(gaya,shirt,o={})=>murid({gaya,shirt,pants:shirt,...o}),DW={dewasa:true,pipi:.28},DY={...DW,lengan:0xf0e4cc,trim:0xe8b84a,kolar:0xe8b84a,pants:0xf0e4cc};
const Q={
 U:O('songkok',0x8c2636,{...DW,kopiah:true,topi:0xf4f1ff,pants:0x2c2a44,kulit:0xdca377}), // penceramah (ilustrasi, bukan potret)
 A:O('songkok',0x18988c,{sampin:0x7a2f5a,kulit:0xe8ae80}),S:O('tudung',0xb9a4ec,{tdg:0xf07fa6,trim:0xf3dca6}),
 I:O('tudung',0x2f8f83,{...DW,tdg:0xf0c46a,trim:0xf3dca6}),Y:O('songkok',0x33509e,{...DW,sampin:0x8c2f4a,kulit:0xd69a6c}),
 L:O('jambul',0x5d7a3a,{...DW,lengan:0x5d7a3a,trim:0xffd45e,kolar:0xffd45e,pants:0x2f2b45,kulit:0xe0a878}),
 C:O('ekor',0xe23b43,{lengan:0xe23b43,trim:0xffd45e,kolar:0xffd45e,skirt:0xe23b43,pants:0x2b3a6b,kulit:0xf9cda6}),N:O('jambul',0xf0a022,{lengan:0xf0a022,trim:0xfff0c0,kolar:0xfff0c0,pants:0x5a2d82,kulit:0x8f5a38}),
 H:O('tudung',0x7a6ac0,{...DW,tdg:0x8fd3c2,trim:0xf3dca6,kulit:0xe2ad80}), // pencerita (ilustrasi, bukan potret)
 R:O('songkok',0xe6ecf8,{...DW,sampin:0x2f5fa8,kulit:0xe0a878})}; // R = L selepas masuk Ramadan
const KW=Object.values(Q),TG={U:1.28,H:1.26,I:1.24,Y:1.3,L:1.3,R:1.3};
const AIR=[0,1].map(()=>{const a=sph(.075,new T.MeshStandardMaterial({color:0xbfe6ff,roughness:.08,emissive:0x8fd0ff,emissiveIntensity:.55}),0,0,.9);a.visible=false;Q.R.hg.add(a);return a});
// ---- prop ----
const PR={kitab:B.rehal(null,1),sejadah:E.sejadah(),pancar:E.pancar(),guni:J.guniDosa(),tali:J.tali(),b1:J.batuDosa('MENGUMPAT',3),b2:J.batuDosa('TIPU',8),b3:J.batuDosa('MARAH',14),rama:J.rama(20),guni2:J.guniDosa(),guni3:J.guniDosa(),hidang:B.hidang(),tA:E5.tanglungC(0xffb040,0xc98a2e,1),tB:E5.tanglungC(0x3fd8cc,0xd8dfe8,1),jam:E5.jamPasir(),hadiah:E5.hadiah()};
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{AIR.forEach(a=>a.visible=false);TAG=[];TITIK=null};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>89.7?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
const tenang=(t,s)=>{const q=S1(t*1.6+s*1.3);return{sq:.010*q,lean:.018*q,hz:.03*S1(t*1.1+s),hy:.06*S1(t*.8+s*2),blink:kelip(t,s),mouth:0}};
let SC=null;const org=(n,t,p={})=>{const k=Q[n];SC.add(k.g);k.g.visible=true;const s=(TG[n]||1)*(p.s||1);k.pose({...tenang(t,KW.indexOf(k)),...p,s})};
const jalan=(t,f=5.2)=>({l:[.42*S1(t*f),-.42*S1(t*f)],y:.09*Math.abs(S1(t*f)),hL:[-.62,.82,-.42*S1(t*f)],hR:[.62,.82,.42*S1(t*f)]});
const doa={hL:[-.24,1.62,.86],hR:[.24,1.62,.86],pL:[-1,-.5,.1],pR:[1,-.5,.1],rL:[0,1,-.3],rR:[0,1,-.3]},dada={hR:[-.12,1.42,.62],pR:[.8,-.5,.2],rR:[-.4,0,-1]},duduk={duduk:true},pangku={hL:[-.4,1.0,.8],hR:[.4,1.0,.8]};
const syarah=t=>({hL:[-.62-.1*S1(t*1.9),1.5+.18*S1(t*2.3),.85],hR:[.66+.12*S1(t*1.6+1),1.66+.22*S1(t*2.1+2),.8],pL:[-1,-.7,0],pR:[1,-.7,0],mouth:mulut(t),hy:.12*S1(t*.9),hx:.05*S1(t*1.7),brow:.4*S1(t*1.3)});
const lx=D.lorongX,W1=0xffbf78,W2=0xffd9a0,lw=(x,y,z,c,k,j)=>[x,y,z,c,k,j],AP=0xff9a4a;
const jx=J.jx,GY=(x,z)=>(set('gurun'),ada.gurun.Y(x,z)),dunia=(x,z,ry,s,h)=>[x+s*(h[0]*Math.cos(ry)+h[2]*S1(ry)),s*h[1],z+s*(-h[0]*S1(ry)+h[2]*Math.cos(ry))];
const guni=(x,z,s,ry,o={})=>{const g=letak(o.n||'guni',x,o.y||0,z,s,ry,o.rx||0,o.rz||0);g.scale.y=s*(1+(o.sq||0));g.set(o.b??1,o.lk||[0,0],o.sr??1);return g},rama=(t,f)=>letak('rama',0,0,0).set(t,f);
// dua tanglung: tA=abang (emas), tB=adik (firus)
const tl=(n,t,x,y,z,s=1,q=1,o={})=>{const f=n==='tA'?0:1.9;const g=letak(n,x,y+.16*s*S1(t*1.7+f),z,s,.4*S1(t*.6+f),o.rx||0,.06*S1(t*1.3+f)+(o.rz||0));g.set(q,t);if(o.tag)TAG.push([n==='tA'?'ABANG':'ADIK',x,y+3.2*s,z,n==='tA'?EM:'#9ff0e6',o.tag]);return g};let TAG=[];
const EMAS=0xffb84a,FIRUS=0x4fe0d0,TY=E5.TG_Y;
const anak=(t,o={})=>{for(const[n,x,z,r]of[['A',-3.4,1.6,PI-.6],['S',3.3,1.5,PI+.6],['N',-5.3,-2.2,PI-1.2],['C',5.2,-2.4,PI+1.2]])org(n,t,{...duduk,x,z,ry:r,...pangku,...o})};
const DL=[lw(0,10,-1,W1,42,44),lw(0,7,13,W2,18,40)],LA=(k=1)=>[lw(0,12,8,W2,34*k,50),lw(-10,8,-6,0xffb0d0,30*k,44),lw(10,8,-6,0xb8a0ff,30*k,44)];
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
[0,3.5,'awan',[0,8,48,0,37,-45,48],[0,7,39,0,35.5,-45,48],t=>{tl('tB',t,-3.4,6.6,14,.9,1);tl('tA',t,3.4,6.9,13,1.05,1)},{sh:[0,8,-20,50],bl:[.17,.62,-1],br:.055,dy:-60,g:t=>({buka:.22+.05*S1(t*1.3),sinar:.8}),lp:[...LA(),lw(0,16,-36,W2,60,60)]}],
[3.5,6.3,'dalam',[4.6,9.8,20.5,0,2.6,-3,40],[1.4,8.6,17.5,0,2.7,-3,40],t=>{org('H',t,{...duduk,z:-6.4,...syarah(t)});anak(t);tl('tB',t,-3.3,1.5,-5.6,.62,.8);tl('tA',t,3.4,1.6,-5.8,.70,.8)},{sh:[0,2,-3,16],bl:[.33,.42,-1],br:.07,lp:[...DL,lw(0,3,-1.4,W1,10,18)]}],
[6.3,9.6,'dalam',[-2.0,5.0,7.4,.1,3.3,-6,40],[-.5,4.7,5.2,.1,3.4,-6,39],t=>{const u=ss(8.0,8.5,t),y=syarah(t);org('H',t,{...duduk,z:-6.4,...y,hR:[mix(y.hR[0],.3,u),mix(y.hR[1],1.25,u),mix(y.hR[2],1.05,u)],hL:[mix(y.hL[0],-.3,u),mix(y.hL[1],1.25,u),mix(y.hL[2],1.05,u)],brow:.8});tl('tB',t,-1.7,1.5,-3.2,.56,.9);tl('tA',t,1.8,1.6,-3.4,.64,.9)},{sh:[0,2,-5,12],bl:[.33,.42,-1],br:.07,lp:[lw(0,10,1,W1,40,44),lw(0,2.4,-1.6,W2,14,18)]}],
[9.6,14.0,'gurun',null,null,t=>{const u=ss(9.6,12.2,t),v=ss(11.9,14.0,t);return[mix(-16,-6,u),mix(9,8,u)+30*v,mix(46,30,u),mix(2,0,u),mix(13,14,u)+74*v,-100,mix(42,48,v)]},{sh:[0,6,-70,90],bl:[.10,.42,-1],br:.05,g:t=>({bayu:mix(.05,.5,ss(12,13.5,t))}),lp:[lw(0,12,-52,W1,40,80),lw(-6,10,-6,W1,34,60)]}],
[14.0,18.35,'awan',[-3.4,6.4,25,0,5.2,0,42],[1.2,6.0,20,0,5.2,0,41],t=>{const u=ss(14.0,15.6,t),f=ss(17.1,17.6,t)*(1-ss(17.9,18.4,t));tl('tB',t,mix(-9,-2.0,u),mix(8.5,3.7,u),mix(-4,4,u),.95,1+.7*f,{tag:ss(15.9,16.2,t)});tl('tA',t,mix(9,2.2,u),mix(9.5,4.2,u),mix(-4,3.6,u),1.18,1+.7*f,{tag:ss(16.4,16.7,t)})},{sh:[0,4,0,26],bl:[.34,.52,-1],br:.05,g:t=>({buka:.12}),lpT:t=>[...LA(),lw(2.4,4.4,6.5,EMAS,16,20),lw(-2.2,4,6.5,FIRUS,14,20)]}],
[18.35,23.65,'gurun',null,null,t=>{const v=ss(22.0,23.6,t),z=mix(8,-10,ss(18.35,22.4,t)),x=1.2*S1(t*1.6),y=4.2+34*v*v,g=ss(20.0,21.0,t);tl('tA',t,x,y,z,1.35,mix(1,1.7,g),{rx:.28*g*(1-v)*(1+.25*S1(t*9)),rz:.10*S1(t*7)*g*(1-v),tag:1-ss(22,22.5,t)});TITIK=v>0?[x,y,z,1.6*v]:null;return[mix(6.5,2,v),mix(4.6,5.4,v),z+mix(17,21,v),x*.4,mix(6.4,17,v)+8*v,z-6,mix(42,50,v)]},{sh:[0,6,-20,60],bl:[-.32,.50,-1],br:.05,g:t=>({bayu:mix(.3,1,ss(19.8,21,t))}),lpT:t=>{const z=mix(8,-10,ss(18.35,22.4,t));return[lw(0,5,z+3,EMAS,mix(26,44,ss(20,21,t)),36),lw(0,12,-52,W1,40,80),lw(-14,8,z,AP,24,44)]}}],
[23.65,27.15,'gurun',null,null,t=>{const u=(t-23.65)/3.5,v=ss(26.55,27.8,t),x=mix(-1.6,1.4,u);tl('tB',t,x,3.6+22*v*v,2,1.05,mix(.85,1.25,u),{tag:1-ss(26,26.4,t)});tl('tA',t,7.5,31,-46,1.3,1.5);return[mix(-3,1,u),5.0,mix(20,18,u),0,mix(6.6,7.4,u)+6*v,-4,43]},{sh:[0,6,-20,60],bl:[-.55,.62,-1],br:.03,g:t=>({bayu:.12}),lp:[lw(0,4,5,FIRUS,20,30),lw(0,12,-52,W1,40,80),lw(12,8,2,W1,22,40)]}],
[27.15,32.25,'awan',[0,7.6,29,0,8.6,-20,44],[0,7.0,23,0,10.8,-30,44],t=>{const u=ss(30.4,31.4,t);tl('tB',t,-2.4,3.6+1.2*u,5-1.4*u,1.0,1+.7*u,{tag:1});tl('tA',t,2.6,3.9,4.6,1.2,1,{tag:1})},{sh:[0,8,-10,40],bl:[.34,.62,-1],br:.045,g:t=>({buka:mix(.03,1,ss(29.2,30.8,t)),sinar:.6}),lpT:t=>[...LA(.62),lw(0,16,-36,W2,mix(14,30,ss(29.2,30.8,t)),70)]}],
[32.25,34.98,'awan',[3.2,9.6,14,0,10.6,-30,44],[1.4,12.4,2,0,15.0,-45,44],t=>{const f=(a,b,z0)=>{const z=mix(z0,-46,ss(a,b,t));return[z,TY(z)+3.0+.9*Math.abs(S1((t-a)*3))]},[z1,y1]=f(32.0,34.3,1),[z2,y2]=f(33.7,36.6,2);const s1=1-ss(33.9,34.3,t);if(s1>.01)tl('tB',t,-1.0*(1-ss(32.2,33.4,t)),y1,z1,1.05*mix(.4,1,s1),1.6);tl('tA',t,1.6*(1-ss(33.7,35,t)),y2,z2,1.2,1.1+.4*ss(33.6,34.2,t))},{sh:[0,10,-20,34],bl:[.40,.80,-1],br:.045,g:t=>({buka:1,sinar:.55}),lp:[...LA(.8),lw(0,18,-34,W2,34,70)]}],
[34.98,38.3,'awan',[-.3,6.0,12,0,11.4,-30,46],[.3,6.6,8.5,0,12.2,-32,46],t=>{},{sh:[0,8,-16,34],bl:[.40,.80,-1],br:.045,g:t=>({buka:1,sinar:.55}),lp:[...LA(.8),lw(0,18,-34,W2,32,70)]}],
[38.3,41.65,'awan',[.3,6.6,8.5,0,12.2,-32,46],[0,7.2,17,0,12.0,-34,46],t=>{const u=ss(38.4,40.3,t),v=ss(40.8,41.6,t),z=mix(-42,-9,u);const p=letak('pancar',0,TY(z)-1,z,.26);p.scale.y=.115;p.u.k.value=.55*ss(38.3,39,t)*(1-v);TITIK=[0,TY(z)+4.4+.3*S1(t*2),z,1.7*ss(38.3,39.2,t)*(1-.9*v)]},{sh:[0,8,-16,34],bl:[.40,.80,-1],br:.045,g:t=>({buka:1-.98*ss(40.5,41.6,t),sinar:.55}),lpT:t=>{const z=mix(-42,-9,ss(38.4,40.3,t));return[...LA(.8),lw(0,18,-34,W2,mix(32,12,ss(40.5,41.6,t)),70),lw(0,TY(z)+4,z+2,0xfff0c8,3,26)]}}],
[41.65,43.88,'gurun',[-8,34,34,0,78,-100,50],[-4,9,34,0,17,-100,44],t=>{},{sh:[0,6,-70,90],bl:[-.30,.13,-1],br:.05,pg:t=>mix(.15,.7,ss(41.7,43.8,t)),g:t=>({bayu:.35*(1-ss(42,43.6,t))}),lp:[lw(0,12,-52,W1,40,80),lw(-6,10,-6,0xffc8a0,34,60)]}],
[43.88,49.3,'gurun',[9,6,10,0,15,-100,44],[2,6.4,-14,0,16.4,-100,45],t=>{},{sh:[0,6,-70,90],si:1.4,bl:[-.24,.16,-1],br:.05,pg:t=>.92,g:t=>({bayu:mix(.05,.55,ss(45,47,t))}),lp:[lw(0,12,-52,0xffd0a0,60,80),lw(6,10,-20,0xffc8a0,30,60)]}],
[49.3,53.5,'gurun',[-3,5.4,22,0,8.6,-10,44],[2,5.4,20,0,8.6,-10,44],t=>{const u=(t-49.3)/4.2;tl('tB',t,mix(-1.8,1.6,u),3.7,3,1.1,1.1,{tag:1});tl('tA',t,6.2,23.5,-30,1.5,1.6)},{sh:[0,6,-20,60],bl:[-.55,.62,-1],br:.03,g:t=>({bayu:.15}),lp:[lw(0,4,6,FIRUS,22,30),lw(0,12,-52,W1,40,80),lw(12,8,2,W1,22,40)]}],
[53.5,56.12,'jalan',null,null,t=>{const u=(t-53.5)/2.62,z=mix(12,-8,ss(0,1,u));tl('tB',t,jx(z)*.6,4.6+.4*S1(t*3),z,1.15,mix(1,1.7,ss(.35,.7,u)),{tag:1-ss(.4,.6,u)});return[mix(2.6,.6,u),6.4,mix(39,25,u),0,mix(14.2,12.6,u),0,48]},{sh:[0,5,0,26],bl:[-.30,.72,-1],br:.05,g:t=>({kelam:.1}),lpT:t=>{const z=mix(12,-8,ss(53.5,56.1,t));return[lw(0,5,z+3,FIRUS,24,26),lw(0,8,7,W1,60,46),lw(0,9,-14,AP,70,50),lw(-12,5,20,0x9a8cff,24,40)]}}],
[56.12,59.25,'jalan',[4.4,8.0,-15.5,-2.6,3.4,-30,41],[.4,7.4,-15.0,-2.8,3.6,-30,41],t=>{const x=jx(-30),f=Math.pow(Math.max(0,S1((t-56.25)*PI/.98)),2.2),n=Math.min(3,Math.floor((t-56.25)/.98)+1);letak('sejadah',x,.07,-29.6,1.75,PI);tl('tB',t,x,mix(4.1,2.1,f),-30-.7*f,1.1,.9+.28*Math.max(0,(t-56.3)/.98)+.4*f,{rx:-.75*f})},{sh:[-3,3,-30,18],bl:[.26,.60,-1],br:.05,g:t=>({papan:0,hujan:[jx(-30),6.5,-29.5,1.3*ss(56.4,58.5,t)]}),lpT:t=>[lw(-3,3.6,-27,FIRUS,mix(10,22,ss(56.2,59,t)),26),lw(-1,8,-20,W2,30,34),lw(5,5,-38,AP,30,34),lw(-10,5,-36,AP,26,34),lw(0,8,-52,W1,50,44)]}],
[59.25,63.3,'awan',null,null,t=>{const v=ss(60.6,62.6,t);tl('tA',t,2.0,4.0,-2,1.15,.9,{tag:1});tl('tB',t,-1.2,27.5,-4,1.5,1.7,{tag:ss(61.4,61.9,t)});return[mix(1.5,0,v),mix(6.4,14,v),mix(17,31,v),0,mix(5.4,20.5,v),-3,mix(43,63,v)]},{sh:[0,8,-10,40],bl:[.46,1.1,-1],br:.045,g:t=>({buka:.05}),lpT:t=>[...LA(.9),lw(2,5,2,EMAS,22,24),lw(-1.2,27,2,FIRUS,26,30)]}],
[63.3,65.85,'dalam',[0,5.4,12.6,0,3.0,-3,40],[0,4.8,10.4,0,3.1,-3,39],t=>{const u=ss(63.4,63.8,t);for(const[n,x,r]of[['A',-1.7,.25],['S',1.8,-.25]])org(n,t,{...duduk,x,z:-3.8,ry:r,s:1.05,...(n==='A'?{hR:[.12,1.55,.78],hL:[-.4,1.0,.8]}:pangku),look:[0,mix(-.6,.9,u)],hx:mix(.14,-.16,u),brow:u,mouth:.28*u});},{sh:[0,2,-4,12],bl:[.33,.42,-1],br:.07,lp:[lw(0,10,1,W1,36,44),lw(0,2,1.4,W2,14,18)]}],
[65.85,68.5,'kampung',[-.8,4.4,30,0,10.6,-60,48],[.8,4.0,21,0,11.6,-60,48],t=>{},{sh:[0,3,-20,50],bl:[.20,.52,-1],br:.05,hi:.8,nyala:t=>i=>.04+.96*ss(0,.5,(t-66.1)*1.5-Math.abs(D.RUMAH[i][1]-14)/75),lamp:t=>z=>.03+.97*ss(0,.4,(t-66.0)*1.5-Math.abs(z-26)/75),lpT:t=>{const k=ss(66.1,67.4,t);return[lw(0,8,8,W1,36*k,44),lw(-8,9,-24,W1,44*k,44),lw(8,9,-56,W1,50*k,50),lw(0,8,-110,W1,60*k,60)]}}],
[68.5,71.1,'dalam',[0,12.6,21.5,0,2.4,-2.4,40],[0,11.0,19,0,2.3,-2.4,40],t=>{letak('hidang',0,.05,-1.4);org('Y',t,{...duduk,...doa,x:-2.6,z:-7,ry:.2,hx:.1});org('I',t,{...duduk,...doa,x:2.6,z:-7,ry:-.2,hx:.1});org('A',t,{...duduk,...doa,x:-3.6,z:3.4,ry:2.35});org('S',t,{...duduk,...doa,x:3.6,z:3.4,ry:-2.35})},{sh:[0,2,-2,16],bl:[.33,.42,-1],br:.08,lp:[lw(0,10,-1,W1,46,46),lw(0,7,14,W2,16,40)]}],
[71.1,73.1,'surau',[-3.0,6.6,14.6,3.1,3.2,-6,41],[-1.4,6.2,13.0,3.3,3.2,-6,41],t=>{const d={...duduk,hL:[-.30,1.5,.9],hR:[.30,1.5,.9],pL:doa.pL,pR:doa.pR,rL:doa.rL,rR:doa.rR,hx:.18,blink:0};org('R',t,{...d,x:3.3,z:-5.6});org('A',t,{...d,x:.5,z:-6.6,ry:.1});org('S',t,{...d,x:6.1,z:-6.6,ry:-.1});org('Y',t,{...d,x:-1.9,z:-8.8,ry:.12});org('I',t,{...d,x:8.6,z:-8.8,ry:-.12})},{sh:[0,2,-5,15],bl:[-.30,.34,-1],br:.05,lp:[lw(0,9,3,W2,42,44),lw(0,4,-1,W1,10,24)]}],
[73.1,75.35,'jalan',[2.2,5.6,-13.5,-2.6,3.4,-30,42],[-1.0,5.0,-15.5,-2.6,3.8,-30,42],t=>{const x=jx(-30),q=ss(73.5,74.5,t);org('R',t,{...duduk,...doa,x:x-1.2,z:-30,ry:.2,hL:[-.32,1.64,.92],hR:[.32,1.64,.92],hx:mix(.05,-.22,q),blink:q>.4?0:1,brow:1});if(q<1)guni(x+2.9,-30.8,.85*(1-q),-.25,{b:0,sr:0,y:1.4*q});rama(t,i=>{const v=clamp((t-73.7-i*.03)/2.2),a=i*2.4+t*1.1;return[x+mix(2.6,.6,v)+Math.cos(a)*(.5+v*3.4),1.6+v*(8+(i%5)*1.4),-30.5+S1(a)*(.5+v*2.4),.8*ss(0,.12,v),-a]})},{sh:[-3,3,-30,18],bl:[.26,.60,-1],br:.05,g:t=>({papan:0,hujan:[jx(-30),6.5,-29.5,1.5*ss(73.3,74.2,t)],debu:[jx(-30)+2.8,0,-30.6,1.5*ss(73.5,73.9,t)]}),lpT:t=>[lw(-1,7,-20,W2,34,34),lw(-3,9,-30,0xffd78a,mix(6,40,ss(73.4,74.4,t)),30),lw(5,5,-38,AP,30,34),lw(-10,5,-36,AP,26,34),lw(0,8,-52,W1,50,44)]}],
[75.35,77.85,'jalan',[1.8,6.6,46.5,2.4,3.0,28,42],[1.0,6.2,45.0,2.4,2.9,28,42],t=>{const x=jx(28);org('L',t,{x:x-.9,z:29,ry:.1,hL:[-.34,1.9,.62],hR:[.34,1.9,.62],pL:[-1,-.3,0],pR:[1,-.3,0],marah:-.45,brow:.8,hy:.22*S1(t*5),look:[.6*S1(t*5),.1]});[['guni',76.3,-3.3,27.6,.8,.35],['guni2',76.62,1.9,27.2,.98,-.3],['guni3',76.95,-.7,24.2,1.5,.05]].forEach(([n,m,X,z,s,r],i)=>{const v=clamp((t-m)/.32);if(v>0)guni(x+X,z,s*(v<1?v*(1.7-.7*v):1),r,{n,y:(1-v)*3,sq:v<1?0:-.12*Math.exp(-7*(t-m-.32))*Math.cos((t-m-.32)*18),b:1,lk:[i?-.6:.6,.1],sr:1})})},{sh:[2,3,28,15],bl:[-.34,.62,-1],br:.03,g:t=>({kelam:.8,papan:0}),lp:[lw(8,9,42,0xc8b8ff,40,40),lw(-9,6,34,0xa080d8,26,40),lw(0,8,8,W1,30,40)]}],
[77.85,81.6,'jalan',[-1.2,6.8,-5.5,-2.95,5.2,-30,44],[-2.7,6.4,-7.5,-2.95,5.9,-30,44],t=>{const x=jx(-30),b=ss(78.1,79.7,t),u=ss(78.4,79,t);letak('hadiah',x,.05,-32,.74,.0+.1*S1(t*.8)).set(b,t);org('A',t,{x:x-3.5,z:-29.4,ry:.6,hL:[mix(-.5,-.8,u),mix(1.1,2.1,u),.6],hR:[mix(.5,.8,u),mix(1.1,2.1,u),.6],mouth:.55*u,brow:1,look:[.4,.8*u],hx:-.15*u,y:.25*Math.abs(S1(t*6))*u});org('S',t,{x:x+3.5,z:-29.4,ry:-.6,hL:[mix(-.5,-.25,u),mix(1.1,1.5,u),.8],hR:[mix(.5,.25,u),mix(1.1,1.5,u),.8],mouth:.45*u,brow:1,look:[-.4,.8*u],hx:-.15*u,y:.2*Math.abs(S1(t*6+1))*u})},{sh:[-3,3,-30,18],bl:[.40,.85,-1],br:.03,g:t=>({papan:0}),lpT:t=>[lw(-1,8,-18,W2,40,36),lw(-3,7,-27,0xffd078,24*ss(78.3,79.6,t),30),lw(5,5,-38,AP,30,34),lw(-10,5,-36,AP,26,34),lw(0,8,-52,W1,50,44)]}],
[81.6,84.62,'surau',[7.4,6.0,17.5,4.6,4.9,-4,42],[5.6,5.4,13.4,4.9,5.0,-4,42],t=>{letak('jam',5.0,.05,-4.6,.80,.35+t*.12).set(mix(.35,.8,(t-81.6)/3));org('S',t,{...duduk,x:1.9,z:-5.0,ry:.5,...pangku,look:[.5,.4],brow:.6});org('I',t,{...duduk,x:8.0,z:-5.0,ry:-.5,...pangku,look:[-.5,.4],brow:.6})},{sh:[0,3,-4,14],bl:[-.28,.36,-1],br:.05,lp:[lw(0,9,4,W2,40,40),lw(5,4,1,0xffc060,10,22),lw(0,7,-10,W1,20,24)]}],
[84.62,86.1,'surau',[-1.6,6.4,10.6,3.6,3.0,-4,41],[-.2,6.0,9.4,3.6,3.0,-4,41],t=>{org('S',t,{...duduk,x:1.8,z:-5.4,ry:.1,...pangku,hx:.24,look:[0,-.7],mouth:.25+.2*S1(t*9)});letak('kitab',2.0,0,-2.9,.72,.1);org('A',t,{...duduk,...doa,x:5.6,z:-5.4,ry:-.2,hx:-.1,blink:0});org('R',t,{...duduk,...doa,x:7.6,z:-8.6,ry:-.3,blink:0});org('I',t,{...duduk,...doa,x:-.6,z:-8.6,ry:.2,blink:0})},{sh:[0,2,-4,14],bl:[.30,.34,-1],br:.05,lp:[lw(0,9,3,W2,42,44),lw(0,4,0,W1,12,24)]}],
[86.1,87.6,'kampung',null,null,t=>{const x=lx(6),u=(t-86.1)/1.5,k=ss(86.2,87.5,t);letak('sejadah',x,.07,6.6,1.15,PI+.2);org('R',t,{...duduk,...doa,x,z:6,ry:.12,hL:[-.32,1.66,.92],hR:[.32,1.66,.92],hx:.02,blink:0,brow:1});AIR.forEach((a,i)=>{a.visible=k>0&&k<1;a.position.set((i?1:-1)*(.38+.10*k),mix(-.02,-.62,k),mix(.93,.80,k));a.scale.set(.8,1.25,.6).multiplyScalar(ss(0,.12,k))});return[x+mix(2.2,1.4,u),4.4,mix(17.6,16.4,u),x+.1,2.9,6,40]},{sh:[0,3,4,20],bl:[.26,.55,-1],br:.05,lp:[lw(lx(6)+2,8,14,W1,36,36),lw(-8,9,-14,W1,40,44),lw(8,9,-36,W1,46,50)]}],
[87.6,TAMAT+.1,'kampung',null,null,t=>{const x=lx(4),d={...duduk,ry:PI,y:.05,hL:[-.34,1.6,.92],hR:[.34,1.6,.92],pL:[-1,-.5,.1],pR:[1,-.5,.1],rL:[0,1,-.3],rR:[0,1,-.3],hx:-.16,mouth:0};[['A',-4.0],['H',-1.3],['S',1.5],['N',4.2]].forEach(([n,X],i)=>org(n,t,{...d,x:x+X,z:.9+(i%2)*.5,ry:PI+.05*(1.5-i)}));const p=letak('pancar',x,.2,-6);p.u.k.value=.9*ss(87.8,90,t);const u=ss(88.8,93.6,t);const v=ss(89.4,92.4,t);tl('tB',t,x-6.2,mix(10,15.6,v),-30,1.3,1.4*v+.2);tl('tA',t,x+6.4,mix(8,13.6,v),-32,1.4,1.2*v+.2);return[x+mix(1.4,.2,u),mix(6.4,7.0,u),mix(18.6,19.0,u),x+mix(.4,.1,u),mix(6.2,17.5,u),mix(-14,-34,u),mix(50,56,u),mix(-90,-60,u)]},{sh:[0,3,2,22],bl:[.24,.92,-1],br:.05,lpT:t=>[lw(lx(6)+2,8,11,W1,34,36),lw(lx(6),4,-4,0xffd78a,24*ss(88,90,t),30),lw(-8,9,-14,W1,40,44),lw(8,9,-36,W1,46,50)]}]
];
// titik cahaya lembut (malaikat digambarkan sebagai cahaya sahaja)
let TITIK=null;const CH=[0,1,2].map(i=>{const q=new T.Sprite(new T.SpriteMaterial({map:D.titikT(),color:[0xffd890,0xfff4d8,0xffc070][i],transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));q.sz=[13,5.5,26][i];q.op=[.36,.62,.10][i];return q});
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
// dua belas bulan setahun; yang ke-9 Ramadan
function bulan12(k,al,rm=0){for(let i=0;i<12;i++){const u=i/11,x=mix(130,950,u),y=800-120*S1(PI*u),q=ss(0,.09,k-i/12*.95),R=i===8,rr=(R?33+9*rm:27)*(.75+.25*q);g.save();g.globalAlpha=al*(.30+.70*q);g.fillStyle=R?'#6a4a2a':'#3a2c66';g.beginPath();g.arc(x,y,rr,0,7);g.fill();if(q>0){g.shadowColor=R?'rgba(255,190,80,.95)':'rgba(230,220,255,.7)';g.shadowBlur=(R?30:14)*q;g.fillStyle=R?'#ffd070':'#efe8ff';g.globalAlpha=al*q;g.beginPath();g.arc(x,y,rr,-PI/2+.5,PI/2+.5,false);g.quadraticCurveTo(x+rr*.15,y+rr*.1,x+rr*Math.cos(-PI/2+.5),y+rr*S1(-PI/2+.5));g.fill()}g.restore();if(R&&q>0)jarak('RAMADAN',x,y-rr-22,24,4,EM,al*q)}}
// kapsyen: [mula, tamat, baris[[masa, teks, saiz?]], tambahan]
const CAP=[
[3.45,6.3,[[3.5,'Hadis ni akan *mengubah*'],[4.75,'cara kita tengok *bulan Ramadan*']]],
[6.38,8.05,[[6.4,'Macam mana?'],[7.15,'Satu hari, *satu kisah*']]],
[8.1,9.6,[[8.12,'Hari ni saya akan cerita'],[8.95,'tentang *hadis*']]],
[9.62,11.95,[[9.65,'satu kisah daripada'],[10.5,'*Talhah bin Ubaidillah*',84]],(t,a)=>jarak('SUNAN IBNU MAJAH 3925',W/2,566,26,4,UG,a)],
[12.0,14.0,[[12.03,'Dia *bermimpi* satu hari,'],[13.42,'dalam mimpi dia']]],
[14.05,18.3,[[14.08,'dia nampak *dua adik-beradik*'],[15.9,'adik dan abang,'],[17.0,'dua-dua *masuk Islam*']]],
[18.35,21.95,[[18.4,'Abangnya lepas masuk Islam'],[20.3,'*berjihad*, berjuang'],[21.2,'habis-habisan']]],
[22.2,23.6,[[22.25,'dan abang dia *mati syahid*']]],
[23.68,27.0,[[23.7,'Adik dia meninggal'],[24.9,'*setahun* selepas tu',92]]],
[27.1,29.2,[[27.12,'Dan ketika dalam mimpi,']]],
[29.28,32.1,[[29.3,'Talhah melihat *malaikat*'],[30.6,'memanggil adik']]],
[32.25,34.9,[[32.28,'*Adik* dia dulu masuk ke syurga,'],[34.05,'baru *abang* dia']]],
[34.95,38.2,[[34.98,'Dalam mimpi tu, Talhah'],[35.9,'sedang *tunggu giliran* dia'],[36.9,'untuk masuk ke dalam syurga']]],
[38.3,40.3,[[38.35,'lalu malaikat jumpa Talhah:']]],
[40.55,41.65,[[40.58,'“Giliran kamu *belum lagi*”',84]]],
[41.7,43.75,[[41.72,'Lalu Talhah pun *terbangun*'],[43.0,'daripada mimpi']]],
[43.95,46.0,[[43.98,'Keesokan harinya, Talhah'],[45.0,'berjumpa dengan *Rasulullah*']]],
[46.1,49.25,[[46.12,'Rasulullah pun tanya'],[46.95,'Talhah pun *bercerita*'],[48.3,'tentang mimpi tu']]],
[49.35,50.85,[[49.4,'dan Rasulullah tanya:']]],
[50.95,53.5,[[50.98,'Adik tu meninggal *setahun*'],[52.0,'selepas abang dia, betul?']]],
[53.55,55.85,[[53.6,'Dan adik tu *bertemu*'],[54.5,'dengan *bulan Ramadan*, betul?']]],
[56.2,59.2,[[56.24,'Dan adik tu *sujud* dan *solat*'],[57.6,'ketika di bulan Ramadan, betul?']]],
[59.38,63.0,[[59.4,'Dan beza *amalan* adik tu'],[61.0,'dengan abang dia'],[61.85,'ibarat *langit dan bumi*',92]]],
[63.38,64.3,[[63.4,'Bayangkan…',104]]],
[64.38,65.85,[[64.4,'kalaulah kita ambil *betul-betul*']]],
[65.88,68.45,[[65.9,'bulan Ramadan ni, *satu bulan*'],[67.6,'untuk kita buat *perubahan*']]],
[68.55,71.05,[[68.6,'Barang siapa berpuasa'],[69.6,'dengan penuh *keimanan*,']],(t,a)=>jarak('AL-BUKHARI 38',W/2,566,26,4,UG,a)],
[71.1,72.85,[[71.12,'dengan penuh *penghisaban*'],[72.1,'di bulan Ramadan,']]],
[73.1,75.15,[[73.15,'akan *diampunkan* dosa-dosanya'],[74.4,'yang terdahulu']]],
[75.4,77.7,[[75.42,'Kalau kita rasa kita ni'],[76.3,'banyak, banyak,'],[76.95,'*banyak dosa*',92]]],
[77.85,79.45,[[77.88,'Allah *hadiahkan*'],[78.55,'bulan ini untuk kita']]],
[79.55,81.5,[[79.6,'untuk kita mencari *keampunan*']]],
[81.6,82.75,[[81.65,'So jangan *lepaskan* peluang,']]],
[82.85,84.55,[[82.88,'jangan lepaskan walaupun'],[83.6,'*sesaat* yang kita ada']]],
[84.65,86.05,[[84.68,'untuk kita *banyak-banyak*'],[85.4,'beribadah,']]],
[86.12,87.6,[[86.15,'*bertaubat*,'],[86.7,'memohon keampunan,']]],
[87.66,90.0,[[87.7,'dan semoga *Allah mengampuni*'],[88.8,'dosa-dosa kita']]]];
function kapsyen(t){const q=t;for(const[a,z,L,x]of CAP){if(q<a-.05||q>z+.12)continue;const kel=1-ss(z-.2,z+.02,q);let y=L.length>1&&!x?.length?378:420;if(x&&L.length===1)y=478;for(const[m,s,sz=78]of L){const k=ss(m,m+.34,q);y+=0;baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(q,kel*ss(a,a+.4,q))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const tj=t<V0,akh=ss(90.0,90.8,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.6*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.7,240,300],[93.0,240,300]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 05',W/2,994,36,9,EM,a(.8));baris('*Satu Ramadan Lagi*',1080,78,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 05',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 {const a=ss(23.8,24.2,t)*(1-ss(26.7,27.05,t)),b=ss(49.5,49.9,t)*(1-ss(53.0,53.4,t));if(a>0)bulan12((t-24.0)/2.4,a);if(b>0)bulan12((t-49.6)/2.6,b,ss(52.0,52.4,t))}
 {const a=ss(14.4,14.9,t)*(1-ss(17.9,18.3,t));if(a>0)jarak('TANGLUNG = SIMBOL SAHAJA',W/2,1770,25,4,UG,a)}
 if(akh>0){const a=x=>ss(x,x+.7,t);baris('Satu Ramadan lagi,',560,78,a(90.5));baris('*beza langit dan bumi*',690,110,a(90.9));hias(752,120,a(91.3));jarak('JUMPA DI EPISOD 06',W/2,816,32,7,KR,a(91.7));jarak('CHILL RAMADAN',W/2,872,25,8,EM,a(91.9));jarak('Suara & sumber: TikTok @nisaafadhilatun',W/2,1700,28,1,KR,a(92.1),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
