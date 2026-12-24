// Garis masa, kamera, tarian, karaoke. window.lukis(t) melukis satu bingkai pada saat t.
import {T,clamp,mix,ss,pop,back,rng} from './asas.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {murid} from './watak.js';import * as B from './benda.js';import * as S from './set.js';
await Promise.all([700,800].map(w=>document.fonts.load(`${w} 40px Baloo`)));
const L=await(await fetch('lagu.json')).json(),W=1920,HH=1080,BP=.697708,B0=.671402,PI=Math.PI;
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,HH);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.02;
const pm=new T.PMREMGenerator(r),env=pm.fromScene(new RoomEnvironment(),.04).texture,cam=new T.PerspectiveCamera(35,W/HH,.1,140);
const buat={dapur:S.dapur,kelas:S.kelas,padang:S.padang,bilik:S.bilik,meja:S.meja,pentas:S.pentas},ada={},set=k=>ada[k]||(ada[k]=buat[k](env));
const bo=murid(false),gi=murid(true);
// prop pegangan
const prop={kompang:B.kompang(),kerincing:B.kerincing(),mL:B.marakas(),mR:B.marakas(),tamborin:B.tamborin(),susu:B.susu(),roti:B.roti()};
const q1=new T.Quaternion(),e1=new T.Euler();
function pegang(k,i,o,s=1,rot=[0,0,0],off=[0,0,0]){const h=k.hold[i];h.add(o);o.visible=true;h.updateWorldMatrix(true,false);h.getWorldQuaternion(q1).invert();o.scale.setScalar(s);o.quaternion.copy(q1).multiply(new T.Quaternion().setFromEuler(e1.set(...rot)));o.position.set(...off).applyQuaternion(q1)}
const kelip=(t,s)=>{const c=2.7+s*.6,u=(t+s*1.3)%c;return u<.16?Math.abs(u-.08)/.08:1};
const mulut=t=>{const i=t*30,a=i|0;return mix(L.mulut[a]||0,L.mulut[a+1]||0,i-a)};
const bt=t=>(t-B0)/BP;
// tarian asas
function joget(t,s=0,o={}){const b=bt(t),h=Math.abs(Math.sin(PI*b)),d=Math.sin(PI*b+s*PI);return{y:.13*h,sq:.055*(1-h)*(1-h),lean:.07*d,hz:.05*d,hy:.12*Math.sin(PI*b/2+s),aL:[-.25-.25*d,.3+.12*h,-.9],aR:[-.25+.25*d,.3+.12*h,-.9],l:[.12*d,-.12*d],mouth:mulut(t),blink:kelip(t,s),...o}}
const tepuk=(t)=>{const b=bt(t),c=Math.pow(Math.abs(Math.cos(PI*b)),.7);const z=mix(.35,-.32,c);return{aL:[-1.05,z,-.75,-.25],aR:[-1.05,z,-.75,-.25]}};
const lambai=t=>[-2.7,.35,-.25,.35*Math.sin(t*9)];
const P=(x,z,ry=0)=>({x,z,ry});
const muncul=(t,a)=>Math.max(.001,pop(t,a));
// kesan 2D
const o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),sm=document.createElement('canvas');sm.width=240;sm.height=135;const sg=sm.getContext('2d',{willReadFrequently:true});
const WR=['#ff5d8f','#ffb703','#3fc1c9','#7b5cd6'];
function pil(x,y,w,h,f,st,lw=8){g.beginPath();g.roundRect(x,y,w,h,h/2);g.fillStyle=f;g.fill();if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function label(s,x,y,sz,k,c='#7b5cd6',fg='#fff'){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.font=`800 ${sz}px Baloo`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(s).width+sz*1.1,h=sz*1.45;g.shadowColor='rgba(40,20,80,.35)';g.shadowBlur=22;g.shadowOffsetY=8;pil(-w/2,-h/2,w,h,c,null);g.shadowColor='transparent';pil(-w/2,-h/2,w,h,c,'#fff',sz*.1);g.fillStyle=fg;g.fillText(s,0,sz*.08);g.restore()}
function tajuk(s,x,y,sz,k,c1,c2,rot=0){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=`800 ${sz}px Baloo`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(40,10,70,.4)';g.shadowBlur=24;g.shadowOffsetY=10;g.strokeStyle='#5a2ea6';g.lineWidth=sz*.3;g.strokeText(s,0,0);g.shadowColor='transparent';g.strokeStyle='#fff';g.lineWidth=sz*.14;g.strokeText(s,0,0);const q=g.createLinearGradient(0,-sz*.4,0,sz*.4);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillText(s,0,0);g.restore()}
const v3=new T.Vector3(),pr=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x+1)*W/2,(1-v3.y)*HH/2]};
function nota(t,a,b){const k=ss(a,a+.6,t)*(1-ss(b-.5,b,t));if(k<=0)return;const R=rng(77);g.save();g.textAlign='center';g.font='800 90px Baloo';for(let i=0;i<14;i++){const u=(R()+t*.11*(.7+R()*.6))%1,x=R()<.5?R()*.2:1-R()*.2,s=.6+R()*.7;g.save();g.translate(W*x+30*Math.sin(t*2+i),HH*(1.05-u*1.1));g.rotate(.25*Math.sin(t*2.4+i));g.scale(s,s);g.globalAlpha=k*Math.sin(u*PI)*.95;g.strokeStyle='#fff';g.lineWidth=12;g.lineJoin='round';g.fillStyle=WR[i%4];
 const dbl=i%2;g.beginPath();g.ellipse(-22,30,20,15,-.35,0,7);if(dbl){g.moveTo(58,22);g.ellipse(38,22,20,15,-.35,0,7)}g.rect(-9,-48,9,76);if(dbl){g.rect(50,-56,9,76);g.moveTo(-9,-48);g.lineTo(59,-60);g.lineTo(59,-40);g.lineTo(-9,-28);g.closePath()}else{g.moveTo(0,-48);g.quadraticCurveTo(10,-22,32,-16);g.quadraticCurveTo(16,-32,0,-30)}g.stroke();g.fill();g.restore()}g.restore()}
