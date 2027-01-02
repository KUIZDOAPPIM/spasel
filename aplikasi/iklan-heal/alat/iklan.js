'use strict';
const W=1080,H=1920,k=document.getElementById('k'),c=k.getContext('2d');c.imageSmoothingQuality='high';
const KOKO='#3a1d12',KOKO2='#54291a',KRIM='#f8ecd9',KRIM2='#efdcc0',KARAMEL='#c27a1e',EMAS='#f2b854',BATA='#a8442a';
const TAMAT=31.2,ANJAK=.30; // suara asal dipotong 0.30 s di depan
// klip: [mula, tamat, masa sumber, laju, cx, cy, zum mula, zum akhir]
const KL=[[0,2.1,26.2,.3,.5,.42,1.0,1.03],[2.1,2.95,.3,1,.47,.63,1.0,1.06],[2.95,4.9,1.4,.62,.5,.46,1.0,1.07],[4.9,6.9,3.5,.9,.47,.57,1.0,1.1],[6.9,8.9,7.3,1,.6,.6,1.12,1.16],[8.9,11.35,13.15,.86,.5,.6,1.05,1.12],[11.35,14.1,16.3,1,.42,.62,1.14,1.26],[14.1,17.25,20.25,.88,.5,.48,1.12,1.18],[17.25,18.65,24.2,.66,.45,.57,1.0,1.07],[18.65,20.65,11.3,.82,.6,.55,1,1.08],[20.65,22.7,1.45,.56,.46,.66,1.32,1.4],[22.7,23.6,24.3,.9,.45,.57,1.04,1.12],[23.6,27.1,26.2,.43,.5,.5,1.0,1.14],[26.6,31.2,1.42,.27,.5,.55,1.0,1.05]];
// tajuk: [mula, tamat, baris kecil, baris besar, saiz]
const TJ=[[2.25,4.0,'Kenalkan','Heal Signature Chocolate',98],[4.0,6.8,'Setiap hidangan','20g protein',166],[6.95,8.85,'Diperbuat daripada','Koko sebenar',142],[8.95,11.25,'Manis daripada stevia','Tanpa gula tambahan',112],[11.45,14.0,'Senang dibancuh','Tuang air',166],[14.15,17.15,'Lepas tu','Goncang!',172],[17.3,18.6,'Dah','Siap!',186],[18.75,22.6,'Satu pek 585g','15 hidangan',160]];
// sari kata: kata sebenar dalam suara, masa dalam rakaman asal
const SK=[[['Aku',.45],['baru',.74],['dapat',.9],['nasihat',1.1],['daripada',1.46],['doktor.',1.7,2.2]],[['So',2.25],['beli',2.34],['Heal',2.58],['Signature',2.86],['Chocolate',3.24,3.56]],[['protein',3.56],['shake',3.96],['ni',4.32],['untuk',4.48,5.2]],[['jangan',5.28],['jatuhkan',5.5],['muscle',6.0],['aku.',6.28,7.1]],[['Sebab',7.3],['aku',7.8],['tengah',8.2],['diet',8.5],['ni.',8.82,9.3]],[['Tengah',9.5],['diet,',9.94],['baru',10.16],['10',10.3],['kilo',10.5],['hilang.',10.76,11.5]],[['Tapi',11.72],['nak',11.96],['kena',12.12],['jauh',12.52],['lagi',13.0],['perjalanan',13.35],['aku',13.82],['ni.',14.02,14.35]],[['Sebab',14.4],['aku',14.6],['nak',14.88],['betul-betul',15.14,15.8]],[['maintain',15.82],['badan',16.18],['aku',16.54],['jadi',16.74],['sihat',16.94,17.75]],[['untuk',17.85],['anak-anak',18.02],['aku.',18.38,18.66]],[['So',18.68],['kita',18.78],['try',18.98],['ni',19.24],['untuk',19.42],['replace',19.64],['makanan,',19.96,20.8]],[['sebab',20.9],['kita',21.1],['makan',21.28],['sehari',21.48],['sekali',21.9],['dah.',22.1,22.85]],[['Tapi',22.98],['tadi',23.24],['aku',23.42],['try,',23.62,23.9]],[['memang',23.92],['padu!',24.28,24.9]],[['Apa',24.96],['lagi',25.2],['guys,',25.48,25.95]],[['beli',26.0],['ya,',26.16],['beli!',26.3,27.1]]];
const kl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),keluar=x=>1-Math.pow(1-kl(x),3),lembut=x=>{x=kl(x);return x*x*(3-2*x)},anjal=x=>{x=kl(x);return 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)},lin=(a,b,q)=>a+(b-a)*q;
const IM=new Map();function gambar(n){if(!IM.has(n)){const i=new Image();i.src=BG+String(n).padStart(4,'0')+'.jpg';IM.set(n,i.decode().then(()=>i));if(IM.size>40)IM.delete(IM.keys().next().value)}return IM.get(n)}
let BG='';const F=new Map();
const nomb=(i,t)=>{const q=KL[i];const n=(q[2]+(Math.min(t,q[1])-q[0])*q[3])*60;return kl(i===7?Math.round(n/2)*2:Math.round(n),0,1654)};
function klip(i,t,x,y,w,h){const q=KL[i],im=F.get(nomb(i,t));if(!im)return;const z=lin(q[6],q[7],kl((t-q[0])/(q[1]-q[0])));let sw=720/z,sh=sw*h/w;if(sh>1280/z){sh=1280/z;sw=sh*w/h}
 const sx=kl(q[4]*720-sw/2,0,720-sw),sy=kl(q[5]*1280-sh/2,0,1280-sh);c.drawImage(im,sx,sy,sw,sh,x,y,w,h)}
