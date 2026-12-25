// Enjin doodle: garisan pen bergetar (7 lukisan sesaat), isian krayon, kesan melukis sendiri
export const PI=Math.PI,W=1920,H=1080,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
export const back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)},pop=(t,a,d=.45)=>t<a?0:back((t-a)/d);
export const rnd=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7+.5)*43758.5453;return x-Math.floor(x)};
export const D={g:null,t:0,f:0,n:0,ink:'#3a3150',kapur:false,kd:null,ki:0,kN:1,tip:null};
export function mula(g,t,kapur=false){D.g=g;D.t=t;D.f=Math.floor(t*7)%64;D.n=0;D.kapur=kapur;D.ink=kapur?'#fffdf2':'#3a3150';D.kd=null;D.tip=null}
const pc={};
export function kry(c){ // corak krayon
 const k=c+(D.kapur?'k':'');if(pc[k])return pc[k];const q=document.createElement('canvas');q.width=q.height=320;const x=q.getContext('2d');x.fillStyle=c;x.fillRect(0,0,320,320);x.globalAlpha=1;x.lineCap='round';
 for(let i=0;i<520;i++){const a=rnd(i,1)*400-40,b=rnd(i,2)*400-40,l=30+rnd(i,3)*70,h=i%3;x.strokeStyle=h?`rgba(255,255,255,${.05+.13*rnd(i,4)})`:`rgba(60,20,70,${.02+.05*rnd(i,5)})`;x.lineWidth=1.5+rnd(i,6)*4;for(const[ox,oy]of[[0,0],[320,0],[0,320],[-320,0],[0,-320]]){x.beginPath();x.moveTo(a+ox,b+oy);x.lineTo(a+l+ox,b-l*.75+oy);x.stroke()}}
 if(D.kapur)for(let i=0;i<900;i++){x.fillStyle=`rgba(47,93,84,${.18+.3*rnd(i,7)})`;x.fillRect(rnd(i,8)*320,rnd(i,9)*320,1+rnd(i,10)*3,1+rnd(i,11)*2)}else for(let i=0;i<1500;i++){x.fillStyle=`rgba(255,255,255,${.12+.25*rnd(i,7)})`;x.fillRect(rnd(i,8)*320,rnd(i,9)*320,1+rnd(i,10)*2.4,1+rnd(i,11)*1.6)}
 return pc[k]=D.g.createPattern(q,'repeat')}
function licin(p,cl,sharp){const o=[],n=p.length,m=cl?n:n-1;if(n===2||sharp){for(let i=0;i<m;i++){const a=p[i],b=p[(i+1)%n],s=Math.max(1,Math.min(30,Math.hypot(b[0]-a[0],b[1]-a[1])/14|0));for(let j=0;j<s;j++)o.push([mix(a[0],b[0],j/s),mix(a[1],b[1],j/s)])}}
 else for(let i=0;i<m;i++){const a=cl?p[(i-1+n)%n]:p[Math.max(0,i-1)],b=p[i],c=p[(i+1)%n],d=cl?p[(i+2)%n]:p[Math.min(n-1,i+2)],s=Math.max(3,Math.min(26,Math.hypot(c[0]-b[0],c[1]-b[1])/8|0));for(let j=0;j<s;j++){const u=j/s,u2=u*u,u3=u2*u;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u2+(3*b[q]-a[q]-3*c[q]+d[q])*u3)))}}
 o.push(cl?o[0].slice():p[n-1].slice());return o}
function getar(P,sd,A,cl){const f=D.f,a=rnd(sd,f)*6.3,b=rnd(sd,f+70)*6.3,c=rnd(sd,f+140)*6.3,d=rnd(sd,f+210)*6.3,o=[];let s=0,L=0;if(cl)for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const k1=cl?Math.max(1,Math.round(L/210))*2*PI/L:.03,k2=cl?Math.max(2,Math.round(L/85))*2*PI/L:.073;for(let i=0;i<P.length;i++){if(i)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);o.push([P[i][0]+A*(Math.sin(s*k1+a)+.5*Math.sin(s*k2+b)),P[i][1]+A*(Math.sin(s*k1+c)+.5*Math.sin(s*k2+d))])}return o}
const jejak=(P,k=1)=>{const g=D.g,m=k>=1?P.length:Math.max(1,Math.floor(P.length*k));g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<m;i++)g.lineTo(P[i][0],P[i][1]);return P[m-1]};
function maju(){if(D.kd===null)return 1;const ov=7,i=D.ki++;return clamp((D.kd*(D.kN+ov)-i)/ov)}
// garisan/bentuk. f=warna isi, w=tebal, c=warna garis, cl=tertutup, tajam=bucu tajam
export function ln(p,o={}){const g=D.g,{w=7,c=D.ink,f=null,cl=!!f,tajam=false,j=1,a=1}=o,sd=D.n++,k=maju();if(k<=0)return;let P=licin(p,cl,tajam);P=getar(P,sd,1.7*j,cl);g.save();g.lineCap=g.lineJoin='round';
 if(f){g.globalAlpha=(o.fa??1)*ss(.75,1,k)*a;g.translate(2.5,2);jejak(P);g.fillStyle=kry(f);g.fill();g.translate(-2.5,-2)}
 if(w>0){g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;const e=jejak(P,k);g.stroke();if(k<1&&k>.01){const m=g.getTransform();D.tip=[m.a*e[0]+m.c*e[1]+m.e,m.b*e[0]+m.d*e[1]+m.f]}if(w>4&&k>=1&&!o.satu){g.globalAlpha=a*.55;g.lineWidth=w*.45;jejak(P.map((q,i)=>[q[0]+1.9*Math.sin(i*.31+sd),q[1]+1.9*Math.cos(i*.27+sd)]));g.stroke()}}g.restore()}