function konfeti(t,a){if(t<a)return;const R=rng(5),d=t-a;g.save();for(let i=0;i<130;i++){const x=R()*W,sp=170+R()*230,y=-60-R()*900+d*sp;const w=14+R()*16;g.save();g.translate(x+40*Math.sin(d*2+i),y);g.rotate(d*(1+R()*4)+i);g.scale(1,Math.cos(d*5+i));g.fillStyle=['#ff5d8f','#ffd43b','#51cf66','#4dabf7','#b197fc'][i%5];if(y<HH+40)g.fillRect(-w/2,-w/3,w,w*.62);g.restore()}g.restore()}
// lirik karaoke
function lirik(t){for(const l of L.baris){const a=l.w[0][1]-.38,z=l.e+.12;if(t<a||t>z)continue;const k=back((t-a)/.32)*(1-ss(z-.14,z,t));if(k<=0)continue;const s=l.w.map(w=>w[0]);g.save();g.font='800 104px Baloo';const sp=30,ws=s.map(w=>g.measureText(w).width),tw=ws.reduce((x,y)=>x+y,0)+sp*(s.length-1),bw=tw+130,cy=955;g.translate(W/2,cy);g.scale(k,k);g.shadowColor='rgba(40,20,80,.35)';g.shadowBlur=26;g.shadowOffsetY=10;pil(-bw/2,-76,bw,152,'#fffdf7',null);g.shadowColor='transparent';pil(-bw/2,-76,bw,152,'#fffdf7',['#ffb703','#3fc1c9','#7b5cd6'][l.b],10);
 let x=-tw/2;g.textBaseline='middle';g.lineJoin='round';s.forEach((w,i)=>{const t0=l.w[i][1],t1=i<s.length-1?l.w[i+1][1]:l.e,p=clamp((t-t0)/Math.max(.25,(t1-t0)*.8)),on=t>=t0&&t<t1,j=on?1+.09*Math.sin(PI*clamp((t-t0)/.35)):1;g.save();g.translate(x+ws[i]/2,7-(on?10*Math.sin(PI*clamp((t-t0)/.35)):0));g.scale(j,j);g.textAlign='left';g.fillStyle='#4a4468';g.fillText(w,-ws[i]/2,0);if(p>0){g.beginPath();g.rect(-ws[i]/2-8,-90,(ws[i]+16)*p,180);g.clip();g.fillStyle='#f0306f';g.fillText(w,-ws[i]/2,0)}g.restore();x+=ws[i]+sp});g.restore()}}
