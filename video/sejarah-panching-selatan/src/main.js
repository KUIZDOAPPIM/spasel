// Garis masa, kamera dron, cahaya dan teks. window.lukis(t) melukis satu bingkai pada saat t.
import * as T from 'three';
import {clamp,mix,ss,win,rngOf,noise,track,lin,U} from './alat.js';
import {H,SX,SZ,SY,SKY,terrain,langit,air,airTerjun,kabus,Rimba,hillMask,streamX,riverZ,roadX,wfY} from './alam.js';
import {menara,bandar} from './bandar.js';
import {sekolah,inVillage,inSchool} from './sekolah.js';
export const DUR=120;const W=1920,HH=1080;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;
const s=new T.Scene();s.fog=new T.FogExp2(0xffffff,.0006);const sun=new T.DirectionalLight(0xffffff,3),hemi=new T.HemisphereLight(0xffffff,0x445533,1);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.35;s.add(sun,sun.target,hemi);
const cam=new T.PerspectiveCamera(48,W/HH,1.2,9000);
await Promise.all([500,600,700,800].map(w=>document.fonts.load(`${w} 40px Poppins`)));
terrain(s);const dome=langit(s);air(s);const wmat=airTerjun(s);menara(s);const kota=bandar(s),sek=sekolah(s),rim=new Rimba(s);
const Z=SZ,Y=SY;
const cut=[
 track([[0,185,9,262,0,82,0,50],[5,128,58,128,0,99,0,48],[9.2,-34,116,92,2,103,-30,48],[12.6,-92,150,-60,-30,52,-420,52],[16,-30,128,-520,40,52,-1000,54],[19.6,10,74,-1130,0,62,-1650,54],[23,-12,46,-1470,0,64,-1720,52],[26.6,8,54,-1592,0,80,-1745,52],[29.2,6,128,-1655,0,122,-1800,54],[31.4,10,222,-1890,5,120,-2400,54],[33.2,30,236,-2170,4,70,-2700,53],[35,62,168,-2440,0,30,Z+20,50],[38,96,74,Z+205,-4,Y+4,Z+10,46],[41.2,70,62,Z+165,-8,Y+4,Z-6,46],[44.5,-70,84,Z+150,-8,Y+3,Z+4,47],[48,-150,80,Z+170,0,Y+8,Z-60,48],[54,-60,72,Z+118,40,Y+16,Z-90,48],[59.6,30,82,Z+150,90,Y+10,Z-20,48],[64.5,40,84,Z+190,190,Y,Z+40,48],[69.4,70,56,Z+142,190,Y+2,Z+40,46],[74,24,37,Z+52,-4,Y+3,Z+2,46],[78.5,-36,36,Z+52,-6,Y+3,Z+2,45],[83.5,2,34,Z+52,0,Y+2.5,Z+12,46],[88.6,34,37,Z+48,-14,Y+3,Z+6,46],[91.5,92,74,Z+124,0,Y+4,Z-14,47],[96,-62,72,Z+140,2,Y+5,Z-14,47],[98.8,-66,42,Z+137,-20,Y+2,Z+72,45],[102,2,37,Z+136,-14,Y+2,Z+66,45],[104.8,50,46,Z+96,-10,Y+4,Z+12,46],[108.6,30,90,Z+20,-12,Y+3,Z-36,44],[114,20,90,Z+150,-2,Y+6,Z-10,46],[120,0,178,Z+345,0,Y+30,Z-60,46]])][0];
