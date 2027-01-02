'use strict';
// Album kenangan: meja hijau tua, cetakan foto, satu ruang kosong yang diisi semula.
const W=1080,H=1920,k=document.getElementById('k'),c=k.getContext('2d');c.imageSmoothingQuality='high';
const KERTAS='#f6f0e3',DAKWAT='#2b2f38',EMAS='#dcb45c',PUTIH='#fbf6ea',CX=540,CY=850;
const A1=1.5,A2=6.4; // suara bahagian 1 dan 2 dianjak (saat)
const kl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),S=x=>{x=kl(x);return x*x*x*(x*(6*x-15)+10)},K=x=>1-Math.pow(1-kl(x),3),lin=(a,b,q)=>a+(b-a)*q;
// sari kata [teks, mula sumber, tamat sumber]
const SK=[['Ini motor pertama, SYM VTS 200.',.38,3.3],['Ini gambar lepak-lepak.',3.42,5.42],['Dan ini sahabat-sahabat, geng-geng SYM Putrajaya',5.46,9.45],['dan semua sekali yang aku kenal.',9.52,11.7],['Tapi hari ini bini aku buat kejutan.',11.8,14.2],['Aku telah berubah kepada Cyclone, iaitu RT5,',14.3,19.6],['daripada SYM juga, MForce.',20.1,23.1],['Dan ini adalah hadiah hari jadi',23.2,26.4],['yang paling besar, gua rasa.',26.42,28.1],['And shout out to my wife.',28.4,30.42],['Thank you so much.',30.45,31.75],['Love you, sayang.',31.8,33.4]].map(([s,a,z])=>[s,a+(a<11.75?A1:A2),z+(a<11.75?A1:A2)]);
// cetakan di meja: pusat x,y, lebar & tinggi gambar, sudut, kapsyen
const F={p1:{x:0,y:0,w:690,h:919,r:-.022,t:'motor pertama aku'},p2:{x:30,y:-1290,w:850,h:636,r:.03,t:'lepak-lepak'},p3:{x:-20,y:1330,w:870,h:512,r:-.026,t:'geng SYM Putrajaya'},p4:{x:30,y:2330,w:870,h:566,r:.022,t:'semua yang aku kenal'},p5:{x:0,y:0,w:690,h:919,r:0,t:'hadiah daripada isteri',s:78}};
const KM=[[0,0,-20,1.02,-.02],[3.9,0,0,.97,.005],[4.85,0,-10,.97,.01],[5.75,30,-1290,1.04,-.018],[6.85,30,-1300,1.09,-.022],[7.95,-20,1320,1.02,.02],[10.6,-20,1325,1.10,.014],[11.5,30,2330,1.02,-.016],[13.2,30,2330,1.08,-.02],[14.5,0,0,1.0,0],[18.2,0,0,1.05,0],[39.6,0,0,1.0,0],[41.1,0,0,1.0,0],[43.0,0,60,.5,0],[45.0,0,0,.8,0],[47.3,0,0,.83,0]];
function kamera(t){let i=0;while(i<KM.length-2&&t>=KM[i+1][0])i++;const a=KM[i],b=KM[i+1],q=S((t-a[0])/(b[0]-a[0]));return[1,2,3,4].map(j=>lin(a[j],b[j],q)+(j<3?4*Math.sin(t*.7+j*2):0))}
const G={},V=new Map();let B='';
const muat=async u=>{const i=new Image();i.src=B+u;await i.decode();return i};
function lama(im,f,w,h){const o=document.createElement('canvas');o.width=w*1.35;o.height=h*1.35;const x=o.getContext('2d');x.imageSmoothingQuality='high';x.filter=f;const s=Math.max(o.width/im.width,o.height/im.height);x.drawImage(im,(o.width-im.width*s)/2,(o.height-im.height*s)*.42,im.width*s,im.height*s);return o}
let BIJI,MEJA;
function bina(){let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;BIJI=document.createElement('canvas');BIJI.width=BIJI.height=256;let x=BIJI.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=r()*255;d.data[i+3]=17}x.putImageData(d,0,0);
 MEJA=document.createElement('canvas');MEJA.width=MEJA.height=512;x=MEJA.getContext('2d');x.fillStyle='#2b433b';x.fillRect(0,0,512,512);for(let i=0;i<9000;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.028)':'rgba(0,0,0,.07)';const a=r()<.5;x.fillRect(r()*512,r()*512,a?r()*26:1.4,a?1.4:r()*26)}}