// ---------- syot ----------
// [mula, tamat, set, waktu, kamera mula, kamera tamat, aksi]  kamera=[x,y,z, lx,ly,lz, fov]
const hid=k=>k.g.visible=false;
const dua=(t,dx,z,A={},C={})=>{bo.pose({...joget(t,0),...P(-dx,z,.12),...A});gi.pose({...joget(t,1),...P(dx,z,-.12),...C})};
const makan=(t)=>{const b=bt(t),h=Math.abs(Math.sin(PI*b));const s=ada.dapur.sj.now;s.children.forEach((c,i)=>{c.userData.y??=c.position.y;c.position.y=c.userData.y+(c.mata?.09*Math.abs(Math.sin(PI*b+i)):0);})};
const sorak=(t,s)=>{const b=bt(t);return{aL:[-2.75,.4+.15*Math.sin(PI*b*2),-.25],aR:[-2.75,.4+.15*Math.sin(PI*b*2+s),-.25],y:.35*Math.abs(Math.sin(PI*b))}};
const lap={aL:[-.55,-.05,-1.75,-.55],aR:[-.55,-.05,-1.75,-.55]};
const ibu=[-1.25,.3,-1.0];
function pinggan(t,m){const s=ada.meja;s.pagi.visible=false;const V=m.v||{};s.pinggan.scale.setScalar(muncul(t,m.p??-9));const at=(o,a)=>{const k=muncul(t,a);o.scale.setScalar(k);o.userData.y??=o.position.y;o.position.y=o.userData.y+(1-clamp((t-a)/.3))*2.2;o.visible=t>=a};at(s.nasi,m.nasi);s.sayur.forEach((o,i)=>at(o,m.sayur+i*.06));at(s.ikan,m.ikan);s.lauk.forEach((o,i)=>at(o,m.lauk+i*.15));s.buah.forEach((o,i)=>at(o,m.buah+i*.09));s.sayur2.forEach((o,i)=>at(o,m.buah>900?m.sayur+.25+i*.06:999));s.garis.forEach(o=>o.visible=t>=(m.garis??999));hid(bo);hid(gi)}
const SY=[
[0,4.3,'pentas','pagi',[0,2.9,7.6,.35,2.75,0,32],[.3,2.8,6.6,.5,2.75,0,32],t=>{ada.pentas.besar.visible=false;gi.pose({...joget(t,1),...P(1.15,1,-.12),y:.36+.04*Math.sin(t*4),aL:[-.5,.2,-1.2],aR:lambai(t),hy:-.1});bo.pose({...joget(t,0),...P(-1.15,.6,.2),y:.34+.04*Math.sin(t*4+1),mouth:0,aL:lambai(t+.4)})}],
[4.3,11.1,'pentas','pagi',[0,3.6,13.5,0,2.9,0,33],[0,3.4,11.6,0,2.8,0,33],t=>{ada.pentas.besar.visible=false;bo.pose({...joget(t,0),...P(-4.3,1.4,.25),y:.34+(t>9.7?.13*Math.abs(Math.sin(PI*bt(t))):0),mouth:0,aR:[-1.7,.3,-.5]});gi.pose({...joget(t,1),...P(4.3,1.4,-.25),y:.34+(t>9.7?.13*Math.abs(Math.sin(PI*bt(t))):0),aL:[-1.7,.3,-.5]})}],
[11.1,16.65,'pentas','tengah',[-2.5,3.1,12,0,2.4,0,33],[2.5,3.1,11,0,2.4,0,33],t=>{ada.pentas.besar.visible=false;dua(t,1.6,.6);main(t,'kompang',bo);main(t,'tamborin',gi);[bo,gi].forEach(k=>k.g.position.y+=.34)}],
[16.65,22.35,'dapur','pagi',[0,5.0,6.2,0,4.75,-3.9,30],[0,3.7,10.6,0,2.35,0,34],t=>{const n=t>18.6;dua(t,1.45,-.35,{y:mix(-2.4,.0,back((t-18.5)/.5))+(t>19?.13*Math.abs(Math.sin(PI*bt(t))):0)},{y:mix(-2.4,0,back((t-18.85)/.5))+(t>19.35?.13*Math.abs(Math.sin(PI*bt(t))):0)});makan(t)},t=>mix(-1.6,.6,ss(16.8,18.8,t))],
// rangkap 1
[22.35,25.05,'dapur','pagi',[-2.6,3.4,9.0,-.2,2.35,0,33],[-1.2,3.3,8.4,0,2.3,0,33],t=>{dua(t,1.45,-.35,{},{aR:lambai(t)});makan(t)}],
[25.05,27.85,'meja','tengah',[0,3.2,8.4,0,.95,0,33],[0,2.7,7.4,0,.85,0,33],t=>{const s=ada.meja;pinggan(t,{p:-9,nasi:999,sayur:999,ikan:999,lauk:999,buah:999});s.pagi.visible=true;s.pinggan.scale.setScalar(.001);const b=bt(t);[[s.susu,25.3,1.55,0],[s.roti,26.65,1.45,1]].forEach(([o,a,z,i])=>{const h=Math.abs(Math.sin(PI*b+i*.5));const k=muncul(t,a);o.scale.set(z*k*(1+.05*(1-h)),z*k*(1-.06*(1-h)),z*k);o.position.y=.3*h;o.rotation.y=.18*Math.sin(PI*b/2+i);o.mata.set(kelip(t,i))})}],
[27.85,30.5,'dapur','pagi',[1.8,3.3,8.6,0,2.3,0,33],[.9,3.3,7.9,0,2.35,0,33],t=>{dua(t,1.45,-.35,lap,lap);makan(t)}],
[30.5,33.35,'kelas','pagi',[0,4.0,10.4,0,2.85,0,34],[0,3.8,9.4,0,2.9,0,34],t=>{dua(t,1.75,.2,{aR:t>31.3?[-2.9,.1,-.1]:ibu,aL:[-.7,.1,-.9]},{aL:t>32?[-2.9,.1,-.1]:ibu,aR:[-.7,.1,-.9]});bulb(t,31.9)}],
// rangkap 2
[33.35,36.15,'dapur','tengah',[2.4,3.6,9.2,.1,2.3,0,33],[1.0,3.4,8.5,0,2.3,0,33],t=>{dua(t,1.45,-.35,{aL:lambai(t)},{});makan(t)}],
[36.15,39.05,'meja','tengah',[0,5.8,7.4,0,.1,.35,33],[0,5.2,6.6,0,.15,.3,33],t=>pinggan(t,{nasi:36.42,sayur:37.35,ikan:37.88,lauk:999,buah:999})],
[39.05,41.4,'padang','tengah',[0,2.6,10.5,0,2.2,0,34],[0,2.4,9.4,0,2.25,0,34],t=>{dua(t,2.0,.6,{aL:[-.3,1.35,-.05,1.9],aR:[-.3,1.35,-.05,1.9]},{aL:[-.3,1.35,-.05,1.9],aR:[-.3,1.35,-.05,1.9]});bateri(t,39.3)}],
[41.4,44.55,'padang','tengah',[5.4,2.6,9,-.4,1.7,-.5,35],[3.4,2.3,8.8,.2,1.8,-2,35],t=>bola(t,41.4)],
// rangkap 3
[44.55,47.45,'dapur','malam',[0,4.2,10.4,0,2.5,0,34],[0,3.5,8.9,0,2.35,0,34],t=>{dua(t,1.45,-.35);makan(t)}],
[47.45,50.2,'bilik','malam',[-2.5,3.8,10.4,0,2.45,0,34],[-1.2,3.6,9.6,0,2.45,0,34],t=>duduk(t)],
[50.2,52.7,'bilik','malam',[0,9.8,2.2,0,1.9,-1.9,35],[0,9.0,1.5,0,1.9,-2.1,35],t=>tidur(t)],
[52.7,55.1,'bilik','pagi',[0,3.7,12.0,0,2.7,1,34],[0,3.3,10.8,0,2.5,1,34],t=>bangun(t),t=>mix(-1.2,.5,ss(52.7,54.4,t))],
// perkusi
...[['kompang',0],['kerincing',1],['marakas',0],['tamborin',1]].map(([n,w],i)=>{const a=55.1+i*2.98,d=w?1:-1;return[a,a+2.98,'pentas','tengah',[d*.4+(w?-2.2:2.2),3.1,10,d*.9,2.45,0,33],[d*1.0,3.0,8.9,d*.95,2.45,0,33],t=>{ada.pentas.besar.visible=false;const A=w?gi:bo,C=w?bo:gi;A.pose({...joget(t,w),...P(d*1.25,1.3,-d*.1)});C.pose({...joget(t,1-w),...P(-d*1.45,.1,d*.25),...tepuk(t)});main(t,n,A,1);[A,C].forEach(k=>k.g.position.y+=.34)},,n,a]}),
// ulang rangkap 1
[67.02,69.8,'dapur','pagi',[-1,4.2,8.3,-.4,2.4,0,33],[1,4.2,8.3,.4,2.4,0,33],t=>{dua(t,1.45,-.35,{aL:lambai(t)},{aR:lambai(t+.3)});makan(t)}],
[69.8,72.5,'pentas','pagi',[0,2.9,9.2,0,2.4,0,33],[0,2.7,8.0,0,2.45,0,33],t=>{ada.pentas.besar.visible=false;const A={aL:[-.2,.25,-.5],aR:[-1.35,.2,-.35]},b=bt(t);dua(t,1.95,.8,{aR:[-1.1+.2*Math.sin(PI*b),.3,-.5],aL:[-.3,.5,-.8]},{aL:[-1.1-.2*Math.sin(PI*b),.3,-.35],aR:[-.3,.5,-.8]});[bo,gi].forEach(k=>k.g.position.y+=.34);const k1=muncul(t,69.95),k2=muncul(t,71.25);pegang(bo,1,prop.susu,.8*k1,[0,.05,.08*Math.sin(PI*b)],[.12,-.45,.2]);pegang(gi,0,prop.roti,.85*k2,[0,-.05,.08*Math.sin(PI*b)],[-.12,-.35,.25]);prop.susu.mata.set(kelip(t,2));prop.roti.mata.set(kelip(t,3))}],
[72.5,75.2,'padang','pagi',[3.6,2.6,10.4,.3,2.0,0,33],[1.2,2.5,9.6,0,2.05,0,33],t=>{const a=t*6.2;const st=s=>({l:[.6*Math.sin(a+s),-.6*Math.sin(a+s)],aL:[-.6*Math.sin(a+s),.25,-.9],aR:[.6*Math.sin(a+s),.25,-.9],y:.1*Math.abs(Math.cos(a+s))});sembunyi();dua(t,0,1,{x:-1.5+(t-73.8)*.5,ry:.45,...st(0)},{x:1.3+(t-73.8)*.5,ry:.45,...st(1.4)})}],
[75.2,78.0,'kelas','pagi',[-3.2,3.6,9.6,-.3,3.05,0,34],[-1.6,3.6,9.4,.1,3.05,0,34],t=>{const b=bt(t);dua(t,1.75,.2,{aR:[-1.25,-.05,-.75+.12*Math.sin(t*14)],aL:[-.9,.1,-.9],bow:.06,hx:.08},{aR:[-1.25,-.05,-.75+.12*Math.sin(t*13+1)],aL:[-.9,.1,-.9],bow:.06,hx:.08});bulb(t,76.6)}],
// ulang rangkap 2
[78.0,80.8,'dapur','tengah',[-1.6,3.5,8.2,0,2.35,0,33],[-2.6,3.6,9.2,0,2.3,0,33],t=>{dua(t,1.45,-.35,tepuk(t),tepuk(t));makan(t)}],
[80.8,83.7,'meja','tengah',[-2.4,4.8,7.2,0,.15,.3,33],[1.6,5.0,6.8,0,.15,.3,33],t=>pinggan(t,{nasi:81.07,sayur:82.0,ikan:82.53,lauk:82.95,buah:999})],
[83.7,86.05,'padang','tengah',[-3,2.2,9.6,0,2.2,0,34],[-1.4,2.2,8.8,0,2.25,0,34],t=>{const u=t*7;const k=s=>({aL:[-.3,1.35,-.05,1.75+.3*Math.sin(u)],aR:[-.3,1.35,-.05,1.75+.3*Math.sin(u)]});dua(t,2.0,.6,k(0),k(1));bateri(t,83.9)}],
[86.05,89.2,'padang','tengah',[0,2.2,11,0,2.5,0,34],[0,2.0,9.8,0,2.6,0,34],t=>{sembunyi();const b=bt(t)*1,h=Math.abs(Math.sin(PI*b));const st=s=>({y:.95*h,sq:.1*(1-h)**3,aL:[-.05,mix(.25,2.75,h),-.05],aR:[-.05,mix(.25,2.75,h),-.05],l:[.35*h*s,-.35*h*s],lean:0});dua(t,1.7,.8,st(1),st(-1))}],
// ulang rangkap 3
[89.2,92.1,'dapur','malam',[2.2,3.5,8.8,0,2.3,0,33],[-.6,3.4,8.2,0,2.3,0,33],t=>{dua(t,1.45,-.35,{aR:ibu},{aL:ibu});makan(t)}],
[92.1,94.85,'bilik','malam',[2.6,3.6,9.4,0,2.45,0,33],[1.2,3.5,8.8,0,2.45,0,33],t=>duduk(t)],
[94.85,97.35,'bilik','malam',[-1.6,8.4,1.8,-.4,1.9,-2.1,35],[.9,8.4,1.4,.2,1.9,-2.1,35],t=>tidur(t)],
[97.35,99.9,'bilik','pagi',[-1.6,3.4,10.6,0,2.5,1,34],[0,3.2,9.8,0,2.5,1,34],t=>bangun(t),t=>.5],
// penutup
[99.9,105.45,'meja','tengah',[0,7.4,4.6,0,0,.2,36],[0,7.9,4.2,0,0,.2,36],t=>pinggan(t,{p:99.9,nasi:100.5,ikan:101.6,lauk:101.75,sayur:102.8,buah:103.2,garis:100.2})],
[105.45,111.2,'pentas','tengah',[0,3.6,12.6,0,2.95,0,34],[0,3.3,11.2,0,2.85,0,34],t=>{const s=ada.pentas.besar;s.visible=true;s.scale.setScalar(muncul(t,105.5));s.rotation.z=.05*Math.sin(PI*bt(t)/2);dua(t,2.75,.9,sorak(t,1),sorak(t,-1));[bo,gi].forEach(k=>{k.g.position.y+=.34;k.mouth.set(.45)})}]
];
function main(t,n,k,solo){const b=bt(t),h=Math.pow(Math.abs(Math.cos(PI*b)),3);const J=joget(t,k===gi?1:0),base={x:k.g.position.x,z:k.g.position.z,ry:k.g.rotation.y};
 if(n==='kompang'){k.pose({...J,...base,aL:[-.6,.12,-.95,-.3],aR:[-1.12,mix(.75,.1,h),-.45,mix(.2,-.55,h)]});pegang(k,0,prop.kompang,.8,[-.2,.12,0],[.4,.06,-.2])}
 if(n==='tamborin'){const s=.25*Math.sin(PI*b*2);k.pose({...J,...base,aL:[-1.0,.15,-.8,-.2],aR:[-1.75+s*.5,.55,-.55,.1]});pegang(k,1,prop.tamborin,.95,[0,0,s*1.6],[0,.55,.12])}
 if(n==='kerincing'){const z=.5+.5*Math.cos(2*PI*b);k.pose({...J,...base,aL:[-1.05,mix(.42,.12,z),-.75,-.1],aR:[-1.05,mix(.42,.12,z),-.75,-.1]});const c=prop.kerincing;prop.kerincing.ab[0].position.x=-.3-.32*(1-z);c.ab[1].position.x=.3+.32*(1-z);c.ab[0].rotation.order=c.ab[1].rotation.order='YXZ';c.ab[0].rotation.set(0,-.75,PI/2);c.ab[1].rotation.set(0,.75,-PI/2);c.children[2].visible=false;const p=k.hold[0].getWorldPosition(new T.Vector3()),q=k.hold[1].getWorldPosition(new T.Vector3());const m=p.add(q).multiplyScalar(.5);pegang(k,0,c,1.15);c.parent.worldToLocal(m);c.position.copy(m).add(new T.Vector3(0,0,.12).applyQuaternion(q1))}
 if(n==='marakas'){const s=Math.sin(2*PI*b);k.pose({...J,...base,aL:[-1.55+.3*s,.45,-.65,0],aR:[-1.55-.3*s,.45,-.65,0]});pegang(k,0,prop.mL,.85,[.25*s,0,.3],[-.04,.2,.08]);pegang(k,1,prop.mR,.85,[-.25*s,0,-.3],[.04,.2,.08])}}