// ---- tanam pokok ----
{const lal=[];for(let t=17;t<35;t+=.12)lal.push(cut(t));const dekat=(x,z,top)=>lal.some(c=>(c[0]-x)**2+(c[2]-z)**2<620&&top>c[1]-7);const R=rngOf(99),S=8.6;const kind=()=>{const q=R();return q<.42?0:q<.6?1:2};
 for(let x=-1100;x<1250;x+=S)for(let z=-2480;z<-1130;z+=S){const X=x+(R()-.5)*7,Z=z+(R()-.5)*7,m=Math.max(hillMask(X,Z),ss(420,700,Math.abs(X))*ss(-1050,-1300,Z));if(R()>m*1.15)continue;const d=Math.abs(X-streamX(Z));
  if(Z>-1700&&Z<-1130&&d<mix(28,66,ss(-1560,-1660,Z)))continue;if(Z<=-1684&&Z>-1800&&Math.abs(X)<37)continue;if(Z<=-1780&&d<mix(36,13,ss(-1780,-1860,Z)))continue;if(Math.abs(X-roadX(Z))<14&&Z>-1330)continue;const e=1-ss(-2380,-2480,Z)*.0;if(H(X,Z)<2)continue;const sc=(.75+R()*.55)*e*(d<95&&Z>-1840?.72:1);if(dekat(X,Z,H(X,Z)+26*sc))continue;rim.add(X,Z,kind(),sc)}
 for(let x=-1150;x<1300;x+=12)for(let z=-4250;z<-3470;z+=12){const X=x+(R()-.5)*9,Z=z+(R()-.5)*9;rim.add(X,Z,kind(),1.05+R()*.6)}
 for(const sg of[-1,1])for(let x=640;x<1150;x+=11)for(let z=-3480;z<-2470;z+=11)rim.add(sg*(x+(R()-.5)*9),z+(R()-.5)*9,kind(),1+R()*.5);
 // bandar, tebing sungai, kampung
 for(let i=0;i<9000;i++){const X=-640+R()*1340,Z=-20-R()*1080;const gx=((X+560)%130+130)%130,gz=((Z+70)%120+120)%120;if(Z>-800){if(!(gx<9.5&&gx>7||gx>120.5&&gx<123||(gz>7&&gz<9.5)||(gz>110.5&&gz<113)))continue;rim.add(X,Z,4,.7+R()*.5)}else if(R()<.16&&Math.abs(X-90)>30)rim.add(X,Z,R()<.6?4:2,.8+R()*.6)}
 for(let i=0;i<420;i++){const a=R()*6.283,d=40+Math.pow(R(),.7)*95,X=Math.cos(a)*d,Z=Math.sin(a)*d*.75-8;if(Z>42||Z<-60||Math.abs(X)>128)continue;rim.add(X,Z,4,.55+R()*.45)}
 for(let i=0;i<900;i++){const X=-800+R()*1700,z=riverZ(X)+90+Math.pow(R(),1.5)*330;rim.add(X,z,R()<.6?4:2,.7+R()*.7)}
 for(let i=0;i<260;i++){const X=-650+i*5.2;rim.add(X+(R()-.5)*2,riverZ(X)-84+(R()-.5)*3,i%3?4:3,i%3?.5:.95)}
 // ladang sawit luar bandar + sekitar FELDA (lapisan 2), hutan asal (lapisan 1)
 for(let x=-620;x<640;x+=9.2)for(let k=0,z=-1250;z<-840;z+=8,k++){const X=x+(k%2)*4.6,m=hillMask(X,z);if(m>.08||Math.abs(X-90)<150&&z>-900||R()<.03)continue;if(Math.abs(X-(z>-790?90:roadX(z)-(roadX(-790)-90)*(1-ss(-790,-1000,z))))<13||Math.abs(X-streamX(z))<34)continue;rim.add(X+(R()-.5)*.8,z,3,.85+R()*.3)}
 for(let x=-640;x<640;x+=9.4)for(let k=0,z=-3470;z<-2455;z+=8.2,k++){const X=SX+x+(k%2)*4.7;if(inVillage(X,z)||inSchool(X,z)||Math.abs(z-SZ-153)<11&&Math.abs(X)<470||R()<.02)continue;rim.add(X+(R()-.5)*.8,z,3,.85+R()*.3,2)}
 for(let x=-640;x<640;x+=8.4)for(let z=-3480;z<-2460;z+=8.4)rim.add(SX+x+(R()-.5)*7,z+(R()-.5)*7,kind(),.8+R()*.55,1);
 // pokok hiasan sekolah & laman rumah (lapisan 3)
 for(let i=0;i<30;i++){rim.add(SX-132+i*9.1,SZ+128+(R()-.5)*2,4,.42+R()*.2,3)}for(let i=0;i<17;i++)for(const q of[-1,1])rim.add(SX+q*132,SZ-88+i*12.6,4,.5+R()*.3,3);for(let i=0;i<12;i++)rim.add(SX-90+i*15,SZ-88+(R()-.5)*8,i%2?4:2,.7+R()*.4,3);
 for(const[x,z]of[[-74,8],[78,72],[92,88],[108,70],[118,40],[84,104],[106,112],[116,-20],[118,-60],[70,-78],[-66,-62],[-94,-58],[-112,-30]])rim.add(SX+x,SZ+z,x%4?4:2,.62+R()*.4,3);
 for(let i=0;i<9;i++)rim.add(SX-44+i*7.6,SZ+3.4,4,.2+R()*.08,3);
 for(let i=0;i<260;i++){const q=R()<.5?-1:1,X=SX+q*(150+R()*285),Z=SZ-112+R()*350;const a=Math.abs(X)-166,c=((a+2)%45+45)%45,rw=((Z-SZ+86)%42+42)%42;if(rw<13||rw>29||Math.abs(((Math.abs(X)-188)%90+90)%90)<7||Math.abs(((Math.abs(X)-188)%90+90)%90)>83||Math.abs(Z-SZ-153)<11)continue;rim.add(X,Z,4,.45+R()*.4,3)}}