function petak(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function teks(s,x,y,f,w,ss){c.font=f;c.fillStyle=w;if(ss){c.shadowColor=ss;c.shadowBlur=26;c.shadowOffsetY=4}c.fillText(s,x,y);c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0}
function ombak(y,t,w,a=26,p=0){c.beginPath();c.moveTo(0,H+5);for(let x=0;x<=W;x+=12)c.lineTo(x,y+a*Math.sin(x*.0062+t*1.1+p)+a*.45*Math.sin(x*.0135-t*.8+p*2));c.lineTo(W,H+5);c.closePath();c.fillStyle=w;c.fill()}
function coklat(y,t){ombak(y-26,t,EMAS,24,1.3);ombak(y-6,t,BATA,26,.5);ombak(y+22,t,KOKO2,28,0);ombak(y+62,t,KOKO,24,2.1)}
function koko(x,y,r,a,w){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=w;c.beginPath();c.ellipse(0,0,r,r*.62,0,0,7);c.fill();c.strokeStyle=KRIM;c.lineWidth=r*.1;c.beginPath();c.moveTo(-r*.8,0);c.quadraticCurveTo(0,r*.22,r*.8,0);c.stroke();c.restore()}
let BIJI;{BIJI=document.createElement('canvas');BIJI.width=BIJI.height=256;const b=BIJI.getContext('2d'),d=b.createImageData(256,256);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=13}b.putImageData(d,0,0)}
function pecah(s,f,lb){c.font=f;const o=[];let b='';for(const p of s.split(' ')){const n=b?b+' '+p:p;if(b&&c.measureText(n).width>lb){o.push(b);b=p}else b=n}o.push(b);return o}
function tajuk(t){for(const [a,z,kc,bs,sz] of TJ){if(t<a||t>z+.1)continue;const q=keluar((t-a)/.45),o=1-kl((t-z+.05)/.14);c.save();c.globalAlpha=q*o;c.textAlign='left';
  const f=`600 ${sz}px Fr`,L=pecah(bs,f,970),y0=L.length>1?158:196;
  teks(kc,64,y0+(1-q)*18,'600 46px Ou',BATA);L.forEach((s,i)=>{const r=keluar((t-a-.08-i*.09)/.5);c.save();c.globalAlpha=r*o;teks(s,58,y0+sz*.95+i*sz*1.0+(1-r)*46,f,KOKO);c.restore()});c.restore()}}
function sari(t,penuh,y){const T=t+ANJAK;for(const [n,L] of SK.entries()){const a=L[0][1]-.06,z=Math.min(L.at(-1)[2],SK[n+1]?SK[n+1][0][1]-.06:99);if(T<a||T>z)continue;const f='700 54px Ou';c.font=f;c.textAlign='left';const sp=15,wd=L.map(w=>c.measureText(w[0]).width);
  const jm=wd.reduce((p,q)=>p+q+sp,-sp),br=[[]];let x=0,hd=jm>880?jm*.5:900;for(;;){br.length=0;br.push([]);x=0;L.forEach((w,i)=>{if(x&&x+wd[i]>hd){br.push([]);x=0}br.at(-1).push(i);x+=wd[i]+sp});if(br.length<3)break;hd+=15}
  const lb=br.map(r=>r.reduce((p,i)=>p+wd[i]+sp,-sp)),mx=Math.max(...lb),th=72,tg=br.length*th,q=keluar((T-a)/.2);c.save();c.globalAlpha=q;c.translate(W/2,y+(1-q)*14);
  c.shadowColor='rgba(40,16,6,.35)';c.shadowBlur=24;c.shadowOffsetY=8;petak(-mx/2-38,-tg/2-20,mx+76,tg+40,34);c.fillStyle=penuh?'rgba(58,29,18,.88)':KOKO;c.fill();c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
  br.forEach((r,j)=>{let X=-lb[j]/2;for(const i of r){const ak=T>=L[i][1]-.03&&T<(L[i+1]?L[i+1][1]-.03:9e9);teks(L[i][0],X,-tg/2+j*th+55,f,ak?EMAS:'#fff7ea');X+=wd[i]+sp}});c.restore()}}