const sembunyi=()=>{ada.padang.bola.visible=ada.padang.bateri.visible=false};
function bulb(t,a){ada.kelas.bulb.forEach((b,i)=>{const k=muncul(t,a+i*.2);b.scale.setScalar(k*.95);b.position.set((i?1:-1)*1.75,4.45+.08*Math.sin(t*5+i),.3);b.rotation.z=.12*Math.sin(t*4+i)})}
function bateri(t,a){sembunyi();const s=ada.padang.bateri;s.visible=true;s.position.set(0,.15+.08*Math.abs(Math.sin(PI*bt(t))),.2);s.scale.setScalar(.95*muncul(t,a-.25));for(let i=0;i<4;i++)s.children[3+i].scale.setScalar(muncul(t,a+.25+i*.32))}
function bola(t,a){sembunyi();const s=ada.padang.bola;s.visible=true;const u=t-a,k=u-1.05,run=clamp(u/1.0),kick=ss(.8,1.05,u)*(1-ss(1.05,1.4,u));const w=u*15*(1-ss(.85,1.0,u));const cel=u>1.55;
 bo.pose({...joget(t,0),x:mix(-3.4,-.85,run),z:mix(3.4,.9,run),ry:cel?mix(2.5,.3,ss(1.5,1.8,u)):2.5,l:cel?[0,0]:[.7*Math.sin(w)*(1-run)+.2*kick,-.7*Math.sin(w)*(1-run)-1.4*kick],aL:[.6*Math.sin(w)*(1-run),.6*kick+.3,-.8],aR:[-.6*Math.sin(w)*(1-run),.6*kick+.3,-.8],...(cel?sorak(t,1):{})});
 gi.pose({...joget(t,1),x:3.3,z:-2,ry:.3,...(u>.9?sorak(t,-1):tepuk(t))});
 if(k<0)s.position.set(-.35,.36,.1);else{const q=clamp(k/.62);s.position.set(mix(-.35,.5,q),.36+Math.sin(q*PI*.8)*2.1*(1-q*.2),mix(.1,-6.5,q));if(q>=1)s.position.y=Math.max(.36,1.3-(k-.62)*3)}s.rotation.set(-Math.max(0,k)*9,0,0)}