const mist=[];{const R=rngOf(31);for(let i=0;i<26;i++)mist.push([(R()-.5)*62,21+R()*13,-1684+R()*24,22+R()*20,.16+R()*.14,R()]);for(let i=0;i<12;i++)mist.push([(R()-.5)*50,50+R()*50,-1726-R()*30,20+R()*16,.12,R()])}
kabus(s,mist);const jm=[];{const R=rngOf(33);for(let i=0;i<60;i++)jm.push([SX+(R()-.5)*760,SY+16+R()*22,SZ-330+R()*560,90+R()*120,.2+R()*.18,R()])}const jmist=kabus(s,jm);
// burung
const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute([0,0,.7,0,0,-.5,1.5,0,-.2,0,0,.7,-1.5,0,-.2,0,0,-.5],3));const bmt=new T.MeshBasicMaterial({color:0xf6f6f2,side:T.DoubleSide});bmt.onBeforeCompile=q=>{q.uniforms.uTime=U.time;q.vertexShader='uniform float uTime;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.y+=abs(position.x)*.55*sin(uTime*9.+instanceMatrix[3].x*.9+instanceMatrix[3].y);')};
const birds=new T.InstancedMesh(bg,bmt,22);birds.frustumCulled=false;s.add(birds);

// ---- kamera: [t, x,y,z, lihat x,y,z, fov] ----
const clock=lin([[41.6,104],[45,0],[59.6,0],[62.6,5],[68.6,20],[70.2,20.5],[73.8,30],[89,34],[96.3,101],[96.4,196],[97.6,204],[104.6,296],[105.3,306]]);
const Jf=t=>t<42.6?0:t<47.2?ss(42.6,46.6,t):1-ss(59.2,63.4,t);const palm=t=>t<41.8?1:t<44?1-ss(41.8,44,t):t<65.5?0:mix(.32*ss(65.5,69,t),1,ss(89.5,95.5,t)*1)*(t<65.5?0:1);
// cahaya mengikut suasana
const MOOD={pagi:{sun:0xffd9a6,si:3.7,dir:[.74,.36,.52],top:0x2f6db8,hor:0xf8dfc2,glow:0xffb765,hs:0xb9d4f2,hg:0x5a5a3c,hi:1.15,fog:.0007,ex:.92,cl:-.35},
 siang:{sun:0xfff0d6,si:3.6,dir:[.55,.72,.5],top:0x2a72c8,hor:0xc4dcee,glow:0xffe2b0,hs:0xc4dcf6,hg:0x5d6a40,hi:1.25,fog:.00048,ex:.92,cl:-.1},
 rimba:{sun:0xffcf9a,si:3,dir:[.8,.3,.35],top:0x4f86ac,hor:0xdcd8c4,glow:0xffc98a,hs:0xb6cfdc,hg:0x3d4a34,hi:1.15,fog:.0032,ex:.92,cl:.7},
 lama:{sun:0xffdca4,si:3.9,dir:[.62,.55,.56],top:0x5b8fb2,hor:0xe9dcbc,glow:0xffd796,hs:0xd2d8d2,hg:0x6b5c40,hi:1.15,fog:.0008,ex:.93,cl:.5},
 senja:{sun:0xffcb94,si:4.4,dir:[-.7,.42,.58],top:0x35619f,hor:0xf7c795,glow:0xff9a4a,hs:0xb8bfe0,hg:0x5b5238,hi:1.6,fog:.0005,ex:1.05,cl:.1}};