function teduh(a,b){let g=c.createLinearGradient(0,0,0,820);g.addColorStop(0,`rgba(44,18,8,${a})`);g.addColorStop(1,'rgba(44,18,8,0)');c.fillStyle=g;c.fillRect(0,0,W,820);g=c.createLinearGradient(0,1150,0,H);g.addColorStop(0,'rgba(44,18,8,0)');g.addColorStop(1,`rgba(44,18,8,${b})`);c.fillStyle=g;c.fillRect(0,1150,W,770)}
function tengah(t){ // badan: latar krim + tingkap video
 c.fillStyle=KRIM;c.fillRect(0,0,W,H);let g=c.createRadialGradient(900,150,20,900,150,620);g.addColorStop(0,'rgba(242,184,84,.38)');g.addColorStop(1,'rgba(242,184,84,0)');c.fillStyle=g;c.fillRect(0,0,W,900);
 koko(985,120+6*Math.sin(t*1.3),34,.6,KARAMEL);koko(925,66+5*Math.sin(t*1.1+1),22,-.5,KOKO2);koko(1030,214+5*Math.sin(t+2),18,1.3,BATA);
 coklat(1640,t)}
function tingkap(t){const a=keluar((t-2.1)/.6),b=lembut((t-23.45)/.5),q=a*(1-b);return{q,x:lin(0,60,q),y:lin(0,430,q),w:lin(W,960,q),h:lin(H,1010,q),r:56*q}}
function semak(t){const s=new Set();KL.forEach((q,i)=>{if(t>=q[0]-.01&&t<=q[1]+.4)s.add(nomb(i,t))});return[...s]}
function akhir(t){const s=t-26.6;c.fillStyle=KRIM;c.fillRect(0,0,W,H);let g=c.createRadialGradient(540,760,60,540,760,820);g.addColorStop(0,'rgba(242,184,84,.55)');g.addColorStop(1,'rgba(242,184,84,0)');c.fillStyle=g;c.fillRect(0,0,W,1700);
 coklat(1560,t);c.textAlign='center';
 const a=keluar((s-.3)/.6);c.save();c.globalAlpha=a;teks('Coklat sedap,',540,212+(1-a)*40,'600 104px Fr',KOKO);teks('20g protein.',540,322+(1-a)*40,'600 104px Fr',BATA);c.restore();
 const b=anjal((s-.2)/.7),x=64,y=400,w=500,h=800;c.save();c.translate(x+w/2,y+h);c.scale(b,b);c.translate(-w/2,-h);c.shadowColor='rgba(70,30,10,.35)';c.shadowBlur=50;c.shadowOffsetY=20;petak(-12,-12,w+24,h+24,[262,262,46,46]);c.fillStyle='#fffaf0';c.fill();c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;petak(0,0,w,h,[250,250,36,36]);c.clip();klip(13,t,0,0,w,h);c.restore();
 [['20g protein','setiap hidangan'],['Koko sebenar','rasa coklat'],['Stevia','tanpa gula tambahan'],['15 hidangan','dalam satu pek']].forEach(([p,r],i)=>{const q=keluar((s-.65-i*.16)/.45),Y=500+i*178;c.save();c.globalAlpha=q;c.translate((1-q)*50,0);c.fillStyle=KARAMEL;c.beginPath();c.arc(640,Y+10,31,0,7);c.fill();c.strokeStyle='#fffaf0';c.lineWidth=8;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(626,Y+11);c.lineTo(636,Y+22);c.lineTo(655,Y-2);c.stroke();c.textAlign='left';teks(p,692,Y+6,'700 53px Ou',KOKO);teks(r,692,Y+54,'500 34px Ou','#7a4a33');c.restore()});
 const d=anjal((s-1.45)/.5),pl=1+.022*Math.sin((s-1.9)*5)*kl((s-1.9)*2);if(s>1.45){c.save();c.translate(540,1352);c.scale(d*pl,d*pl);c.shadowColor='rgba(120,40,15,.4)';c.shadowBlur=36;c.shadowOffsetY=14;petak(-400,-70,800,140,70);c.fillStyle=BATA;c.fill();c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;c.textAlign='center';teks('Dapatkan sekarang',0,23,'700 68px Ou','#fff7ea');c.restore()}
}
async function lukis(t){F.clear();await Promise.all(semak(t).map(async n=>F.set(n,await gambar(n))));c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(t<26.95){const R=tingkap(t);if(R.q>0)tengah(t);if(R.q>0&&R.q<1){/* tajuk tunggu tingkap */}
  let i=0;KL.forEach((q,j)=>{if(j<13&&t>=q[0])i=j});
  c.save();if(R.q>0){c.shadowColor='rgba(70,30,10,.35)';c.shadowBlur=46;c.shadowOffsetY=18;petak(R.x,R.y,R.w,R.h,R.r);c.fillStyle=KOKO;c.fill();c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;petak(R.x,R.y,R.w,R.h,R.r);c.clip()}
  const p=i&&i!==2?lembut((t-KL[i][0])/.34):1;if(p<1)klip(i-1,t,R.x,R.y-R.h*.25*p,R.w,R.h);c.save();if(p<1){petak(R.x,R.y+R.h*(1-p),R.w,R.h,0);c.clip()}klip(i,t,R.x,R.y+R.h*.35*(1-p),R.w,R.h);c.restore();
  if(R.q<1){c.globalAlpha=1-R.q;teduh(.72,.6);c.globalAlpha=1}
  const nt=keluar((t-9.2)/.4)*(1-kl((t-13.8)/.3));if(nt>0){c.globalAlpha=nt;c.textAlign='left';c.font='500 31px Ou';const s='Pengalaman sendiri. Hasil setiap orang berbeza.',w=c.measureText(s).width;petak(R.x+26,R.y+26,w+44,60,30);c.fillStyle='rgba(58,29,18,.72)';c.fill();teks(s,R.x+48,R.y+67,'500 31px Ou','#fff7ea');c.globalAlpha=1}
  c.restore();
  tajuk(t);
  if(t<2.5){const o=1-kl((t-1.95)/.3);c.save();c.textAlign='left';['Diet, tapi','tetap nak','coklat?'].forEach((s,j)=>{const q=1;c.globalAlpha=o;teks(s,70,292+j*146+(1-q)*50,'600 146px Fr',j==2?EMAS:'#fff7ea','rgba(40,16,6,.55)')});c.restore()}
  if(t>23.95){const q=anjal((t-23.95)/.35),o=1-kl((t-26.45)/.2);c.save();c.globalAlpha=kl((t-23.95)*8)*o;c.textAlign='center';c.translate(540,430);c.rotate(-.05);c.scale(q,q);teks('Padu!',0,60,'700 330px Cv',EMAS,'rgba(40,16,6,.6)');c.restore()}
  sari(t,R.q<.5,lin(1420,1440,R.q))}
 if(t>=26.3){const q=lembut((t-26.3)/.62);if(t<26.95)coklat(lin(H+80,-120,q),t);else{akhir(t);const r=lembut((t-26.95)/.55);if(r<1){c.save();c.beginPath();const y=lin(H+60,-60,r);c.restore();c.save();c.beginPath();c.rect(0,0,W,Math.max(0,y));c.clip();c.fillStyle=KOKO;c.fillRect(0,0,W,H);c.restore();if(y>0){c.save();c.translate(0,0);c.fillStyle=KOKO;c.beginPath();c.moveTo(0,y-60);for(let x=0;x<=W;x+=12)c.lineTo(x,y+30*Math.sin(x*.0062+t*1.1)+14*Math.sin(x*.0135));c.lineTo(W,y-60);c.fill();c.restore()}}}}
 c.save();c.globalCompositeOperation='overlay';const g=Math.floor(t*15);c.translate(-(g*83%256),-(g*47%256));c.fillStyle=c.createPattern(BIJI,'repeat');c.fillRect(0,0,W+256,H+256);c.restore()}
window.sedia=async bg=>{BG=bg;await Promise.all(['600 90px Fr','700 54px Ou','500 31px Ou','700 300px Cv'].map(f=>document.fonts.load(f,'Aa')));return TAMAT};
