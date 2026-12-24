// SK (LKTP) Sungai Panching Selatan (ilustrasi) + perkampungan FELDA + watak. Jam binaan: 0..100
import * as T from 'three';
import {mix,ss,rngOf,U,patch,Bina,canvasTex,clamp} from './alat.js';
import {H,SX,SZ,SY} from './alam.js';
export const OLD_OUT=52;               // sekolah kayu diganti
const CR=0xf6ecd2,BL=0x2468a8,RF=0x9a4632,WH=0xfaf8f1,GL=0x24404f,GR=0xb9b7ae;
// blok konkrit bertingkat dengan koridor menghadap +z tempatan
function blok(b,x,z,r,len,fl,t0,acc=BL){b.frame(x,SY,z,r);const D=9,FH=3.5,n=Math.round(len/4);let t=t0;b.box(0,-.4,1,len+2,.8,D+5,GR,t);
 for(let f=0;f<fl;f++){const y=.4+f*FH;t+=1.6;for(let i=0;i<=n;i++)b.box(-len/2+i*len/n,y,D/2+1.9,.38,FH,.38,WH,t+i*.05);
  t+=1.2;b.box(0,y,0,len,FH-.25,D-2.4,CR,t);for(let i=0;i<n;i++){const xx=-len/2+(i+.5)*len/n,ti=t+.8+i*.05;const door=i%2===0;if(door){b.box(xx-1,y,(D-2.4)/2,1,2.2,.14,acc,ti);b.box(xx+.7,y+1.05,(D-2.4)/2,1.5,1.25,.14,GL,ti)}else b.box(xx,y+1.05,(D-2.4)/2,3,1.25,.14,GL,ti);b.box(xx,y+1,-(D-2.4)/2,3,1.4,.14,GL,ti);b.box(xx,y+2.42,-(D-2.4)/2-.35,3.3,.12,.8,WH,ti)}
  t+=.9;b.box(0,y+FH-.25,.9,len+.6,.25,D+.4,WH,t);if(f>0){b.box(0,y,D/2+2,len,1,.16,f%2?acc:0xf2b632,t)}}
 const top=.4+fl*FH;t+=1.2;b.roof(0,top,.9,len+3,3.6,D+3.4,RF,t,1e6,4);b.box(0,top-.05,.9,len+2.6,.2,D+3,WH,t);
 for(const s of[-1,1]){b.box(s*(len/2+1.7),0,0,3.2,top,5,CR,t0+4);b.box(s*(len/2+3.35),1,0,.12,top-2,1.2,GL,t0+5);b.roof(s*(len/2+1.7),top,0,4,2,6,RF,t+.6)}
 b.frame(0,0,0);return t}
function rumah(b,x,z,r,k,t0){b.frame(x,H(x,z),z,r);const A=t0,O=62+k*9,wood=[0x7d5a3a,0x8a6a48,0x6d5238][Math.floor(k*3)],zn=0x9aa0a2;
 b.box(0,.9,0,7,2.6,6,wood,A,O);for(const i of[-1,1])for(const j of[-1,1])b.box(i*3,0,j*2.5,.25,.9,.25,0x5a452f,A,O);b.roof(0,3.5,0,8,1.7,7.4,zn,A+.8,O);b.box(0,1.1,3.05,1,1.9,.1,0x3d2b1c,A+.6,O);b.box(2.2,1.9,3.05,1.2,1,.1,0x2d3a3d,A+.6,O);b.box(0,0,3.6,1.6,.7,1,0x6b5136,A+.6,O);
 const wall=[0xf3e3c0,0xdfeae0,0xf6d9c2,0xd8e6f1,0xf7f2e6][Math.floor(k*4.99)],rf=[0xa9452c,0x3f6a8c,0x7f3b2c,0x54755a][Math.floor(k*37)%4],N=O+1;
 b.box(0,0,0,10,3.1,8,wall,N);b.box(3.2,0,5,4,2.9,3,wall,N);b.roof(0,3.1,0,11.4,2.6,9.6,rf,N+.8,1e6,1.6);b.roof(3.2,2.9,5,4.8,1.3,4,rf,N+1);b.box(-1.4,.1,4.06,1.1,2.1,.1,0x5a3a22,N+.6);b.box(-3.6,1,4.06,1.8,1.2,.1,GL,N+.6);b.box(3.2,1,6.55,2,1.2,.1,GL,N+.8);b.box(-6.6,2.5,1,3.4,.12,6,0xb8bec2,N+1);for(const j of[-1.6,3.6])b.box(-8,0,j,.15,2.5,.15,0x888888,N+1);b.frame(0,0,0)}