const MT=[[0,'pagi'],[13,'pagi'],[19,'siang'],[41.5,'siang'],[46.5,'rimba'],[59.5,'rimba'],[64,'lama'],[90,'lama'],[96,'siang'],[104.5,'siang'],[109,'senja'],[120,'senja']];
const ca=new T.Color(),cb=new T.Color(),V=new T.Vector3(),V2=new T.Vector3();const mc=(o,a,b,k)=>o.copy(ca.set(a)).lerp(cb.set(b),k);
function mood(t){let i=0;while(i<MT.length-2&&t>=MT[i+1][0])i++;const k=ss(MT[i][0],MT[i+1][0],t),a=MOOD[MT[i][1]],b=MOOD[MT[i+1][1]],m=n=>mix(a[n],b[n],k);mc(sun.color,a.sun,b.sun,k);sun.intensity=m('si');mc(hemi.color,a.hs,b.hs,k);mc(hemi.groundColor,a.hg,b.hg,k);hemi.intensity=m('hi');mc(SKY.top.value,a.top,b.top,k);mc(SKY.hor.value,a.hor,b.hor,k);mc(SKY.glow.value,a.glow,b.glow,k);s.fog.color.copy(SKY.hor.value);s.fog.density=m('fog');r.toneMappingExposure=m('ex');SKY.cl.value=m('cl');
 V.set(...a.dir).lerp(V2.set(...b.dir),k);if(t>41.5&&t<47){const w=ss(41.5,47,t);V.applyAxisAngle(V2.set(0,1,0),-w*12.566)}SKY.sun.value.copy(V.normalize());wmat.uniforms.li.value.copy(sun.color).lerp(cb.set(0xffffff),.6)}