function duduk(t){const s=ada.bilik;s.selimut.forEach(b=>{b.scale.y=.35;b.position.y=1.25});const b=bt(t),w=Math.sin(PI*b);dua(t,1.75,1.1,{y:.68+.03*Math.abs(w),l:[-1.45+.12*w,-1.45-.12*w],aL:[-.15,.35,-.5],aR:[-.15,.35,-.5],lean:.08*w},{y:.86+.03*Math.abs(w),l:[-1.45-.12*w,-1.45+.12*w],aL:[-.6,.1,-1.3,-.3],aR:[-.6,.1,-1.3,-.3],lean:.08*w})}
function tidur(t){const s=ada.bilik;s.selimut.forEach((b,i)=>{b.scale.y=(i?1.62:1.3)+.035*Math.sin(t*2.2+i);b.position.y=i?2.16:1.98});const Z=(x,q)=>({x,y:2.1,z:.05,rx:-PI/2,ry:0,sq:0,lean:0,hx:.22,hz:.06*q,hy:0,l:[0,0],aL:[0,.1,0],aR:[0,.1,0],blink:0,mouth:.0});bo.hat.visible=false;[bo,gi].forEach(k=>k.legs.forEach(l=>l.visible=false));bo.pose(Z(-1.75,1));gi.pose(Z(1.75,-1))}
function bangun(t){const s=ada.bilik;s.selimut.forEach(b=>{b.scale.y=.5;b.position.y=1.32});const b=bt(t);dua(t,1.55,2.9,sorak(t,1),sorak(t,-1))}
// ganti babak dengan sapuan warna
const SAPU=[11.1,16.65,33.35,44.55,55.1,67.02,78.0,89.2,99.9,105.45];
function sapu(t){for(const c of SAPU){const u=(t-c+.3)/.6;if(u<=0||u>=1)continue;const k=u*u*(3-2*u);g.save();WR.forEach((w,i)=>{const x=mix(-1500,W+500,clamp(k*1.0))+i*0;const X=mix(-W*1.75,W*1.25,k)+i*150;g.fillStyle=w;g.beginPath();g.moveTo(X+260,0);g.lineTo(X+260+W*1.45-i*300,0);g.lineTo(X+W*1.45-i*300,HH);g.lineTo(X,HH);g.fill()});g.restore()}}
const tmpA=[];
window.lukis=t=>{const i=Math.max(0,SY.findIndex(s=>t<s[1])),s=SY[i<0?SY.length-1:i],[a,b,n,k,c0,c1,act,sun]=s,sc=set(n);
 for(const p in prop)prop[p].visible=false;[bo,gi].forEach(k=>{k.kasut(n!=='bilik');k.legs.forEach(l=>l.visible=true)});bo.hat.visible=true;bo.g.visible=gi.g.visible=true;sc.add(bo.g,gi.g);
 if(sc.langit)sc.langit(k,t);else if(sc.set)sc.set(k,t,sun?sun(t):undefined);act(t);
 if(n==='pentas')sc.lampu.forEach((l,j)=>{l.material.emissiveIntensity=(Math.floor(bt(t)*2)+j)%2?1.3:.25});
 sc.traverse(m=>{if(m.mata&&n==='dapur')m.mata.set(kelip(t,m.id%5))});
 const u=clamp((t-a)/(b-a)),e=n==='dapur'&&sun?ss(.2,.62,u):u*.75+.25*(u*u*(3-2*u)),c=c0.map((v,j)=>mix(v,c1[j],e));cam.fov=c[6];cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4]-.32,c[5]);cam.updateProjectionMatrix();r.render(sc,cam);
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(r.domElement,0,0);sg.filter='blur(5px) brightness(1.1) contrast(1.8)';sg.drawImage(o,0,0,240,135);sg.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=.1;g.drawImage(sm,0,0,W,HH);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 // teks babak
 if(t<4.3){const q=1-ss(4.0,4.25,t);label('Alam dan Manusia Tahun 1',W/2,930,72,pop(t,.35)*q)}
 if(t>=4.3&&t<10.75){const q=1-ss(10.5,10.75,t);label('Nada dan Rasa',W/2,190,70,pop(t,4.5)*q);const b=1+.015*Math.sin(PI*2*bt(t));tajuk('Pinggan',W/2,400,230,pop(t,4.9)*q*b,'#fff27a','#ffa412',-.03);tajuk('Sihatku',W/2,620,230,pop(t,5.3)*q*b,'#a8ff9e','#25b85a',.02);label('Melodi: Lagu Tiga Kupang',W/2,840,58,pop(t,5.9)*q,'#ff5d8f')}
 if(s[8]){const K={kompang:['Kompang','#e8590c'],kerincing:['Kerincing','#c2255c'],marakas:['Marakas','#2b8a3e'],tamborin:['Tamborin','#1971c2']}[s[8]];label(K[0],W/2,935,110,pop(t,s[9]+.3)*(1-ss(b-.35,b-.12,t)),K[1]);nota(t,55.1,67)}
 nota(t,11.2,16.6);
 if(n==='bilik'&&act.toString().includes('tidur')){g.save();g.font='800 90px Baloo';g.lineJoin='round';for(const d of[-1,1])for(let j=0;j<3;j++){const f=((t*.45+j/3+(d>0?.17:0))%1),[x,y]=pr(d*1.75+.75,3.0,-2.6);g.globalAlpha=Math.sin(f*PI);g.save();g.translate(x+40+f*70+14*Math.sin(f*9),y-20-f*170);g.scale(.5+f*.7,.5+f*.7);g.strokeStyle='#4a3f9f';g.lineWidth=16;g.strokeText('z',0,0);g.fillStyle='#fff';g.fillText('z',0,0);g.restore()}g.restore()}
 if(t>=99.9&&t<105.45){const q=1-ss(105.05,105.25,t);for(const[s1,s2,x,y,T0,c]of[['Suku','Nasi',330,330,100.8,'#f08c00'],['Suku','Ikan, ayam, telur',330,790,101.95,'#c2410c'],['Separuh','Sayur dan buah',1590,560,103.3,'#2b8a3e']]){label(s1,x,y-52,84,pop(t,T0)*q,c);label(s2,x,y+72,50,pop(t,T0+.2)*q,'#fff',c)}}
 if(t>=105.45){konfeti(t,105.6);const b=1+.02*Math.sin(PI*2*bt(t));tajuk('Jom makan pinggan sihat!',W/2,120,118,pop(t,105.95)*b,'#fff27a','#ffa412');label('Alam dan Manusia Tahun 1  •  KP2027',W/2,975,62,pop(t,106.6))}
 lirik(t);sapu(t);
 const f=Math.max(1-ss(0,.4,t),ss(110.2,111.0,t));if(f>0){g.globalAlpha=f;g.fillStyle='#fff';g.fillRect(0,0,W,HH);g.globalAlpha=1}return{syot:i,set:n}};
window.siap=true;
