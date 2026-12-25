// Chill Ramadan Episod 3 "Firaun Dalam Diri": petikan suara asal + dunia 3D (Mesir, istana, Khandaq, kampung). window.lukis(t) melukis satu bingkai pada saat t (tiada keadaan tersimpan).
import {T,K,PI,rng,mix,ss,clamp,U} from './bina.js';import {LOD,mat,sph} from './asas.js';import {murid} from './watak.js';import * as D from './dunia.js';import * as B from './benda.js';import * as E from './mesir.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
await Promise.all(['80px Serif2','80px Italik','600 40px Sans2','500 40px Sans2'].map(f=>document.fonts.load(f)).concat(document.fonts.load('80px Amiri','رمضان')));
const W=1080,HH=1920,V0=3.4,TAMAT=75,MUL=await(await fetch('mulut.json')).json(),S1=Math.sin;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;D.sediaEnv(r);
const cam=new T.PerspectiveCamera(40,W/HH,.3,3000),ada={},set=n=>ada[n]||(ada[n]=(D[n]||E[n])());
// ---- watak ----
const O=(gaya,shirt,o={})=>murid({gaya,shirt,pants:shirt,...o}),DW={dewasa:true,pipi:.28},DY={...DW,lengan:0xf0e4cc,trim:0xe8b84a,kolar:0xe8b84a,pants:0xf0e4cc};
const Q={
 U:O('songkok',0x8c2636,{...DW,kopiah:true,topi:0xf4f1ff,pants:0x2c2a44,kulit:0xdca377}), // penceramah (ilustrasi, bukan potret)
 A:O('songkok',0x18988c,{sampin:0x7a2f5a,kulit:0xe8ae80}),S:O('tudung',0xb9a4ec,{tdg:0xf07fa6,trim:0xf3dca6}),
 I:O('tudung',0x2f8f83,{...DW,tdg:0xf0c46a,trim:0xf3dca6}),Y:O('songkok',0x33509e,{...DW,sampin:0x8c2f4a,kulit:0xd69a6c}),
 L:O('jambul',0x5d7a3a,{...DW,lengan:0x5d7a3a,trim:0xffd45e,kolar:0xffd45e,pants:0x2f2b45,kulit:0xe0a878}),
 C:O('ekor',0xe23b43,{lengan:0xe23b43,trim:0xffd45e,kolar:0xffd45e,skirt:0xe23b43,pants:0x2b3a6b,kulit:0xf9cda6}),N:O('jambul',0xf0a022,{lengan:0xf0a022,trim:0xfff0c0,kolar:0xfff0c0,pants:0x5a2d82,kulit:0x8f5a38}),
 F:O('songkok',0xe2d0ac,{...DW,kulit:0xc98a58,sampin:0x234a8c,rambut:0x15101a}),E1:O('jambul',0xf0e4cc,{...DY,kulit:0xb97a4e}),E2:O('jambul',0xf0e4cc,{...DY,kulit:0x9c6440,cermin:true})};