const fr=new T.Frustum(),PM=new T.Matrix4();
const layer=(t)=>{const J=Jf(t),P=palm(t),D=t<41.6?1:t<43?1-ss(41.6,43,t):ss(91,95.5,t);return q=>{if(q.l===1){if(J<=0)return 0;const d=Math.hypot(q.x-SX,q.z-SZ)/900;return ss(d*.7+q.p*.22,d*.7+q.p*.22+.12,J*1.05)}if(q.l===2)return P*(J>.5?0:1);return D}};
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=240;sm.height=135;const sg=sm.getContext('2d',{willReadFrequently:true});
const vg=g.createRadialGradient(W/2,HH/2,HH*.55,W/2,HH/2,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,10,20,.26)');
// ---- teks ----
const F=(w,z)=>g.font=`${w} ${z}px Poppins`;
const tx=(q,x,y,c='#fff',al='left',sp=0)=>{g.textAlign=al;g.letterSpacing=sp+'px';g.fillStyle=c;g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=18;g.fillText(q,x,y);g.shadowBlur=0;g.letterSpacing='0px'};
const ease=(t,a,b)=>({a:win(t,a,b,.7),x:(1-ss(a,a+.9,t))*-46});
function lokasi(t,a,b,k,h,sub){const e=ease(t,a,b);if(e.a<=0)return;g.globalAlpha=e.a;const x=96+e.x,y=872;const q=g.createLinearGradient(0,700,0,1080);q.addColorStop(0,'rgba(3,12,22,0)');q.addColorStop(1,'rgba(3,12,22,.55)');g.fillStyle=q;g.fillRect(0,700,W,380);g.fillStyle='#ffc53d';g.fillRect(x,y-72,7,156*ss(a,a+.8,t));F(600,27);tx(k,x+34,y-44,'#ffd673','left',3);F(800,68);tx(h,x+32,y+26,'#fff');F(500,31);tx(sub,x+34,y+78,'#eef4f8');g.globalAlpha=1}
const TL=[[1956,'1956'],[1969,'±1969'],[1975,'1975'],[2023,'2023'],[2026,'Kini']];
function garis(t){const a=win(t,48.2,113,.8);if(a<=0)return;g.globalAlpha=a;{const q=g.createLinearGradient(0,880,0,1080);q.addColorStop(0,'rgba(3,12,22,0)');q.addColorStop(1,'rgba(3,12,22,.6)');g.fillStyle=q;g.fillRect(0,880,W,200)}const X=i=>1200+i*150,y=1010;const p=lin([[48,0],[59,0],[60.4,1],[70.6,1],[78,2],[89.4,2],[96.6,3],[104.6,3],[106,4]])(t);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=4;g.beginPath();g.moveTo(X(0),y);g.lineTo(X(4),y);g.stroke();g.strokeStyle='#ffc53d';g.lineWidth=6;g.beginPath();g.moveTo(X(0),y);g.lineTo(X(p),y);g.stroke();
 TL.forEach(([,n],i)=>{const on=p>=i-.02;g.fillStyle=on?'#ffc53d':'#e9eef2';g.beginPath();g.arc(X(i),y,Math.abs(p-i)<.05?13:8,0,7);g.fill();F(Math.abs(p-i)<.05?700:500,25);tx(n,X(i),y-28,on?'#ffe19a':'#fff','center')});g.globalAlpha=1}