export const el=(x,y,rx,ry,o={})=>{const n=12,r=o.r||0,p=[];for(let i=0;i<n;i++){const a=-1.9+i/n*2*PI,u=Math.cos(a)*rx,v=Math.sin(a)*ry;p.push([x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r)])}ln(p,{cl:true,...o})};
export function dot(x,y,rx,ry=rx,c=D.ink,a=1){const k=maju();if(k<=0)return;const g=D.g;g.save();g.globalAlpha*=a*k;g.fillStyle=c;g.beginPath();g.ellipse(x+.7*Math.sin(D.f*2.1+x),y+.7*Math.cos(D.f*1.7+y),rx,ry,0,0,7);g.fill();g.restore()}
// anggota badan: tiub berwarna bergaris luar
export function limb(p,w,c,o={}){const g=D.g,sd=D.n++,k=maju();if(k<=0)return;const P=getar(licin(p,false),sd,1.2,false),lw=o.lw??6.5;g.save();g.lineCap=o.cap||'round';g.lineJoin='round';jejak(P,k);g.strokeStyle=D.ink;g.lineWidth=w+lw*2;g.stroke();g.strokeStyle=kry(c);g.lineWidth=w;g.stroke();g.restore()}
export function di(x,y,s,r,fn){const g=D.g;g.save();g.translate(x,y);if(r)g.rotate(r);Array.isArray(s)?g.scale(s[0],s[1]):g.scale(s,s);const v=fn();g.restore();return v}
// melukis sendiri: k 0..1
const kira={};
export function lukisSendiri(k,kunci,fn){if(k>=1)return fn();if(k<=0)return;const g=D.g,n0=D.n;if(!kira[kunci]){g.save();g.globalAlpha=0;D.kd=0;D.ki=0;D.kN=1;fn();kira[kunci]=D.ki;D.n=n0;g.restore()}D.kd=k;D.ki=0;D.kN=kira[kunci];const v=fn();D.kd=null;return v}
export function tulis(s,x,y,z,o={}){const g=D.g;g.save();g.font=`${o.b??700} ${z}px Mali`;g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';if(o.ol){g.strokeStyle=o.ol;g.lineWidth=o.lw??z*.2;g.strokeText(s,x,y)}g.fillStyle=o.c||D.ink;g.fillText(s,x,y);g.restore()}
// tajuk huruf demi huruf berwarna, melompat
export function tajuk(s,x,y,z,t,a,o={}){const g=D.g,C=o.w||['#ff6b81','#ff9f43','#ffd32a','#4cd137','#38b6ff','#a55eea'];g.save();g.font=`700 ${z}px Mali`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const ws=[...s].map(c=>g.measureText(c).width+(o.sp??z*.04)),tw=ws.reduce((p,q)=>p+q,0);let X=x-tw/2,n=0;[...s].forEach((c,i)=>{const k=pop(t,a+i*(o.d??.05),.4);if(c!==' '&&k>.02){g.save();const l=o.diam?0:Math.max(0,Math.sin(t*5-i*.55));g.translate(X+ws[i]/2,y-l*z*.07);g.rotate((rnd(i,3)-.5)*.14+.02*Math.sin(D.f*1.9+i));g.scale(k,k);g.strokeStyle=D.kapur?'rgba(20,50,45,.9)':'#fff';g.lineWidth=z*.36;g.strokeText(c,0,0);g.strokeStyle=o.ol||D.ink;g.lineWidth=z*.2;g.strokeText(c,0,0);g.fillStyle=kry(C[n%C.length]);g.fillText(c,0,0);g.restore();n++}X+=ws[i]});g.restore()}