function teks(s,x,y,f,w,al='center',b=0){c.font=f;c.textAlign=al;c.fillStyle=w;if(b){c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=b;c.shadowOffsetY=2}c.fillText(s,x,y);c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0}
// tulisan tangan yang "ditulis" dari kiri ke kanan
function tulis(s,x,y,sz,w,q,al='center',b=0){if(q<=0)return;c.font=`700 ${sz}px Cv`;const l=c.measureText(s).width,x0=al=='center'?x-l/2:x;c.save();if(q<1){c.beginPath();c.rect(x0-30,y-sz*1.1,(l+60)*q,sz*1.7);c.clip()}teks(s,x,y,`700 ${sz}px Cv`,w,al,b);c.restore()}
const tp=40,bw=150;
function cetak(n,im,{dx=0,dy=0,dr=0,al=1,nk=0,tl=1,pita=0,ld=0}={}){const p=F[n],w=p.w+tp*2,h=p.h+tp+bw;c.save();c.globalAlpha=al;c.translate(p.x+dx,p.y+dy);c.rotate(p.r+dr);c.shadowColor=`rgba(0,0,0,${.5-nk*.15})`;c.shadowBlur=36+nk*70;c.shadowOffsetX=8+nk*20;c.shadowOffsetY=16+nk*60;c.fillStyle=KERTAS;c.beginPath();c.roundRect(-w/2,-h/2,w,h,5);c.fill();c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;
 const X=-w/2+tp,Y=-h/2+tp;c.drawImage(im,X,Y,p.w,p.h);if(ld>0){c.fillStyle=`rgba(236,226,204,${ld})`;c.fillRect(X,Y,p.w,p.h)}
 let g=c.createLinearGradient(X,Y,X+p.w,Y+p.h);g.addColorStop(0,'rgba(255,255,255,.13)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.1)');c.fillStyle=g;c.fillRect(X,Y,p.w,p.h);c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=1.5;c.strokeRect(X,Y,p.w,p.h);
 tulis(p.t,0,h/2-52,p.s||84,DAKWAT,tl);
 if(pita){c.save();c.translate(0,-h/2+4);c.rotate(pita*.05);c.fillStyle='rgba(226,203,150,.82)';c.fillRect(-95,-27,190,54);c.fillStyle='rgba(255,255,255,.14)';c.fillRect(-95,-27,190,16);c.restore()}c.restore()}
function ruang(q){const p=F.p1,w=p.w+tp*2+16,h=p.h+tp+bw+16;c.save();c.globalAlpha=q;c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-w/2,-h/2,w,h);c.strokeStyle='rgba(246,240,227,.28)';c.setLineDash([16,13]);c.lineWidth=3;c.strokeRect(-w/2,-h/2,w,h);c.setLineDash([]);sudut();c.restore()}
function sudut(){const p=F.p1,w=p.w+tp*2+16,h=p.h+tp+bw+16;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){c.save();c.translate(a*w/2,b*h/2);c.scale(-a,-b);c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=10;c.shadowOffsetY=4;c.fillStyle=EMAS;c.beginPath();c.moveTo(-9,-9);c.lineTo(86,-9);c.lineTo(-9,86);c.fill();c.shadowColor='transparent';c.strokeStyle='rgba(90,62,14,.55)';c.lineWidth=2;c.beginPath();c.moveTo(66,-1);c.lineTo(-1,66);c.stroke();c.restore()}}
function meja(t){const[x,y,z,r]=kamera(t);c.fillStyle='#2b433b';c.fillRect(0,0,W,H);c.save();c.translate(CX,CY);c.scale(z,z);c.rotate(r);c.translate(-x,-y);c.fillStyle=c.createPattern(MEJA,'repeat');c.fillRect(x-2400,y-3200,4800,6400);
 const kos=S((t-14.9)/.6);if(t>14.7)ruang(kos);
 cetak('p2',G.p2,{pita:-1});cetak('p3',G.p3,{pita:1});cetak('p4',G.p4,{pita:-1});
 if(t<16.6){const a=S((t-14.9)/.7),b=S((t-15.35)/1.15);cetak('p1',t>13.2?G.p1k:G.p1,{dx:-1250*b,dy:-50*a-420*b,dr:-.05*a-.2*b,nk:a,tl:K((t-1.9)/1.1),ld:.5*(1-S((t-.3)/1.5))});if(t>13.2&&t<14.9){c.save();c.globalAlpha=1-S((t-13.5)/1.2);if(c.globalAlpha>0)cetak('p1',G.p1,{al:c.globalAlpha});c.restore()}}
 if(t>=39.6){c.save();cetak('p5',G.p5,{tl:K((t-40.9)/1.3)});sudut();c.restore();}
 c.restore();return{x,y,z}}