function babak(t,a,b,big,h,lines){const e=ease(t,a,b);if(e.a<=0)return;g.globalAlpha=e.a;const x=96+e.x;const q=g.createLinearGradient(0,0,1000,0);q.addColorStop(0,'rgba(3,12,22,.62)');q.addColorStop(1,'rgba(3,12,22,0)');g.fillStyle=q;g.fillRect(0,0,1000,HH);F(800,big.length>6?92:148);tx(big,x-4,250,'#ffc53d');F(700,47);let y=322;for(const l of h){tx(l,x,y);y+=58}y+=4;F(500,31);for(const l of lines){tx(l,x,y,'#e8eff4');y+=45}g.globalAlpha=1}
function teks(t){
 {const a=win(t,.7,5.6,.9);if(a>0){g.globalAlpha=a;const y=820;const q=g.createLinearGradient(0,560,0,1080);q.addColorStop(0,'rgba(3,12,22,0)');q.addColorStop(1,'rgba(3,12,22,.75)');g.fillStyle=q;g.fillRect(0,560,W,520);F(600,38);tx('SEJARAH PEMBANGUNAN',W/2,y,'#ffd673','center',12);F(800,76);tx('SK (LKTP) SUNGAI PANCHING SELATAN',W/2,y+92,'#fff','center');F(500,32);tx('Kuantan, Pahang Darul Makmur',W/2,y+150,'#eef4f8','center',2);g.globalAlpha=1}}
 lokasi(t,6.4,12.6,'BANDAR KUANTAN','Menara Kuantan 188','Menara 188 meter di tepi Sungai Kuantan');
 lokasi(t,20.6,28.6,'PANCHING, KUANTAN','Air Terjun Sungai Pandan','Air terjun bertingkat, kira-kira 25 km dari bandar Kuantan');
 lokasi(t,33.6,41,'FELDA SUNGAI PANCHING SELATAN','SK (LKTP) Sungai Panching Selatan','Sekolah rendah di tengah perkampungan FELDA');
 if(t>41.4&&t<48){const a=win(t,41.6,47.4,.5),y=Math.round(lin([[42,2026],[44.6,1969],[46.4,1956]])(t));g.globalAlpha=a;F(800,230);tx(String(y),W/2,610,'#fff','center');F(600,36);tx('MEMUTAR MASA',W/2,380,'#ffd673','center',14);g.globalAlpha=1}
 babak(t,48.6,59.8,'1956',['LKTP ditubuhkan'],['Lembaga Kemajuan Tanah Persekutuan (FELDA)','untuk membangunkan luar bandar']);
 babak(t,60.4,70.4,'±1969',['Gugusan FELDA Panching','dibuka'],['Panching Selatan · Timur · Utara']);
 babak(t,71.2,77.8,'Bermula',['SK Panching Selatan','berdiri'],['Sekolah untuk anak-anak peneroka']);
 babak(t,78.4,89.2,'1975',['Rumah pertama','SMK Seri Panching'],['48 murid Tingkatan 1 dan 3 guru menumpang','di SK Panching Selatan mulai Januari 1975']);
 babak(t,90,96.4,'Membangun',['Tahun demi tahun'],['Bangunan bertambah, kemudahan dinaik taraf']);
 babak(t,97.2,104.8,'2023',['Kejohanan Sukan','Tahunan Kali Ke-33'],['26 November 2023, padang sekolah']);
 babak(t,105.6,112.6,'Hari ini',['Terus mendidik generasi','demi generasi'],[]);garis(t);
 if(t>48.2&&t<113){g.globalAlpha=win(t,48.2,113,.8)*.85;F(500,22);tx('Visual 3D ialah ilustrasi',W-96,66,'#fff','right');g.globalAlpha=1}
 {const a=ss(113,114.2,t);if(a>0){g.globalAlpha=a;g.fillStyle='rgba(3,12,22,.14)';g.fillRect(0,0,W,HH);F(800,84);tx('SK (LKTP) SUNGAI PANCHING SELATAN',W/2,262,'#fff','center');g.fillStyle='#ffc53d';const w=560*ss(113.4,115,t);g.fillRect(W/2-w/2,298,w,6);F(600,42);tx('Mengembang Ilmu, Memantapkan Organisasi',W/2,372,'#ffd673','center');F(500,25);tx('Visual 3D ialah ilustrasi; reka bentuk bangunan dan susun atur bukan replika sebenar.',W/2,985,'#eef4f8','center');g.globalAlpha=1}}
 const fd=Math.max(1-ss(0,.9,t),ss(118.8,119.9,t));if(fd>0){g.fillStyle=`rgba(0,0,0,${fd})`;g.fillRect(0,0,W,HH)}}