const KW=Object.values(Q),TG={U:1.28,I:1.24,Y:1.3,L:1.3,F:1.42,E1:1.1,E2:1.1},HF=E.hiasFiraun(Q.F),PERUT=sph(1,new T.MeshStandardMaterial({color:0xe2d0ac,roughness:.85}),0,1.02,.12);Q.F.tor.add(PERUT);
const AIR=[0,1].map(()=>{const a=sph(.075,new T.MeshStandardMaterial({color:0xbfe6ff,roughness:.08,emissive:0x8fd0ff,emissiveIntensity:.55}),0,0,.9);a.visible=false;Q.A.hg.add(a);return a});
function baku(o,p){LOD.k=.36;const k=murid(o);LOD.k=1;k.pose(p);k.g.updateMatrixWorld(true);const L=[];const jalan=m=>{if(!m.visible)return;if(m.isMesh&&m.geometry.attributes.position){const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrixWorld),n=g.attributes.position.count,c=new Float32Array(n*3),q=m.material.map?new T.Color(0x8c2f4a):m.material.color;for(let i=0;i<n;i++)c.set([q.r,q.g,q.b],i*3);const h=new T.BufferGeometry();h.setAttribute('position',g.attributes.position);if(!g.attributes.normal)g.computeVertexNormals();h.setAttribute('normal',g.attributes.normal);h.setAttribute('color',new T.BufferAttribute(c,3));L.push(h)}m.children.forEach(jalan)};jalan(k.g);return mergeGeometries(L)}
const HD={hL:[-.42,1.35,.85],hR:[.42,1.35,.85],pL:[-1,-.4,-.2],pR:[1,-.4,-.2]};
// rakyat di istana (tunduk): watak ringkas dibakar jadi satu mesh
const RAKYAT=[0xe9dcc2,0xd8c6a4,0xc9b08c,0xf0e6d2].map((c,i)=>baku({gaya:i===2?'panjang':'jambul',shirt:c,pants:c,skirt:c,lengan:c,trim:[0xe8b84a,0x2f8f9a,0xc43a3a,0x234a8c][i],kolar:[0xe8b84a,0x2f8f9a,0xc43a3a,0x234a8c][i],kulit:[0xb97a4e,0x9c6440,0xc98a58,0xa86c44][i],...DW},{bow:.34,hx:.42,hL:[-.12,1.15,.72],hR:[.12,1.15,.78],pL:[-1,-.4,.2],pR:[1,-.4,.2]}));
const RM=RAKYAT.map((g,j)=>{const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.75,side:T.DoubleSide}),12);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;const o=new T.Object3D(),R=rng(j+60);for(let i=0;i<12;i++){const q=i*4+j,b=Math.floor(q/8),l=q%8,x=(l<4?-1:1)*(2.6+(l%4)*3.1);o.position.set(x+(R()-.5)*.7,0,4+b*4.4+(R()-.5)*.8);o.rotation.set(0,PI+(R()-.5)*.2+Math.sign(x)*.12,0);o.scale.setScalar(1.05+.12*R());o.updateMatrix();m.setMatrixAt(i,o.matrix)}return m});
// ---- prop ----
const PR={hidang:B.hidang(),timbun:B.timbun(),kosong1:B.kosong(),kosong2:B.kosong(),kitab:B.rehal(null,1),kipas1:E.kipas(),kipas2:E.kipas(),batu:E.duaBatu(),mangkuk:E.mangkukKosong(),alat:E.alat(),alat2:E.alat(),bakul1:E.bakulTanah(),bakul2:E.bakulTanah(),sejadah:E.sejadah(),pancar:E.pancar(),alas:(()=>{const k=new K();k.a(new T.IcosahedronGeometry(3.2,3),0xb08a72,0,-1.5,0,{s:[1.35,.62,1.05],r:.95});const m=k.jadi();return m})()};
const letak=(n,x,y,z,s=1,ry=0,rx=0,rz=0)=>{const o=PR[n];SC.add(o);o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);return o};
const reset=()=>{Q.F.hg.scale.setScalar(.82);PERUT.visible=false;AIR.forEach(a=>a.visible=false);HF.tk.visible=false};
// ---- gerak ----
const mulut=t=>{const i=clamp(t*30,0,MUL.length-1.01),k=Math.floor(i);return t<V0||t>69.8?0:mix(MUL[k],MUL[k+1],i-k)},kelip=(t,s)=>{const u=(t+s*1.37)%3.7;return u>.16?1:Math.abs(u-.08)/.08};
const tenang=(t,s)=>{const q=S1(t*1.6+s*1.3);return{sq:.010*q,lean:.018*q,hz:.03*S1(t*1.1+s),hy:.06*S1(t*.8+s*2),blink:kelip(t,s),mouth:0}};
let SC=null;const org=(n,t,p={})=>{const k=Q[n];SC.add(k.g);k.g.visible=true;const s=(TG[n]||1)*(p.s||1);k.pose({...tenang(t,KW.indexOf(k)),...p,s})};
const jalan=(t,f=5.2)=>({l:[.42*S1(t*f),-.42*S1(t*f)],y:.09*Math.abs(S1(t*f)),hL:[-.62,.82,-.42*S1(t*f)],hR:[.62,.82,.42*S1(t*f)]});
const doa={hL:[-.24,1.62,.86],hR:[.24,1.62,.86],pL:[-1,-.5,.1],pR:[1,-.5,.1],rL:[0,1,-.3],rR:[0,1,-.3]},dada={hR:[-.12,1.42,.62],pR:[.8,-.5,.2],rR:[-.4,0,-1]},duduk={duduk:true},pangku={hL:[-.4,1.0,.8],hR:[.4,1.0,.8]};
const syarah=t=>({hL:[-.62-.1*S1(t*1.9),1.5+.18*S1(t*2.3),.85],hR:[.66+.12*S1(t*1.6+1),1.66+.22*S1(t*2.1+2),.8],pL:[-1,-.7,0],pR:[1,-.7,0],mouth:mulut(t),hy:.12*S1(t*.9),hx:.05*S1(t*1.7),brow:.4*S1(t*1.3)});
const lx=D.lorongX,W1=0xffbf78,W2=0xffd9a0,lw=(x,y,z,c,k,j)=>[x,y,z,c,k,j],AP=0xff9a4a;
const perut=k=>{PERUT.visible=k>.01;PERUT.scale.set(.52+.42*k,.50+.34*k,.42+.62*k)};
const takhta=(t,p={})=>org('F',t,{...duduk,y:9.3,z:-20.2,...p}),juadah=(t,p={},z=0)=>{letak('timbun',0,.08,z+4.0,1.05);org('F',t,{...duduk,z,y:.1,...p})};
const OB=[lw(-11,9.6,-9,AP,52,46),lw(11,9.6,-9,AP,52,46),lw(-11,9.6,9,AP,40,44),lw(11,9.6,9,AP,40,44)],G2={sh:[0,8,-16,16],arah:[.35,.8,.75],bl:[.3,.45,-1]};
// ---- syot: [mula, tamat, set, kamera awal, kamera akhir, lakonan, pilihan] kamera=[x,y,z, sasar x,y,z, fov] ----
const SY=[
[0,3.45,'mesir',[0,17,86,0,33,-60,46],[0,14,68,0,31,-60,46],t=>{},{sh:[0,8,-40,70],bl:[.15,.44,-1],br:.058,dy:-60,lp:[lw(0,9,-30,AP,90,70),lw(0,8,4,AP,60,50),lw(0,12,-50,W1,60,60)]}],
[3.45,6.3,'surau',[2.4,8.4,20.5,0,3.8,-6,40],[.4,7.2,16.6,0,3.7,-6,40],t=>{org('U',t,{...duduk,z:-7,...syarah(t)});letak('kitab',0,0,-3.4,1.05);org('A',t,{...duduk,x:-3.1,z:.6,ry:PI-.5,...pangku});org('S',t,{...duduk,x:3.0,z:.4,ry:PI+.5,...pangku});org('N',t,{...duduk,x:-6.0,z:-2.2,ry:PI-1.1,...pangku});org('C',t,{...duduk,x:6.0,z:-2.4,ry:PI+1.1,...pangku})},{sh:[0,2,-3,16],bl:[-.3,.34,-1],lp:[lw(0,9,2,W2,40,44),lw(0,3,-1,W1,8,20)]}],
[6.3,9.2,'istana',[-3,7,50,0,14,-20,47],[0,8,31,0,14,-20,47],t=>{takhta(t,{hL:[-.72,1.0,.7],hR:[.72,1.0,.7],hx:-.04,marah:.35});for(const[n,x]of[['E1',-5.6],['E2',5.6]])org(n,t,{x,y:6.6,z:-17.6,ry:-Math.sign(x)*.35,...HD});HF.tk.visible=true},{sh:[0,8,-4,34],lp:[...OB,lw(0,16,-12,W2,46,40)]}],
[9.2,11.25,'istana',[3.4,7.4,-1.2,0,13.4,-17,44],[1.4,7.0,-3.6,0,13.4,-17,44],t=>{const u=ss(9.2,9.8,t);HF.tk.visible=true;org('F',t,{y:6.6,z:-15.6,hL:[mix(-.6,-1.0,u),mix(1.2,2.5,u),.3],hR:[mix(.6,1.02,u),mix(1.2,2.35,u),.45],pL:[-1,-.3,0],pR:[1,-.3,0],marah:.7,mouth:mulut(t),hx:-.08,brow:.4})},{...G2,lp:[OB[0],OB[1],lw(0,9,-6,W2,34,34),lw(0,18,-14,AP,30,30)]}],
[11.25,14.5,'istana',[5.5,9.4,33,0,11.8,-16,43],[0,8.6,29,0,12.0,-16,43],t=>{RM.forEach(m=>{SC.add(m);m.visible=true});HF.tk.visible=true;org('F',t,{y:6.6,z:-15.6,s:1.25,hL:[-1.02,2.5+.06*S1(t*3),.3],hR:[1.05,2.35,.4],pL:[-1,-.3,0],pR:[1,-.3,0],marah:.7,mouth:mulut(t),hx:-.05})},{sh:[0,5,4,30],arah:[.35,.8,.75],lp:[...OB,lw(0,15,-9,W2,60,36)]}],
[14.5,19.45,'istana',[-6,11.8,8.6,0,12.2,-20,41],[4,11.2,4.8,0,12.0,-20,41],t=>{const q=S1(t*2.0);takhta(t,{hL:[-.78,1.05,.62],hR:[.3,2.05,.78],pR:[1,-.6,0],lean:.10,hz:.12,blink:t>17.4&&t<19.1?0:.72,mouth:0,marah:-.1,hx:-.06});for(const[n,x,k]of[['E1',-4.7,'kipas1'],['E2',4.7,'kipas2']]){const d=Math.sign(x);org(n,t,{x,y:6.6,z:-19.0,ry:-d*.5,hL:[-.1+.1*q*d,1.35,.8],hR:[.2+.1*q*d,1.6,.8],pL:[-1,-.4,.2],pR:[1,-.4,.2]});letak(k,x+d*.35+.1*q*d,10.2,-18.2,.8,-d*.2,-.1,d*(-.02+.15*q))}},{...G2,lp:[OB[0],OB[1],lw(0,13,-8,W2,40,36)]}],
[19.45,20.8,'istana',[1.6,12.8,-10.4,0,13.0,-20,37],[.8,12.7,-11.4,0,13.0,-20,37],t=>{const u=ss(19.6,19.9,t);takhta(t,{hL:[-.78,1.05,.62],hR:[mix(.7,.86,u),mix(1.3,2.65,u),mix(.6,.35,u)],pR:[1,.1,0],blink:1,brow:.7,look:[.4*S1(t*7),.3],hy:.16*S1(t*7),mouth:0,marah:-.1})},{...G2,lp:[OB[0],OB[1],lw(2,14,-10,W2,26,30)]}],
[20.8,23.25,'istana',[3.6,9.6,22.5,0,3.0,1.4,38],[1.2,8.8,19.6,0,3.0,1.4,38],t=>{const h=.5+.5*S1(t*6);perut(.25);juadah(t,{hL:[-.86,1.1,.78],hR:h>.3?[.2,mix(1.3,2.05,h),.9]:[.95,1.05,.8],mouth:.65*h,marah:.1,hx:.08,look:[0,-.5]})},{sh:[0,2,2,14],lp:[OB[2],OB[3],lw(0,8,12,W2,36,40),lw(0,14,-10,AP,60,50)]}],
[23.25,26.5,'istana',[0,10,20,0,2.0,2.4,40],[0,18.5,23,0,1.7,2.4,42],t=>{const h=S1(t*3);perut(.5);juadah(t,{hL:[-.44,1.12+.05*h,1.06],hR:[.44,1.12-.05*h,1.06],mouth:t>25.4?.35:0,blink:t>24.6?0:.6,hx:-.12,lean:.05*h});for(const[n,x]of[['E1',-5.6],['E2',5.6]])org(n,t,{x,z:-1.4,ry:-Math.sign(x)*.8,...HD,hx:.2})},{sh:[0,2,2,18],lp:[OB[2],OB[3],lw(0,10,13,W2,46,44),lw(0,14,-10,AP,60,50)]}],
[26.5,29.55,'istana',[4.6,6.2,19.5,0,3.7,0,39],[1.6,5.6,16.2,0,3.5,0,39],t=>{const u=ss(26.7,29.4,t);perut(mix(.45,1.25,u)*(1+.02*S1(t*9)));org('F',t,{...duduk,z:0,y:.1,hL:[-.8-.12*u,1.1,.7+.45*u],hR:[.8+.12*u,1.1,.7+.45*u],marah:mix(-.1,.4,u),blink:mix(.6,1,u),brow:u,hx:-.05});letak('kosong1',-4.6,.1,3.2,.9);letak('kosong2',4.8,.1,3.6,.9)},{sh:[0,2,2,12],lp:[OB[2],OB[3],lw(0,8,11,W2,34,40),lw(0,12,-10,AP,60,50)]}],
[29.55,31.95,'istana',[0,5.4,16.4,0,3.9,0,41],[0,8.6,28,0,6.6,0,46],t=>{const u=ss(29.7,31.6,t);perut(1.25);Q.F.hg.scale.setScalar(.82*mix(1,2.15,u)*(1+.018*S1(t*16)*u));org('F',t,{...duduk,z:0,y:.1,hL:[-.95,1.0,1.1],hR:[.95,1.0,1.1],marah:mix(.4,1,u),mouth:0,brow:.3,hz:.05*S1(t*13)*u,hx:-.06})},{sh:[0,4,0,18],lpT:t=>[OB[2],OB[3],lw(0,9,13,mix2(W2,0xff6a3a,ss(29.8,31.4,t)),48,44),lw(0,16,-8,0xff5a3a,90*ss(29.8,31.4,t),50)],naik:[29.8,33.5]}],
[31.95,36.95,'gurun',[-10,8,50,0,20,-100,42],[3,7,38,0,20,-100,42],t=>{},{sh:[0,6,-70,90],bl:[.095,.275,-1],br:.05,g:t=>({bayu:mix(.1,.5,ss(33,35,t))}),lp:[lw(0,12,-52,W1,34,80),lw(-6,10,-6,W1,40,60)]}],
[36.95,40.85,'khandaq',[5.5,13.5,25,.3,-1.4,-7,42],[1.6,9.6,16.5,.4,-1.4,-10,42],t=>{letak('alat',-1.9,-5.0,-2.4,.98,.35);letak('alat2',3.2,-5.0,-13,.95,-.5);letak('bakul1',2.0,-5.0,-3.4,1.0);letak('bakul2',-1.6,-5.0,-10.5,.95,1)},{sh:[0,0,-6,26],arah:[.7,.6,.3],bl:[-.16,.33,-1],br:.05,lp:[lw(-1,5,4,W2,34,40),lw(3,3,-12,W1,34,36),lw(0,4,-34,AP,40,50)]}],
[40.85,46.75,'khandaq',[2.8,7.4,10.6,-.2,1.2,-4,36],[-.4,6.2,7.0,0,1.25,-4,34],t=>{letak('alas',0,.35,-4,1,.2);letak('batu',0,.80,-4,.92,.12+.05*S1(t*.4));letak('alat',-6.2,.9,-9.5,.9,.6);letak('bakul1',5.6,1.2,-9.4,.95)},{sh:[0,1,-4,10],arah:[.5,.8,.45],bl:[-.16,.36,-1],br:.05,lpT:t=>[lw(-2.5,5,0,W2,mix(14,26,ss(41,44,t)),26),lw(3,3.4,-7,AP,16,22),lw(0,7,-5,0xffe6b0,mix(4,20,ss(42.8,44.6,t)),20)]}],
[46.75,50.4,'khandaq',[-3.2,10.0,7.4,0,.9,-4,37],[-1.2,8.8,5.0,0,1.0,-4,36],t=>{letak('alas',0,.35,-4,1,.2);letak('mangkuk',0,.84,-4,1.0,.3)},{sh:[0,1,-4,10],arah:[.5,.8,.45],bl:[-.16,.36,-1],br:.05,si:.8,lp:[lw(-2.5,5,0,W2,15,24),lw(4,3.4,-7,AP,12,22)]}],
[50.4,53.4,'gurun',[12,6,2,0,20,-100,46],[5,5.4,-9,0,20,-100,46],t=>{},{sh:[0,6,-70,90],bl:[-.15,.29,-1],br:.05,g:t=>({bayu:mix(.4,1,ss(50.6,52,t))}),lp:[lw(0,12,-52,W1,42,80),lw(4,10,-30,W1,36,60)]}],
[53.4,56.15,'dalam',[0,13.0,22.5,0,2.4,-2.4,40],[0,11.6,20.5,0,2.2,-2.4,40],t=>{letak('hidang',0,.05,-1.4);org('Y',t,{...duduk,x:-2.6,z:-7,ry:.2,...pangku});org('I',t,{...duduk,x:2.6,z:-7,ry:-.2,...pangku});org('A',t,{...duduk,x:-3.5,z:3.4,ry:2.35,...pangku,hx:.16,hy:.2});org('S',t,{...duduk,x:3.5,z:3.4,ry:-2.35,...pangku,hy:-.3})},{sh:[0,2,-2,16],bl:[.33,.42,-1],br:.08,lp:[lw(0,10,-1,W1,46,46),lw(0,7,14,W2,16,40)]}],
[56.15,59.15,'dalam',[-3.4,6.4,12.2,.1,3.2,-3.4,38],[-1.0,5.8,10.6,.1,3.1,-3.4,38],t=>{const u=ss(57.4,58.2,t);letak('hidang',0,.05,-.6,.82);org('A',t,{...duduk,z:-5.0,s:1.2,hL:[-.2,1.12,.84],hR:[.2,1.12,.9],pL:[-1,-.4,.2],pR:[1,-.4,.2],hx:mix(.26,-.02,u),look:[0,mix(-.8,.2,u)],brow:.5*(1-u),marah:mix(-.42,0,u),hz:.06*S1(t*1.6)})},{sh:[0,2,-3,12],bl:[.33,.42,-1],lp:[lw(0,10,1,W1,44,44),lw(3,6,8,W2,16,34)]}],
[59.15,63.05,'dalam',[0,5.4,14.8,0,6.2,-8,42],[0,4.6,9.8,0,4.7,-8,40],t=>{const u=ss(61.2,62.1,t),q=ss(61.6,62.8,t);org('A',t,{x:0,z:-4.6,s:1.15,marah:.5*(1-u)-.0,brow:.5*q,hx:mix(.16,-.06,u),blink:q>.5?0:kelip(t,1),mouth:0,...(u<.5?{hL:[-.12,1.35,.72],hR:[.12,1.35,.8],pL:[-1,-.4,.2],pR:[1,-.4,.2]}:{...dada,hL:[-.66,.85,.2]})})},{sh:[0,2,-4,12],g:t=>({tikar:0,binatang:{x:0,y:mix(7.7,7.2,ss(59.1,61,t)),s:mix(11.5,13.2,ss(59.1,61,t))*(1+.012*S1(t*5)),k:ss(60.75,62.7,t),a:ss(59.0,59.6,t)}}),bl:[.33,.42,-1],lpT:t=>{const q=ss(61.0,62.6,t);return[lw(0,2.2,4,mix2(0xff8a5a,W2,q),mix(24,34,q),40),lw(0,11,-2,W1,mix(6,26,q),40)]},naik:[60.7,63.6]}],
[63.05,65.8,'dalam',[3.4,6.2,13.0,0,3.0,-3.4,39],[1.0,7.4,15.0,0,2.8,-3.4,39],t=>{letak('timbun',0,.05,-3.4,.92);org('L',t,{...duduk,z:-4.8,hL:[-.5,1.0,.86],hR:[.5,1.0,.86],marah:-.42,blink:.55,hx:.10,hz:.14,lean:.04*S1(t*1.4),look:[.5,-.5]})},{sh:[0,2,-3,14],bl:[.33,.42,-1],si:.7,lp:[lw(0,9,1,W1,30,40),lw(-4,6,9,0x9a8cff,16,34)]}],
[65.8,TAMAT+.1,'kampung',null,null,t=>{const x=lx(6);letak('sejadah',x+.3,.07,6.6,1.15,PI+.35);org('A',t,{...duduk,x,z:6.0,y:.05,s:1.12,ry:.35,...doa,hL:[-.34,1.66+.05*S1(t*2),.92],hR:[.34,1.66+.05*S1(t*2),.92],hx:mix(.10,-.24,ss(66.9,67.9,t)),blink:t<67.3?0:1,look:[0,.9],brow:1,mouth:0});{const k=ss(66.15,67.5,t);AIR.forEach((a,i)=>{a.visible=k>0&&k<1;a.position.set((i?1:-1)*(.38+.10*k),mix(-.02,-.62,k),mix(.93,.80,k));a.scale.set(.8,1.25,.6).multiplyScalar(ss(0,.12,k))})}const p=letak('pancar',x+.3,2.4,6.9);p.u.k.value=1.25*ss(67.0,69.2,t);const u=ss(66.9,72.0,t),w=ss(65.8,68,t);return[x+mix(3.4,.6,u),mix(4.6,6.4,u),mix(20.4,21,u)-w*1.6,x+mix(.2,.3,u),mix(2.7,27,u),mix(5.6,-34,u),mix(38,52,u),mix(-150,-60,u)]},{sh:[0,3,2,22],bl:[.20,.80,-1],br:.05,lpT:t=>[lw(lx(6)+3,7,13,W1,34,34),lw(lx(6),4,2,0xffd78a,30*ss(67,68.4,t),30),lw(-8,9,-14,W1,40,44),lw(8,9,-36,W1,46,50)]}]
];
const _a=new T.Color(),_b=new T.Color();function mix2(a,b,k){return _a.set(a).lerp(_b.set(b),k).getHex()}
// debu emas (babak sifat kebinatangan hilang)
let DEBU=null;const debu=s=>{if(!DEBU){const R=rng(31),L=[];for(let i=0;i<220;i++)L.push([(R()-.5)*13,1+R()*11,-9.6+R()*6]);DEBU=D.kelip(s,L,{sz:4.2,naik:5,laju:1.5,c:0xffc65a})}s.add(DEBU);return DEBU};
// ---------- 2D ----------
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=270;sm.height=480;const sg=sm.getContext('2d',{willReadFrequently:true});
const KR='#faf1de',EM='#f6cf86',PD=.32,UG='#c9bfe8';
function babak3(t,i,al){const[a,z,n,c0,c1,act,op]=SY[i],s=set(n);SC=s;KW.forEach(k=>{k.g.visible=false;k.g.removeFromParent()});Object.values(PR).forEach(p=>{p.visible=false;p.removeFromParent()});RM.forEach(m=>m.visible=false);reset();if(DEBU)DEBU.visible=false;U.t.value=t;
 const u=(t-a)/(z-a),e=op.ez?ss(0,1,u):u*.75+.25*ss(0,1,u),pasang=c=>{cam.fov=c[6];cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4],c[5]);cam.setViewOffset(W,HH,0,c[7]??op.dy??-150,W,HH);cam.updateProjectionMatrix();cam.updateMatrixWorld()};if(c0)pasang(c0.map((q,j)=>mix(q,c1[j],e)));const kc=act(t);if(kc)pasang(kc);
 s.sedia({...op,lp:op.lpT?op.lpT(t):op.lp});s.fog.density=(s.f0??=s.fog.density)*(op.fk??1);s.gerak(t,{...(op.g?op.g(t):{}),nyala:op.nyala?.(t),lampu:op.lamp?.(t)});if(op.naik){const q=debu(s);q.visible=true;q.u.k.value=1.4*ss(op.naik[0],op.naik[0]+.9,t)*(1-ss(op.naik[1]-.7,op.naik[1],t))}
 r.render(s,cam);g.globalAlpha=al;g.drawImage(r.domElement,0,0);g.globalAlpha=1;return op}