function cahaya(t,q=1){c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=.55*q;c.translate(430+14*Math.sin(t*.4),760);c.rotate(-.42);for(let i=0;i<2;i++)for(let j=0;j<3;j++){const g=c.createLinearGradient(-420+i*460,0,-20+i*460,0);g.addColorStop(0,'rgba(255,226,160,0)');g.addColorStop(.2,'rgba(255,226,160,.95)');g.addColorStop(.8,'rgba(255,226,160,.95)');g.addColorStop(1,'rgba(255,226,160,0)');c.fillStyle=g;c.fillRect(-420+i*460,-900+j*620,400,560)}c.restore()}
function habuk(t,q=1){c.save();c.globalCompositeOperation='screen';for(let i=0;i<34;i++){const a=i*137.5,x=(a*7.3+t*(6+i%5*4)+30*Math.sin(t*.5+i))%W,y=(H+((a*13.7-t*(10+i%7*5))%H))%H,r=1.2+(i%4)*.9;c.globalAlpha=q*(.16+.22*(.5+.5*Math.sin(t*1.3+i*2)));c.fillStyle='#ffe9bd';c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore()}
function vinyet(a){const g=c.createRadialGradient(540,860,520,540,960,1250);g.addColorStop(0,'rgba(8,12,10,0)');g.addColorStop(1,`rgba(8,12,10,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
function penuh(im,x,y,w,h,z=1,fx=.5,fy=.5){let sw=im.width/z,sh=sw*h/w;if(sh>im.height/z){sh=im.height/z;sw=sh*w/h}c.drawImage(im,kl(fx*im.width-sw/2,0,im.width-sw),kl(fy*im.height-sh/2,0,im.height-sh),sw,sh,x,y,w,h)}
const P5={z:1,fy:.42};
function sari(t){for(const[i,[s,a,z]]of SK.entries()){const e=Math.min(z,SK[i+1]?SK[i+1][1]-.02:99);if(t<a||t>e)continue;c.font='600 56px Ou';const br=[];let b='';const jm=c.measureText(s).width,w0=jm>900?jm*.5:900;for(let hd=w0;;hd+=15){br.length=0;b='';for(const p of s.split(' ')){const n=b?b+' '+p:p;if(b&&c.measureText(n).width>hd){br.push(b);b=p}else b=n}br.push(b);if(br.length<3)break}c.save();c.globalAlpha=K((t-a)/.25)*(1-kl((t-e+.14)/.14));br.forEach((q,j)=>{const y=1548+j*72-(br.length-1)*36;teks(q,540,y,'600 56px Ou',PUTIH,'center',20);teks(q,540,y,'600 56px Ou',PUTIH,'center',5)});c.restore()}}
// babak ruang kosong diperlahankan: 1 s tambahan untuk membaca
const masa=T=>T<13.4?T:T<19?13.4+(T-13.4)*4.6/5.6:T-1;
async function lukis(T){const t=masa(T);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
 const buka=S((t-18.25)/1.35),tutup=S((t-39.65)/1.35),vid=t>=18.2&&t<41;
 if(t<19.7||t>=39.6){const k0=meja(t);cahaya(t);habuk(t);vinyet(.5);if(t<18.3){const g=c.createLinearGradient(0,1330,0,1600);g.addColorStop(0,'rgba(12,20,17,0)');g.addColorStop(1,'rgba(12,20,17,.86)');c.fillStyle=g;c.fillRect(0,1330,W,590)}
  if(t<18.2){c.globalAlpha=1-S((t-3.4)/.45);tulis('Dulu, aku ada motor ni.',540,200,118,PUTIH,t<3.9?1:0,'center',14);c.globalAlpha=1;
   if(t>14.9){const o=1-S((t-17.75)/.45);c.save();c.globalAlpha=o;tulis('Motor tu aku serahkan',540,570,96,PUTIH,K((t-15.75)/.7),'center',14);tulis('kepada kawan baik aku.',540,676,96,PUTIH,K((t-16.1)/.7),'center',14);tulis('Beberapa tahun berlalu…',540,880,88,EMAS,K((t-16.75)/.6),'center',14);c.restore()}}}
 if(vid){const p=F.p1,[x,y,z]=kamera(t),sw=p.w*z,sh=p.h*z,sx=CX-x*z-sw/2,sy=CY-y*z-(p.h+tp+bw)*z/2+tp*z,q=buka*(1-tutup),X=lin(sx,0,q),Y=lin(sy,0,q),w=lin(sw,W,q),h=lin(sh,H,q);
  c.save();c.beginPath();c.rect(X,Y,w,h);c.clip();c.globalAlpha=S((t-18.2)/.5);
  const ft=34.85;if(t<ft+.6){const n=kl(Math.round((t-A2-12)*24),0,400),im=await bingkai(n);penuh(im,X,Y,w,h,1.02)}
  if(t>=ft){c.globalAlpha=S((t-ft)/.6);const u=S((t-ft)/5.2);penuh(G.p5a,X,Y,w,h,lin(lin(1.0,1.34,u),1,tutup),lin(.47,.5,tutup),lin(lin(.5,.42,u),.42,tutup));}
  c.globalAlpha=q;let g=c.createLinearGradient(0,1120,0,H);g.addColorStop(0,'rgba(10,14,12,0)');g.addColorStop(.55,'rgba(10,14,12,.62)');g.addColorStop(1,'rgba(10,14,12,.86)');c.fillStyle=g;c.fillRect(0,1120,W,800);g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,'rgba(10,14,12,.62)');g.addColorStop(1,'rgba(10,14,12,0)');c.fillStyle=g;c.fillRect(0,0,W,640);c.restore();
  if(q>.5){const tj=(s,a,z,sz,y=300)=>{if(t>a&&t<z){c.save();c.globalAlpha=1-S((t-z+.4)/.4);tulis(s,540,y,sz,PUTIH,K((t-a)/.9),'center',22);c.restore()}};tj('Kejutan daripada isteri',19.75,22.0,114);
   if(t>22.35&&t<26.1){const a=K((t-22.35)/.8),o=1-S((t-25.7)/.4);c.save();c.globalAlpha=a*o;teks('Cyclone RT5',540,296+(1-a)*24,'600 148px Fr',PUTIH,'center',26);c.fillStyle=EMAS;c.fillRect(540-230*a,338,460*a,5);c.restore()}
   tj('Hadiah hari jadi',31.9,34.7,150)}
  habuk(t,.6*q)}
 if(t>43.2){const a=S((t-43.2)/1);let g=c.createLinearGradient(0,0,0,420);g.addColorStop(0,`rgba(12,20,17,${.9*a})`);g.addColorStop(.6,`rgba(12,20,17,${.55*a})`);g.addColorStop(1,'rgba(12,20,17,0)');c.fillStyle=g;c.fillRect(0,0,W,420);g=c.createLinearGradient(0,1330,0,1620);g.addColorStop(0,'rgba(12,20,17,0)');g.addColorStop(1,`rgba(12,20,17,${.9*a})`);c.fillStyle=g;c.fillRect(0,1330,W,590);tulis('Terima kasih, isteriku.',540,290,126,PUTIH,K((t-43.9)/.9),'center',26);tulis('Hadiah ini aku hargai',540,1480,92,EMAS,K((t-44.6)/.8),'center',24);tulis('sampai bila-bila.',540,1578,92,EMAS,K((t-45.0)/.7),'center',24)}
 if(t<40.2)sari(t);
 const hit=Math.max(1-S(t/.5),S((t-46.7)/.5));if(hit>0){c.fillStyle=`rgba(8,12,10,${t<1?hit*.0:hit})`;c.fillRect(0,0,W,H)}
 c.save();c.globalCompositeOperation='overlay';const g=Math.floor(t*12);c.translate(-(g*83%256),-(g*47%256));c.fillStyle=c.createPattern(BIJI,'repeat');c.fillRect(0,0,W+256,H+256);c.restore()}
function bingkai(n){if(!V.has(n)){V.set(n,muat('vid/'+String(n).padStart(4,'0')+'.jpg'));if(V.size>20)V.delete(V.keys().next().value)}return V.get(n)}
window.sedia=async b=>{B=b;bina();await Promise.all(['600 90px Fr','600 54px Ou','700 100px Cv'].map(f=>document.fonts.load(f,'Aa')));const L='sepia(.28) saturate(.82) contrast(.94) brightness(1.05)';
 for(const n of['p1','p2','p3','p4','p5'])G[n+'a']=await muat(n+'.jpg');for(const n of['p1','p2','p3','p4'])G[n]=lama(G[n+'a'],L,F[n].w,F[n].h);G.p1k=lama(G.p1a,'grayscale(1) sepia(.18) contrast(.92) brightness(1.02)',F.p1.w,F.p1.h);G.p5=lama(G.p5a,'none',F.p5.w,F.p5.h)};