window.lukis=(t,opt={})=>{U.time.value=t;const k=clock(t),J=Jf(t);U.clock.value=k;U.J.value=J;U.soil.value=t<60?0:ss(60.2,63.5,t)*(1-.68*ss(70,78,t))*(1-ss(90,96,t));
 let c=opt.cam||cut(t);const wob=.35;cam.position.set(c[0]+wob*(noise(t*.5,1)-.5),Math.max(c[1]+wob*(noise(t*.6,5)-.5),H(c[0],c[2])+3),c[2]);cam.fov=c[6]||48;cam.up.set(0,1,0);cam.lookAt(c[3],c[4],c[5]);
 if(!opt.cam){const a=cut(t-.5),b=cut(t+.5);const h1=Math.atan2(a[3]-a[0],a[5]-a[2]),h2=Math.atan2(b[3]-b[0],b[5]-b[2]);let d=h2-h1;d=Math.atan2(Math.sin(d),Math.cos(d));cam.rotateZ(clamp(d*.16,-.1,.1))}
 {const ox=opt.cam?0:W*.12*win(t,47.5,113,2.2)-W*.0;if(ox>1)cam.setViewOffset(W,HH,-ox,0,W,HH);else cam.clearViewOffset()}cam.updateProjectionMatrix();cam.updateMatrixWorld();mood(t);dome.position.copy(cam.position);
 // bayang mengikut fokus
 const dx=c[3]-c[0],dy=c[4]-c[1],dz=c[5]-c[2],D=Math.hypot(dx,dy,dz),alt=cam.position.y-H(c[0],c[2]);const f=clamp(D*.62,40,230)/D;V.set(c[0]+dx*f,c[1]+dy*f,c[2]+dz*f);const R=t>28&&t<36.5||t>12&&t<20?330:t<12?230:t>112?mix(200,330,ss(112,118,t)):mix(150,190,ss(60,150,alt));V.y=Math.min(V.y,Math.max(H(V.x,V.z)+(t<12?60:5),0));
 const sc=sun.shadow.camera;if(sc.right!==R){sc.left=sc.bottom=-R;sc.right=sc.top=R;sc.near=1;sc.far=1700;sc.updateProjectionMatrix()}
 sun.target.position.copy(V);sun.position.copy(V).addScaledVector(SKY.sun.value,800);sun.updateMatrixWorld();sun.target.updateMatrixWorld();
 kota(t);sek(t,k);jmist.visible=J>.05;jmist.material.uniforms.uA.value=J*1.0;jmist.material.uniforms.co.value.copy(SKY.hor.value);
 {const bt=t<30;const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();birds.visible=t<30||t>108||J>.8;for(let i=0;i<22;i++){const u=i-11,q0=rngOf(i+1);const jx=q0()*8,jz=q0()*8,jy=q0()*4;let x,y,z,h;if(bt){const b=cut(Math.min(t*.86+3.4,33));x=b[0]+20+u*2.6+jx;y=b[1]+4+jy+(t<8?14:0);z=b[2]-62-Math.abs(u)*3-jz;h=Math.PI}else{const a=t*.09;x=SX+Math.cos(a)*90+u*3+jx;y=SY+52+jy;z=SZ-10+Math.sin(a)*70+Math.abs(u)*2.4+jz;h=-a}m.compose(V2.set(x,y,z),q.setFromEuler(e.set(0,h,0)),new T.Vector3(1,1,1));birds.setMatrixAt(i,m)}birds.instanceMatrix.needsUpdate=true}
 fr.setFromProjectionMatrix(PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));rim.update(cam,fr,layer(t));
 r.render(s,cam);
 g.globalCompositeOperation='source-over';g.drawImage(r.domElement,0,0);
 // cahaya lembut (bloom), gred warna, vignet
 sg.filter='blur(5px) brightness(1.25) contrast(1.9)';sg.drawImage(o,0,0,240,135);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.17;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;
 const old=ss(47,50,t)*(1-ss(90,95,t));if(old>0){g.globalCompositeOperation='soft-light';g.fillStyle=`rgba(224,176,110,${.16*old})`;g.fillRect(0,0,W,HH)}
 g.globalCompositeOperation='source-over';g.fillStyle=vg;g.fillRect(0,0,W,HH);if(!opt.bersih)teks(t);
 return{tri:r.info.render.triangles,calls:r.info.render.calls}};
window.laluan=t=>{const c=cut(t);let m=-99;for(let a=-45;a<=45;a+=9)for(let b=-60;b<=30;b+=9)m=Math.max(m,H(c[0]+a,c[2]+b));return[c[1]|0,m|0]};window.siap=true;
