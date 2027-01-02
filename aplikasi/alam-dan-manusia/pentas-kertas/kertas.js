// Enjin "potongan kertas": setiap bentuk ialah kepingan kertas bertekstur, bertepi cerah dan berbayang.
const X0=document.getElementById('k'),TAU=Math.PI*2,S=Math.sin,C=Math.cos;let c=null,M,TQ=0;
const had=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lin=(a,b,u)=>a+(b-a)*u,lembut=u=>{u=had(u);return u*u*(3-2*u)},lantun=u=>{u=had(u);return u==0?0:u==1?1:1+Math.pow(2,-9*u)*S((u*9-.75)*TAU/3)},rawak=n=>{const x=S(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const u=(t,a,d=.5)=>lembut((t-a)/d),pop=(t,a,d=.75)=>lantun((t-a)/d);
const P2=p=>typeof p=='string'?new Path2D(p):p,el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,TAU);return p},rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p},gab=(...L)=>{const p=new Path2D();L.forEach(q=>p.addPath(P2(q)));return p};
const DK='#4a3436',WN={krim:'#fbf0dd',putih:'#fffaf0',karang:'#ef7f64',merah:'#d9574c',kuning:'#f4bd56',jingga:'#f0984f',hijau:'#7fae82',tua:'#3f7f76',lumut:'#a9c48d',biru:'#8fc5d6',langit:'#cfe8ea',nila:'#2f5563',merjam:'#f4b9ab',ungu:'#a68bbd',coklat:'#a8704a',kayu:'#c9905f'};
function campur(f,g,k){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),a=h(f),b=h(g);return'#'+a.map((v,i)=>Math.round(lin(v,b[i],k)).toString(16).padStart(2,'0')).join('')}
const cerah=(f,k)=>campur(f,'#ffffff',k),gelap=(f,k)=>campur(f,'#3a2030',k);
// jubin tekstur: bintik halus + serat kertas
const TKS=(()=>{const k=document.createElement('canvas');k.width=k.height=512;const g=k.getContext('2d'),d=g.createImageData(512,512);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<d.data.length;i+=4){const v=r(),w=v>.5;d.data[i]=w?255:70;d.data[i+1]=w?252:40;d.data[i+2]=w?240:50;d.data[i+3]=Math.abs(v-.5)*(w?52:34)}g.putImageData(d,0,0);for(let i=0;i<420;i++){const x=r()*512,y=r()*512,a=r()*TAU,l=5+r()*16;g.strokeStyle=r()>.45?'rgba(255,255,250,.17)':'rgba(90,50,50,.08)';g.lineWidth=.7+r()*.7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+C(a)*l*.5+r()*4,y+S(a)*l*.5+r()*4,x+C(a)*l,y+S(a)*l);g.stroke()}return k})();
/* Gunting satu kepingan ke konteks g. o: d kedalaman bayang, r 'evenodd', teduh 0..1, tepi 0..1, px skala piksel */
function gunting(g,p,f,o={}){p=P2(p);const r=o.r||'nonzero',d=o.d??5,m=g.getTransform(),px=Math.hypot(m.a,m.b);
 if(d>0){for(const[a,b,k]of[[.2,.8,.5],[.26,2.6,1.25]]){g.save();g.shadowColor=`rgba(66,34,40,${a})`;g.shadowBlur=d*b*px;g.shadowOffsetX=d*.45*k*px;g.shadowOffsetY=d*.8*k*px;g.fillStyle=f;g.fill(p,r);g.restore()}}
 g.fillStyle=typeof f=='string'&&f[0]=='#'?cerah(f,o.tepi??(parseInt(f.slice(1,3),16)<90?.22:.45)):f;g.fill(p,r);g.save();g.clip(p,r);g.save();g.translate(1.3,1.9);g.fillStyle=f;g.fill(p,r);g.restore();
 if(o.corak)o.corak(g);
 g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=TKS_(g);g.globalAlpha=o.serat??1;const w=g.canvas.width,h=g.canvas.height;g.fillRect(0,0,w,h);g.restore();g.restore()}