// teks *emas condong*; setiap baris [masa, teks, saiz]
const lebar=(q,sz)=>q.split('*').reduce((w,p,i)=>{g.font=`${sz}px ${i%2?'Italik':'Serif2'}`;return w+g.measureText(p).width},0);
function baris(q,y,sz,al,{dy=0,maks=950}={}){if(al<=.004)return;let w=lebar(q,sz);if(w>maks){sz*=maks/w;w=lebar(q,sz)}let x=W/2-w/2;g.save();g.globalAlpha=al;g.textAlign='left';g.textBaseline='alphabetic';q.split('*').forEach((p,i)=>{if(!p)return;g.font=`${sz}px ${i%2?'Italik':'Serif2'}`;g.fillStyle=i%2?EM:KR;g.shadowColor='rgba(8,4,28,.95)';for(const b of[34,10]){g.shadowBlur=b;g.fillText(p,x,y+dy)}g.shadowBlur=0;g.fillText(p,x,y+dy);x+=g.measureText(p).width});g.restore()}
function jarak(q,x,y,sz,tr,c,al=1,al2='center',bold=600){g.save();g.globalAlpha=al;g.font=`${bold} ${sz}px Sans2`;g.letterSpacing=tr+'px';g.fillStyle=c;g.textAlign=al2;g.shadowColor='rgba(8,4,28,.9)';g.shadowBlur=14;g.fillText(q,x+(al2==='center'?tr/2:0),y);g.restore()}
function arab(q,y,sz,al,c=EM){if(al<=.004)return;g.save();g.globalAlpha=al;g.direction='rtl';g.textAlign='center';g.font=`${sz}px Amiri`;g.fillStyle=c;g.shadowColor='rgba(8,4,28,.95)';for(const b of[30,10]){g.shadowBlur=b;g.fillText(q,W/2,y)}g.restore()}
function hias(y,l,al){if(al<=.004)return;g.save();g.globalAlpha=al*.8;g.strokeStyle=g.fillStyle=EM;g.lineWidth=2.5;g.beginPath();g.moveTo(W/2-l,y);g.lineTo(W/2-22,y);g.moveTo(W/2+22,y);g.lineTo(W/2+l,y);g.stroke();g.beginPath();g.moveTo(W/2,y-10);g.lineTo(W/2+10,y);g.lineTo(W/2,y+10);g.lineTo(W/2-10,y);g.fill();g.restore()}
// kapsyen: [mula, tamat, baris[[masa, teks, saiz?]], tambahan]
const CAP=[
[3.55,6.35,[[3.6,'Pernah terfikir tak,'],[4.5,'dalam *sejarah manusia*'],[5.6,'yang panjang ni']]],
[6.4,9.2,[[6.4,'kenapa *Firaun* berani'],[7.8,'sebut dan mengaku']]],
[9.25,11.3,[[9.3,"*Ana rabbukumul a'la*",92]],(t,a)=>{arab('أَنَا رَبُّكُمُ الْأَعْلَىٰ',352,96,a);jarak("SURAH AN-NAZI'AT, 79:24",W/2,566,26,4,UG,a)}],
[11.3,14.55,[[11.3,'“Aku adalah tuhan kamu'],[12.7,'yang *paling tinggi*”',92]]],
[14.72,17.5,[[14.74,'Rupanya Firaun ni,'],[16.3,'*seumur hidup* dia']],(t,a)=>jarak('KISAH YANG DINUKILKAN DALAM KITAB',W/2,566,26,4,UG,a)],
[17.5,20.8,[[17.54,'dia *tak pernah sakit*'],[19.54,'walaupun pening kepala']]],
[20.8,23.2,[[20.84,'dan dia tak pernah pun'],[21.94,'*rasa lapar*',104]]],
[23.3,26.55,[[23.32,'Hidup dia ni *terlalu selesa*,'],[25.62,'*terlalu kenyang*',92]]],
[26.6,29.6,[[26.62,'Dan perut manusia ni,'],[27.92,'kalau *sentiasa penuh*']]],
[29.62,31.9,[[29.66,'*ego* akan membuak-buak',84]]],
[32.0,34.8,[[32.01,'Tapi cuba kita bandingkan'],[33.39,'dengan *kekasih Allah*']]],
[34.85,36.95,[[34.87,'*Rasulullah* S.A.W.',108]]],
[37.05,40.9,[[37.07,'Dalam *Perang Khandaq*,'],[38.57,'saat baginda'],[39.57,'menggali parit']]],
[40.95,43.1,[[40.97,'sahabat nampak'],[41.87,'Nabi selak baju']]],
[43.15,46.75,[[43.17,'dan ada *dua ketul batu*'],[44.77,'terikat dekat perut baginda']],(t,a)=>jarak('RUJUK: AL-BUKHARI 4101 · AT-TIRMIZI 2371',W/2,566,26,3,UG,a*ss(44.8,45.3,t))],
[46.8,47.9,[[46.81,'Kenapa?',104]]],
[48.0,50.45,[[48.01,'Sebab nak *tahan lapar*'],[49.11,'yang amat sangat']]],
[50.5,53.4,[[50.52,'Tapi baginda *memilih*'],[52.02,'*untuk lapar*',104]]],
[53.55,56.2,[[53.6,'Sebab tu Allah'],[54.5,'*syariatkan puasa*',92]]],
[56.25,59.2,[[56.27,'bukan untuk *seksa*'],[57.47,'kita ni tak makan,']]],
[59.25,63.05,[[59.27,'tapi Allah nak'],[60.37,'*matikan Firaun*',104],[61.93,'dalam diri kita tu']]],
[63.12,65.85,[[63.17,'Hati yang *kenyang*,'],[64.37,'dia susah nak menangis']]],
[65.92,70.1,[[65.97,'tapi hati yang *lapar*,'],[67.51,'doanya *menembus langit*']]]];
function kapsyen(t){const q=t;for(const[a,z,L,x]of CAP){if(q<a-.05||q>z+.12)continue;const kel=1-ss(z-.2,z+.02,q);let y=L.length>1&&!x?.length?378:420;if(x&&L.length===1)y=478;for(const[m,s,sz=78]of L){const k=ss(m,m+.34,q);y+=0;baris(s,y,sz,k*kel,{dy:22*(1-k)});const nx=L[L.findIndex(e=>e[0]===m)+1];y+=Math.max(nx?.[2]||78,78)*1.2}if(x)x(q,kel*ss(a,a+.4,q))}}
const larut=j=>j>0&&j<SY.length;
window.lukis=t=>{let i=SY.findIndex(s=>t<s[1]-1e-6);if(i<0)i=SY.length-1;const[A0,Z0]=SY[i];g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(larut(i)&&t<A0+PD){babak3(t,i-1,1);babak3(t,i,.5+.5*(t-A0)/PD)}else if(larut(i+1)&&t>Z0-PD){babak3(t,i,1);babak3(t,i+1,.5*(t-Z0+PD)/PD)}else babak3(t,i,1);
 sg.clearRect(0,0,270,480);sg.filter='brightness(.92) contrast(2.3) blur(5px)';sg.drawImage(o,0,0,270,480);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.33;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const tj=t<V0,akh=ss(70.0,70.8,t);{let q=g.createLinearGradient(0,0,0,860);q.addColorStop(0,'rgba(10,6,34,.62)');q.addColorStop(.55,'rgba(10,6,34,.38)');q.addColorStop(1,'rgba(10,6,34,0)');g.fillStyle=q;g.fillRect(0,0,W,860);q=g.createLinearGradient(0,1500,0,HH);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.6)');g.fillStyle=q;g.fillRect(0,1500,W,420);if(akh>0){q=g.createLinearGradient(0,1480,0,1700);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,`rgba(8,4,26,${.6*akh})`);g.fillStyle=q;g.fillRect(0,1480,W,440)}q=g.createRadialGradient(W/2,HH*.52,HH*.34,W/2,HH*.52,HH*.66);q.addColorStop(0,'rgba(8,4,26,0)');q.addColorStop(1,'rgba(8,4,26,.4)');g.fillStyle=q;g.fillRect(0,0,W,HH)}
 // tahi bintang
 for(const[m,x,y]of[[1.7,240,300],[72.2,240,900]]){const u=(t-m)/.9;if(u>0&&u<1){const d=x<500?1:-1,X=x+d*u*420,Y=y+u*190,q=g.createLinearGradient(X,Y,X-d*170,Y-77);q.addColorStop(0,`rgba(255,246,224,${S1(PI*u)})`);q.addColorStop(1,'rgba(255,246,224,0)');g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X-d*170,Y-77);g.stroke();g.lineCap='butt'}}
 if(t<V0+.4){const a=x=>ss(x,x+.6,t)*(1-ss(V0-.3,V0+.1,t));arab('رمضان كريم',560,80,a(.15));baris('*Chill*',742,150,a(.3));baris('Ramadan',876,150,a(.45));hias(934,155,a(.7));jarak('EPISOD 03',W/2,994,36,9,EM,a(.8));baris('*Firaun Dalam Diri*',1080,78,a(1.0))}
 const lb=ss(V0,V0+.6,t)*(1-akh)*.85;if(lb>0){jarak('CHILL RAMADAN',112,232,25,6,UG,lb,'left');jarak('EP 03',968-120,232,25,6,EM,lb,'left')}
 kapsyen(t);
 if(akh>0){const a=x=>ss(x,x+.7,t);baris('Puasa mendidik',560,78,a(70.4));baris('*sifat kehambaan*',690,122,a(70.8));hias(752,120,a(71.2));jarak('JUMPA DI EPISOD 04',W/2,816,32,7,KR,a(71.5));jarak('CHILL RAMADAN',W/2,872,25,8,EM,a(71.7));jarak('Suara & sumber: TikTok @izzharnazri',W/2,1700,28,1,KR,a(71.9),'center',500);jarak('Petikan disunting daripada video asal',W/2,1742,25,1,UG,a(71.9),'center',500)}
 const f=1-ss(0,.6,t)+ss(TAMAT-1.1,TAMAT-.1,t);if(f>0){g.globalAlpha=clamp(f);g.fillStyle='#06040f';g.fillRect(0,0,W,HH);g.globalAlpha=1}return i};
window.siap=1;