export const stadium=(r,u,hx=30)=>{const L=4*hx+2*Math.PI*r;let d=((u%1)+1)%1*L;if(d<2*hx)return[-hx+d,r];d-=2*hx;if(d<Math.PI*r){const a=Math.PI/2-d/r;return[hx+Math.cos(a)*r,Math.sin(a)*r]}d-=Math.PI*r;if(d<2*hx)return[hx-d,-r];d-=2*hx;const a=-Math.PI/2-d/r;return[-hx+Math.cos(a)*r,Math.sin(a)*r]};
export const inVillage=(x,z)=>{const a=Math.abs(x-SX),d=z-SZ;return a<440&&d>-120&&d<250&&(a>140||d>146)};
export const inSchool=(x,z)=>Math.abs(x-SX)<142&&z-SZ>-100&&z-SZ<152;
const road=(scene,pts,w,c,y,u)=>{const p=[],id=[],n=[];pts.forEach((q,i)=>{const a=pts[Math.max(0,i-1)],z=pts[Math.min(pts.length-1,i+1)],dx=z[0]-a[0],dz=z[1]-a[1],l=Math.hypot(dx,dz),nx=-dz/l*w/2,nz=dx/l*w/2;p.push(q[0]+nx,H(q[0]+nx,q[1]+nz)+y,q[1]+nz,q[0]-nx,H(q[0]-nx,q[1]-nz)+y,q[1]-nz);n.push(0,1,0,0,1,0);if(i){const k=i*2;id.push(k-2,k-1,k,k-1,k+1,k)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(id);const m=new T.Mesh(g,patch(new T.MeshStandardMaterial({color:c,roughness:.95,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2-y*5,polygonOffsetUnits:-4}),{noflip:true,f:'diffuseColor.rgb*=.85+.3*vn(vWP.xz*.6);'}));m.receiveShadow=true;scene.add(m);return m};
export function sekolah(scene){const b=new Bina(),X=SX,Z=SZ,R=rngOf(8);
 // ---- fasa 1: sekolah kayu beratap zink ----
 const w=(x,z,len,t)=>{b.frame(X+x,SY,Z+z,0);const O=OLD_OUT+(x+40)*.03,n=Math.round(len/4);for(let i=0;i<=n;i++)for(const j of[-3,3.6])b.box(-len/2+i*len/n,0,j,.3,.8,.3,0x5a452f,t+i*.04,O);b.box(0,.8,.4,len+.6,.2,8.4,0x8b6b47,t+1,O);b.box(0,1,-.4,len,2.5,5.6,0xa07a50,t+2,O);b.box(0,1,-.4,len+.05,.9,5.65,0x6f8fa0,t+2.2,O);
  for(let i=0;i<n;i++){const xx=-len/2+(i+.5)*len/n;b.box(xx,i%3?2:1,2.42,i%3?2.2:1.1,i%3?1.1:2.1,.1,i%3?0x31424a:0x4c3220,t+2.8+i*.05,O);b.box(xx,2,-3.23,2.2,1.1,.1,0x31424a,t+2.8,O)}for(let i=0;i<=n;i++)b.box(-len/2+i*len/n,1,4.3,.16,2.6,.16,0x6b5136,t+1.6,O);b.box(0,1.9,4.3,len,.12,.1,0x6b5136,t+1.8,O);b.roof(0,3.6,.4,len+1.6,2.3,10.4,0xa3a9ab,t+3.6,O);b.frame(0,0,0)};
 w(-14,-6,48,21);w(-34,-34,28,23.5);
 // ---- fasa 2: blok konkrit ----
 blok(b,X-12,Z-8,0,72,3,56);blok(b,X-12,Z-62,0,72,2,63);blok(b,X+48,Z-36,-Math.PI/2,40,2,69,0x1f8a70);
 // dewan
 {const t=74;b.frame(X+92,SY,Z+2,0);b.box(0,-.3,0,26,.8,40,GR,t);b.box(0,.5,0,22,7.5,36,CR,t+2);for(let i=0;i<7;i++)for(const s of[-1,1]){b.box(s*11.2,.5,-15+i*5,.8,7.8,.8,BL,t+1.5+i*.1);b.box(s*11.05,4.4,-12.5+i*5-0,.14,2,3.2,GL,t+3)}b.box(0,.5,18.1,8,3.6,.2,0x5a3a22,t+3);b.box(0,4.6,20,14,.4,5,WH,t+3.5);for(const s of[-1,1])b.box(s*6,.4,22,.5,4.3,.5,WH,t+3.3);
  // bumbung lengkung
  const g=new T.CylinderGeometry(15,15,41,24,1,false,-.92,1.84).rotateX(-Math.PI/2);g.rotateZ(0);const P=g.attributes.position;g.translate(0,8-15*Math.cos(.92)+.1,0);b._(g,0x2f6fa8,t+4.6);b.frame(0,0,0)}
 // kantin, surau, pondok pengawal
 b.frame(X-78,SY,Z-34,0);b.box(0,0,0,16,.4,26,GR,72);for(let i=0;i<5;i++)for(const s of[-1,1])b.box(s*7.4,.4,-12+i*6,.35,3.2,.35,WH,73+i*.1);b.box(-3,.4,-6,9,3,13,CR,74);b.roof(0,3.6,0,18,3.2,29,RF,75.5,1e6,3);for(let i=0;i<4;i++)b.box(3.5,.4,-1+i*3.6,5,.8,1,0xf2b632,76);
 b.frame(X+92,SY,Z-52,0);b.box(0,0,0,14,4,14,WH,78);for(const s of[-1,1])for(let i=0;i<3;i++)b.box(s*7.05,1,-4+i*4,.12,2.2,1.6,0x1f8a70,79);b.roof(0,4,0,16.5,3,16.5,0x1f8a70,79.5,1e6,8.1);b.dome(0,6.3,0,2.4,0xe7b23c,80.5,1e6,1.1);
 b.frame(X+66,SY,Z+128,0);b.box(0,0,0,3.4,2.8,3.4,CR,82);b.roof(0,2.8,0,4.6,1.4,4.6,RF,82.6,1e6,2.2);
 // laluan berbumbung
 b.frame(X,SY,Z,0);for(let i=0;i<9;i++)for(const s of[-1.3,1.3])b.box(66+0*i+s,0,-30+i*5,.16,2.8,.16,WH,83+i*.1);b.box(66,2.8,-10,3.6,.2,43,BL,84);for(let i=0;i<7;i++)for(const s of[-1.3,1.3])b.box(-56+s,0,-52+i*6,.16,2.8,.16,WH,83+i*.1);b.box(-56,2.8,-34,3.6,.2,40,BL,84);
 // tapak perhimpunan + pentas + tiang bendera
 b.box(-10,.02,-34,62,.12,26,0xa58a70,81);b.box(-10,.1,-34,60,.08,.3,WH,82);b.box(-10,.1,-51,16,1,6,GR,82);b.box(-10,1.1,-51,15,.1,5,0x2468a8,82.4);
 for(let i=0;i<4;i++)b.cyl(-19+i*6,.1,14,.09,.05,11,0xdddddd,i===1?24:84,1e6,8);b.box(-10,0,14,24,.35,3,GR,83.5);
 // astaka padang, tiang gol
 b.box(-14,0,31,40,.5,5,GR,85);for(let i=0;i<9;i++)b.box(-33+i*4.75,.5,32.6,.2,3.3,.2,WH,85.4);b.box(-14,3.8,31,42,.2,6.4,BL,86);for(let i=0;i<3;i++)b.box(-14,.5+i*.45,29.6+i*1.1*0+i*.9,38,.45,1,0xf2b632,86);
 for(const s of[-1,1]){const gx=-14+s*36;b.box(gx,0,75-3.2,.14,2.4,.14,WH,86);b.box(gx,0,75+3.2,.14,2.4,.14,WH,86);b.box(gx,2.4,75,.14,.14,6.6,WH,86)}
 // pagar + pintu gerbang
 for(let i=0;i<47;i++){const x=-138+i*6;if(x>40&&x<62)continue;b.box(x,0,134,.18,1.7,.18,BL,84+i*.02);b.box(x+3,1.4,134,6,.08,.08,WH,84.4+i*.02);b.box(x+3,.8,134,6,.08,.08,WH,84.4+i*.02);b.box(x+3,0,134,6,.5,.16,CR,84.4+i*.02)}
 for(const s of[-1,1]){for(let i=0;i<38;i++){const z=-94+i*6;b.box(s*138,0,z,.18,1.7,.18,BL,85);b.box(s*138,1.4,z+3,.08,.08,6,WH,85)}}
 for(const s of[-1,1]){b.box(50+s*8.6,0,134,1.8,7,1.8,BL,85);b.box(50+s*8.6,7,134,2.3,.4,2.3,0xf2b632,85.4)}b.box(50,6,134,19,2.6,1,WH,86);b.roof(50,8.6,134,21,1.6,3,RF,86.4,1e6,1);
 // sukan 2023: khemah empat rumah
 [0xd3322b,0x2468c8,0xf2c22e,0x2f9e4c].forEach((c,i)=>{const x=-56+i*28;for(const a of[-4,4])for(const d of[-2.6,2.6])b.box(x+a,0,124+d,.12,2.6,.12,WH,200,300);b.roof(x,2.6,124,9.4,1.9,6.6,c,200.5,300,4.6)});
 b.frame(0,0,0);
 // ---- kampung FELDA ----
 const RH=rngOf(77);for(const s of[-1,1])for(let c=0;c<6;c++)for(let r=0;r<8;r++){const x=X+s*(166+c*45+(c%2?-5:0)),z=Z-86+r*42;if(RH()<.07)continue;rumah(b,x+(RH()-.5)*3,z+(RH()-.5)*4,s>0?-Math.PI/2*(c%2?1:-1)*-1:Math.PI/2*(c%2?1:-1)*-1,RH(),6+c*1.1+RH()*4)}
 for(let c=0;c<9;c++){const x=X-130+c*32;if(Math.abs(x-50)<18)continue;rumah(b,x,Z+178,Math.PI,RH(),7+RH()*4)}
 // balak & tunggul semasa pembukaan tanah
 for(let i=0;i<150;i++){const a=R()*6.28,d=50+R()*360,x=X+Math.cos(a)*d,z=Z+20+Math.sin(a)*d*.55,ti=.4+R()*2,to=13+R()*7;b.frame(x,H(x,z),z,R()*6);if(i%3)b.cyl(0,0,0,.75,.6,1+R(),0x5b4028,ti,to,8);else{const g=new T.CylinderGeometry(.42,.6,9+R()*7,8).rotateZ(Math.PI/2).translate(0,.5,0);b._(g,0x6b4b30,ti,to)}}b.frame(0,0,0);
 // gelanggang, taman, tempat letak kereta
 b.frame(X,SY,Z,0);b.box(-104,.02,2,17,.1,30,0x2b7a62,88);b.box(-104,.1,2,15,.06,.2,WH,88.5);for(const q of[-1,1]){b.box(-104,.1,2+q*14,15,.06,.2,WH,88.5);b.box(-104+q*7.5,.1,2,.2,.06,28,WH,88.5);b.box(-104,0,2+q*14.6,.2,3.4,.2,0x555555,89);b.box(-104,2.9,2+q*14.2,1.8,1.2,.1,WH,89)}
 b.box(92,.02,42,30,.08,20,0x5b5d62,87);for(let i=0;i<7;i++){b.box(80+i*4,.1,42,.14,.05,18,WH,87.5);if(i<6){const c=[0xc9322d,0xf2f2f2,0x2b5fa8,0x9aa3a8,0x222629,0xe0b23a][i];b.box(82+i*4,.4,37,1.8,.75,4.2,c,90);b.box(82+i*4,1.1,37.2,1.6,.7,2.3,0x20303c,90)}}
 for(let i=0;i<22;i++){const x=-46+i*3.3;b.box(x,0,4.6,2.7,.45,1.2,0x9a5a3a,88+i*.05);b.dome(x-.6,.4,4.6,.55,[0xe0457b,0xf2c22e,0xe8662e,0x4c9a3c][i%4],89+i*.05);b.dome(x+.6,.4,4.6,.6,[0x4c9a3c,0xe0457b,0xf2c22e][i%3],89+i*.05)}b.frame(0,0,0);
 // bas & tiang papan tanda kayu
 b.frame(X,SY,Z,0);b.box(1,0,25,.2,2.2,.2,0x5a452f,25,OLD_OUT);b.box(11,0,25,.2,2.2,.2,0x5a452f,25,OLD_OUT);b.frame(0,0,0);
 const mesh=b.mesh({side:T.DoubleSide});scene.add(mesh);
 // jalan
 const L=(a,c,n=40)=>[...Array(n+1)].map((_,i)=>[mix(a[0],c[0],i/n),mix(a[1],c[1],i/n)]);const rd=[];
 rd.push(road(scene,L([X-460,Z+153],[X+460,Z+153],90),9,0x4b4d51,.12));for(const s of[-1,1])for(let c=0;c<3;c++)rd.push(road(scene,L([X+s*(188+c*90),Z+150],[X+s*(188+c*90),Z-112],30),6,0x55565a,.09));
 rd.push(road(scene,[[X+50,Z+150],[X+50,Z+120],[X+58,Z+70],[X+66,Z+34],[X+66,Z+14]],7,0x55565a,.09));const line=road(scene,L([X-460,Z+153],[X+460,Z+153],90),.3,0xf0ead8,.2);
 // padang & trek
 const oval=(r,n=180)=>[...Array(n+1)].map((_,i)=>{const q=stadium(r,i/n);return[X-14+q[0],Z+77+q[1]]});
 const tr=[];tr.push(road(scene,oval(29.5),9,0xa04a30,.07));for(let i=0;i<5;i++)tr.push(road(scene,oval(25.6+i*1.95),.13,0xf6f2e8,.16));
 // tulisan
 const sign=(txt,w,h,bg,fg,x,y,z,W,Hh)=>{const m=new T.Mesh(new T.PlaneGeometry(W,Hh),new T.MeshStandardMaterial({map:canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';txt.forEach((s,i)=>{let f=h/txt.length*.72;g.font=`700 ${f}px Poppins`;const q=g.measureText(s).width;if(q>w*.94)g.font=`700 ${f*w*.94/q}px Poppins`;g.fillText(s,w/2,h*(i+.53)/txt.length)})}),roughness:.6}));m.position.set(X+x,SY+y,Z+z);scene.add(m);return m};
 const s1=sign(['SK (LKTP) SUNGAI PANCHING SELATAN'],1400,170,'#faf8f1','#1d4f86',50,7.3,134.56,18.4,2.2);const s2=sign(['SK (LKTP) SUNGAI PANCHING SELATAN'],1600,110,'#2468a8','#ffffff',-12,4.42,-1.36,34,1.05);
 const s0=sign(['SEKOLAH KEBANGSAAN LKTP','PANCHING SELATAN'],1024,256,'#28465a','#f5ecd0',6,2.4,25.15,11,2.75);
 // bendera
 const flag=(draw,x,wd,ti)=>{const g=new T.PlaneGeometry(wd,wd/2,14,5).translate(wd/2,0,0);const m=new T.Mesh(g,patch(new T.MeshStandardMaterial({map:canvasTex(560,280,draw),side:T.DoubleSide}),{v:'transformed.z+=sin(position.x*2.4-uTime*5.)*.16*position.x*.5;transformed.y-=position.x*.05;'}));m.position.set(X+x,SY+10.1,Z+14);m.castShadow=true;m.userData=ti;scene.add(m);return m};
 const my=(g,w,h)=>{for(let i=0;i<14;i++){g.fillStyle=i%2?'#fff':'#cc0001';g.fillRect(0,i*h/14,w,h/14+1)}g.fillStyle='#010066';g.fillRect(0,0,w/2,h*8/14);g.fillStyle='#fc0';g.beginPath();g.arc(w*.2,h*.286,h*.2,0,7);g.fill();g.fillStyle='#010066';g.beginPath();g.arc(w*.225,h*.286,h*.175,0,7);g.fill();g.fillStyle='#fc0';g.beginPath();for(let i=0;i<28;i++){const a=i/28*6.283,r=(i%2?.075:.145)*h;g.lineTo(w*.315+Math.sin(a)*r,h*.286-Math.cos(a)*r)}g.fill()};
 const F=[flag(my,-13,3.4,24),flag((g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h/2);g.fillStyle='#111';g.fillRect(0,h/2,w,h/2)},-19,3,85),flag((g,w,h)=>{g.fillStyle='#2468a8';g.fillRect(0,0,w,h);g.fillStyle='#f2b632';g.fillRect(0,h*.42,w,h*.16)},-7,3,85)];
 const jb=new Bina();jb.box(0,.9,0,2.3,1.5,4.2,0xf0b41e);jb.box(0,2.4,-.6,1.9,1.5,1.9,0x2a3238);jb.box(0,3.9,-.6,2.2,.15,2.2,0xf0b41e);for(const q of[-1,1])jb.box(q*1.4,.1,0,.6,1.2,4.8,0x26282a);jb.box(0,.2,3.3,3.8,1.5,.25,0xd8d8d0);jb.cyl(.7,2.4,1.2,.1,.1,1.5,0x333333);const JB=[0,1,2].map(()=>{const m=jb.mesh();scene.add(m);return m});
 const orang=watak(scene);
 return(t,clock)=>{JB.forEach((m,i)=>{const q=t*.32+i*2.1,x=X+[150,60,240][i]+Math.sin(q)*26,z=Z+[70,100,40][i]+Math.cos(q)*13;m.visible=t>61&&t<70.8;m.position.set(x,H(x,z),z);m.rotation.y=Math.atan2(Math.cos(q)*26,-Math.sin(q)*13)});tr.forEach(m=>m.visible=clock>80);rd.forEach((m,i)=>{m.visible=clock>(i===7?80:9);m.material.color.set(clock>58?0x505257:0x8a5a36)});line.visible=clock>62;s1.visible=clock>88;s2.visible=clock>72;s0.visible=clock>26&&clock<OLD_OUT;F.forEach(f=>f.visible=clock>f.userData+2);orang(t,clock)}}
// ---------- watak ----------
function watak(scene){const N=420,mk=(g,c)=>{const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:0xffffff,roughness:.8}),N);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.setColorAt(0,new T.Color(1,1,1));scene.add(m);return m};
 const G={tor:new T.CapsuleGeometry(.17,.3,3,8).scale(1,1,.72).translate(0,.92,0),head:new T.SphereGeometry(.15,10,8).translate(0,1.33,0),hair:new T.SphereGeometry(.162,10,6,0,7,0,1.7).translate(0,1.35,-.018),tud:new T.CylinderGeometry(.1,.27,.38,10).translate(0,1.1,0),skirt:new T.CylinderGeometry(.16,.25,.68,9).translate(0,.42,0),leg:new T.CylinderGeometry(.075,.06,.7,6).translate(0,-.35,0),arm:new T.CylinderGeometry(.05,.042,.52,6).translate(0,-.24,0),hat:new T.ConeGeometry(.34,.2,12).translate(0,1.52,0)};
 const M={tor:mk(G.tor),head:mk(G.head),hair:mk(G.hair),tud:mk(G.tud),skirt:mk(G.skirt),leg:mk(G.leg),leg2:mk(G.leg),arm:mk(G.arm),arm2:mk(G.arm),hat:mk(G.hat)};
 const R=rngOf(4),SK=[0xc98d62,0xb97a50,0xd9a077,0xa86c45],pick=a=>a[Math.floor(R()*a.length)],P=[];const X=SX,Z=SZ;
 // f(t,clock)=>[x,z,arah,laju] atau null
 const add=(o,f)=>P.push({skin:pick(SK),girl:R()<.5,s:1,ph:R()*6,...o,f});
 const murid=(o={})=>({shirt:0xffffff,pants:0x1d3a6e,...o});
 const path=(pts,v,off,loop)=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const T0=L[L.length-1];return t=>{let d=t*v-off;if(loop)d=(d%T0+T0)%T0;if(d<0)return[pts[0][0],pts[0][1],0,0,-1];if(d>=T0)return null;let i=0;while(d>L[i+1])i++;const k=(d-L[i])/(L[i+1]-L[i]),a=pts[i],b=pts[i+1];return[mix(a[0],b[0],k),mix(a[1],b[1],k),Math.atan2(b[0]-a[0],b[1]-a[1]),v]}};
 // peneroka 1969
 for(let i=0;i<26;i++){const x=X+100+R()*170,z=Z+20+R()*110,a=R()*6;add({shirt:pick([0x8a5a3a,0x5c6f4a,0xb09060,0x6a7f94,0x9c4a34]),pants:0x3b3a36,girl:i%4===0,s:1.22,hat:1},(t)=>t>61.5&&t<71?[x+Math.sin(t*.12+i)*9,z+Math.cos(t*.12+i)*9,t*.12+i+1.57+a*0,1]:null)}
 // murid sekolah kayu
 for(let i=0;i<40;i++){const c=i%10,r=Math.floor(i/10);add(murid(),(t,k)=>t>73.9&&t<91.3&&k<OLD_OUT?[X-24+c*1.7,Z+9+r*1.6,Math.PI,0]:null)}
 for(let i=0;i<14;i++){const a=R()*6.28,x=X-45+R()*12,z=Z+26+R()*22;add(murid(),(t)=>t>73.9&&t<91?[x+Math.cos(t*.7+a)*5,z+Math.sin(t*.7+a)*5,-(t*.7+a),2.6]:null)}
 add({shirt:0x6b7f5a,pants:0x3b3a36,s:1.25,girl:false},t=>t>74&&t<91.5?[X-14,Z+4.6,0,0]:null);
 // 48 murid menengah + 3 guru tiba, Januari 1975
 const baris=path([[X+52,Z+70],[X+44,Z+30],[X+30,Z+19],[X-3,Z+18]],1,0);
 for(let i=0;i<48;i++){const r=Math.floor(i/2),row=i%2;add({shirt:0xffffff,pants:0x2f6b48,s:1.14},t=>{if(t<78||t>91.5)return null;const d=(t-78)*2.3+64-r*1.25,e=90.4-r*1.25,q=baris(Math.min(d,e));if(!q||q[4]===-1)return null;return[q[0]+Math.cos(q[2])*(row-.5)*1.3,q[1]-Math.sin(q[2])*(row-.5)*1.3,q[2],d<e?2:0]})}
 [[0x3d6fa0,false],[0xb0506a,true],[0x8a7a4a,false]].forEach((g,i)=>add({shirt:g[0],pants:0x34343a,girl:g[1],s:1.26},t=>t>78&&t<91.5?[X-4+i*2,Z+8,0.5,0]:null));
 // sukan 2023
 const HC=[0xd3322b,0x2468c8,0xf2c22e,0x2f9e4c];const inS=t=>t>96.9&&t<105.4;
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){const r=27+i*1.95,lap=[...Array(181)].map((_,q)=>{const e=stadium(r,.1+q/180);return[X-14+e[0],Z+77+e[1]]});const f=path(lap,5.4+R()*.7+j*.1,j*95+i*3.4,true);add({shirt:HC[i],pants:0x20242c,girl:j===1},t=>inS(t)?f(t-90):null)}
 for(let i=0;i<4;i++)for(let j=0;j<30;j++){const x=X-56+i*28-8+(j%10)*1.8,z=Z+118.2+Math.floor(j/10)*1.7;add({shirt:HC[i],pants:0x20242c,cheer:1},t=>inS(t)?[x,z,Math.PI,0]:null)}
 for(let i=0;i<34;i++){const x=X-32+i*1.1,z=Z+30+(i%3)*.9;add({shirt:pick([0x5b7fb0,0xe8e2d4,0xc06a8a,0x4d8a7a,0xd9a441]),pants:0x2c2f38,s:1.22,y:.5+(i%3)*.45},t=>inS(t)?[x,z,0,0]:null)}
 for(let i=0;i<16;i++){const a=i/16*6.28;add({shirt:HC[i%4],pants:0x20242c,cheer:1},t=>inS(t)?[X-14+Math.cos(a)*10,Z+77+Math.sin(a)*8,-a-1.57,0]:null)}
 // hari ini: perhimpunan + murid di padang
 const now=t=>(t>28&&t<41.6)||t>105.4;for(let i=0;i<120;i++){const c=i%20,r=Math.floor(i/20);add(murid({pants:0x1d3a6e}),t=>now(t)?[X-34+c*2.5+(c>9?1.5:0),Z-26-r*2.1,Math.PI,0]:null)}
 for(let i=0;i<20;i++){const x=X-46+R()*66,z=Z+60+R()*36,a=R()*6.28;add(murid({shirt:HC[i%4],pants:0x20242c}),t=>now(t)?[x+Math.cos(t*.45+a)*7,z+Math.sin(t*.45+a)*7,-(t*.45+a),2.6]:null)}
 for(let i=0;i<12;i++){const f=path([[X+50,Z+150],[X+50,Z+120],[X+60,Z+70],[X+66,Z+30],[X+66,Z-30]],1.5,i*6+R()*2);add(murid(),t=>t>105.4?f(t-105+34):null)}
 for(let i=0;i<8;i++)add({shirt:pick([0x5b7fb0,0xc06a8a,0x4d8a7a,0x8a6ab0]),pants:0x2c2f38,s:1.24},t=>now(t)?[X-17+i*2,Z-47.4,0,0]:null);
 const m=new T.Matrix4(),B=new T.Matrix4(),L=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),v=new T.Vector3(),s3=new T.Vector3(),c=new T.Color(),E=new T.Euler();
 return(t,clock)=>{const n={};for(const k in M)n[k]=0;const put=(k,mat,col)=>{const i=n[k]++;M[k].setMatrixAt(i,mat);M[k].setColorAt(i,c.set(col))};const limb=(x,y,rx,rz=0)=>{L.makeRotationFromEuler(E.set(rx,0,rz)).setPosition(x,y,0);return m.multiplyMatrices(B,L)};
  for(const p of P){const o=p.f(t,clock);if(!o)continue;const run=o[3],w=run>0?Math.sin(t*(run>3?13:7.5)+p.ph)*(run>3?.95:.5):0,jump=p.cheer?Math.max(0,Math.sin(t*6+p.ph))*.16:run>3?Math.abs(Math.sin(t*13+p.ph))*.09:0;
   v.set(o[0],H(o[0],o[1])+.1+(p.y||0)+jump,o[1]);s3.setScalar(p.s);B.compose(v,q.setFromAxisAngle(Y,o[2]),s3);const tud=p.girl&&!p.hat;
   put('tor',B,p.shirt);put('head',B,p.skin);if(p.hat)put('hat',B,0xd8bd7c);else if(tud){put('tud',B,p.shirt===0xffffff?0xffffff:p.shirt);put('hair',B,p.shirt===0xffffff?0xffffff:p.shirt)}else put('hair',B,0x17120f);
   if(p.girl&&run<3)put('skirt',B,p.pants);put('leg',limb(-.085,.7,w),p.girl&&run<3?0x222222:p.pants);put('leg2',limb(.085,.7,-w),p.girl&&run<3?0x222222:p.pants);
   const up=p.cheer?2.6+.3*Math.sin(t*8+p.ph):0;put('arm',limb(-.215,1.12,-w-(up||0),-.1),p.shirt);put('arm2',limb(.215,1.12,w-(p.ph>3?up:0),.1),p.shirt)}
  for(const k in M){M[k].count=n[k];M[k].visible=n[k]>0;M[k].instanceMatrix.needsUpdate=true;if(M[k].instanceColor)M[k].instanceColor.needsUpdate=true}}}