const _pt=new Map();function TKS_(g){let p=_pt.get(g);if(!p){p=g.createPattern(TKS,'repeat');_pt.set(g,p)}return p}
// Lembaran (sprite) tersimpan dengan bayang sendiri
const LB=new Map();
function lembar(id,[x,y,w,h],f,o={}){let q=LB.get(id);if(q)return q;const s=o.s||2,k=document.createElement('canvas');k.width=Math.ceil(w*s);k.height=Math.ceil(h*s);const g=k.getContext('2d');g.scale(s,s);g.translate(-x,-y);f(g);_pt.delete(g);
 const b=o.b??7,pd=b*3,z=Math.min(1,.5*s),sk=document.createElement('canvas');sk.width=Math.ceil((w+pd*2)*z);sk.height=Math.ceil((h+pd*2)*z);const sg=sk.getContext('2d');sg.filter=`blur(${b*z*.62}px)`;sg.drawImage(k,pd*z,pd*z,w*z,h*z);sg.filter='none';sg.globalCompositeOperation='source-in';sg.fillStyle='#45222c';sg.fillRect(0,0,sk.width,sk.height);
 q={k,sk,x,y,w,h,pd,b};LB.set(id,q);return q}
// Letak lembaran pada asal semasa. Bayang sentiasa jatuh ke kanan bawah skrin.
function letak(q,o={}){const m=c.getTransform(),d=(o.d??q.b)*Math.hypot(m.a,m.b);if(d>0){const a=c.globalAlpha;c.globalAlpha=a*(o.ab??.42);c.setTransform(m.a,m.b,m.c,m.d,m.e+d*.55,m.f+d*.95);c.drawImage(q.sk,q.x-q.pd,q.y-q.pd,q.w+q.pd*2,q.h+q.pd*2);c.setTransform(m);c.globalAlpha=a}c.drawImage(q.k,q.x,q.y,q.w,q.h)}
// Kepingan ringkas: bentuk p dalam kotak bx, tersimpan
const keping=(id,bx,p,f,o={})=>lembar(id,bx,g=>gunting(g,p,f,{d:0,...o}),o);
function di(x,y,f,o={}){const s=o.s??1;if(Math.abs(s)<.003)return;c.save();c.translate(x,y);if(o.r)c.rotate(o.r);c.scale(s*(o.sx??1),s*(o.sy??1));f();c.restore()}
const pudar=(a,f)=>{if(a<=.004)return;const q=c.globalAlpha;c.globalAlpha=q*Math.min(1,a);f();c.globalAlpha=q};
const isi=(p,f)=>{c.fillStyle=f;c.fill(P2(p))},garis=(p,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(P2(p))};
// segi tiga mengikut arah jam supaya bercantum dengan bentuk lain tanpa lubang
const seg3=(a,b,d)=>{const k=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);return`M${a}L${k>0?b:d}L${k>0?d:b}Z`};
// Teks
const fon=(s,w=700)=>`${w} ${s}px Baloo`;
function tx(g,t,x,y,s,f=DK,o={}){g.font=fon(s,o.w);g.textAlign=o.al||'center';g.textBaseline='middle';g.fillStyle=f;g.fillText(t,x,y+s*.06)}
const lebar=(t,s,w)=>{c.font=fon(s,w);return c.measureText(t).width};
function pecah(t,s,W,w){const L=[];let q='';for(const k of t.split(' ')){const z=q?q+' '+k:k;if(q&&lebar(z,s,w)>W){L.push(q);q=k}else q=z}L.push(q);return L}
// Huruf gunting: setiap huruf sekeping kertas
function hurufK(ch,s,f){return lembar(`h${ch}${s}${f}`,[-s*.62,-s*.75,s*1.24,s*1.5],g=>{g.lineJoin='round';g.font=fon(s,800);g.textAlign='center';g.textBaseline='middle';g.lineWidth=s*.17;g.strokeStyle='#fffaf0';g.strokeText(ch,0,s*.06);g.fillStyle=f;g.fillText(ch,0,s*.06);g.globalCompositeOperation='source-atop';g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=TKS_(g);g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore()},{b:s*.07})}
function tajuk(t,x,y,s,W,t0,sela=.05,o={}){const w=[...t].map(h=>h==' '?s*.3:lebar(h,s,800)+s*.035),L=w.reduce((a,b)=>a+b,0);let X=x-L/2;[...t].forEach((h,i)=>{const q=o.siap?1:pop(TQ,t0+i*sela,.7);if(h!=' '&&q>0)di(X+w[i]/2,y+(1-q)*-60+S(TQ*1.6+i)*s*.012,()=>letak(hurufK(h,s,W[i%W.length])),{s:q,r:(rawak(i+3)-.5)*.13+S(TQ*1.3+i*2)*.012});X+=w[i]})}
// Jalur/kad teks
function kadTeks(id,t,s,f,ft,o={}){const w=lebar(t,s,o.w||700)+(o.px??s*1.1),h=s*(o.ph??1.55);return lembar('kt'+id+t+s+f,[-w/2-6,-h/2-6,w+12,h+12],g=>{const p=o.pita?pitaP(w,h):rr(-w/2,-h/2,w,h,o.r??h*.28);gunting(g,p,f,{d:0});tx(g,t,0,0,s,ft,{w:o.w||700})},{b:o.b??6})}
const pitaP=(w,h)=>{const p=new Path2D(),n=5;p.moveTo(-w/2,-h/2);p.lineTo(w/2,-h/2);for(let i=1;i<=n;i++)p.lineTo(w/2-(i%2?h*.12:0),-h/2+i*h/n);p.lineTo(-w/2,h/2);for(let i=n-1;i>=0;i--)p.lineTo(-w/2+(i%2?h*.12:0),-h/2+i*h/n);p.closePath();return p};
// Bentuk kecil
const hatiP=(r)=>`M0 ${r}C${-r*1.75} ${-r*.1} ${-r} ${-r*1.25} 0 ${-r*.38}C${r} ${-r*1.25} ${r*1.75} ${-r*.1} 0 ${r}Z`;
const hati=(r,f)=>lembar(`ht${r}${f}`,[-r*1.5,-r*1.2,r*3,r*2.5],g=>{gunting(g,hatiP(r),f,{d:0});gunting(g,hatiP(r*.66),cerah(f,.18),{d:r*.07})},{b:Math.max(3,r*.12)});
const daunP='M0 -30C22 -22 24 12 0 30C-24 12 -22 -22 0 -30Z',daun=f=>lembar('dn'+f,[-26,-34,52,68],g=>{gunting(g,daunP,f,{d:0});g.strokeStyle=gelap(f,.22);g.lineWidth=2;g.beginPath();g.moveTo(0,-22);g.lineTo(0,24);g.stroke()},{b:3});
function bunga(f,f2='#f4bd56'){return lembar('bg'+f,[-44,-44,88,88],g=>{for(let i=0;i<6;i++){const a=i*TAU/6;gunting(g,el(C(a)*21,S(a)*21,17,15,a),i%2?f:cerah(f,.14),{d:1.6})}gunting(g,el(0,0,12),f2,{d:2.5})},{b:4})}
const tali=(x,y0,y1,f='#8a6a5a')=>{c.strokeStyle=f;c.lineWidth=2.4;c.globalAlpha*=.75;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.globalAlpha/=.75};
// Lubang organik berlapis (kotak bayang) untuk bingkai, latar kuiz dan peralihan
function lubangP(cx,cy,rx,ry,n,fasa=0,W=1920,H=1080){const p=new Path2D();p.rect(-260,-260,W+520,H+520);const N=96;for(let i=0;i<=N;i++){const a=-i/N*TAU,k=1+.055*S(a*3+n*2.1+fasa)+.04*S(a*5-n*1.3+fasa*.7)+.025*S(a*8+n*3.7),x=cx+C(a)*rx*k,y=cy+S(a)*ry*k;i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath();return p}
const gua=(id,F,o={})=>lembar('gua'+id,[0,0,1920,1080],g=>{g.fillStyle=F[F.length-1];g.fillRect(0,0,1920,1080);g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=TKS_(g);g.fillRect(0,0,1920,1080);g.restore();for(let i=F.length-2;i>=0;i--){const k=1-i*(o.k||.105);gunting(g,lubangP(960,(o.y||520),(o.rx||1010)*k,(o.ry||590)*k,i+(o.n||0)),F[i],{d:13,r:'evenodd'})}},{s:1,b:1});
function peralihan(q,F){if(q<=0||q>=1)return;/* 0..1: tutup hingga .5, buka selepasnya */for(let i=F.length-1;i>=0;i--){const e=q<.5?lembut((q*2-(F.length-1-i)*.1)/.7):1-lembut((q*2-1-i*.1)/.7),k=1-e;if(e<=0)continue;if(k<.01){c.fillStyle=F[i];c.fillRect(0,0,1920,1080);c.save();c.fillStyle=TKS_(c);c.fillRect(0,0,1920,1080);c.restore()}else gunting(c,lubangP(960,540,1300*k,900*k,i*1.7,q*3),F[i],{d:12,r:'evenodd'})}}
