// Asas lukisan gaya anime: lengkung licin, garis meruncing, teduhan cel, lapisan watak dengan cahaya tepi.
export const PI=Math.PI,W=1920,H=1080,S=Math.sin,C=Math.cos;
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const eo=k=>1-(1-clamp(k))**3,ei=k=>clamp(k)**3,back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2},pop=(t,a,d=.32)=>t<a?0:back((t-a)/d);
export const rnd=(i,s=0)=>{const x=S(i*127.1+s*311.7+17.3)*43758.5453;return x-Math.floor(x)};
export const G={g:null};export const pakai=x=>{G.g=x};
export const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export const camp=(a,b,k)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(mix(v,B[i],k)).toString(16).padStart(2,'0')).join('')};
export const rg=(c,a)=>`rgba(${hex(c).join(',')},${a})`;
// laluan licin (Catmull-Rom) sebagai Path2D
export function sp(p,cl=false,k=6){const q=new Path2D,n=p.length,at=i=>cl?p[(i+n)%n]:p[clamp(i,0,n-1)];q.moveTo(p[0][0],p[0][1]);for(let i=0;i<(cl?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);q.bezierCurveTo(b[0]+(c[0]-a[0])/k,b[1]+(c[1]-a[1])/k,c[0]-(d[0]-b[0])/k,c[1]-(d[1]-b[1])/k,c[0],c[1])}if(cl)q.closePath();return q}
export const pl=(p,cl=true)=>{const q=new Path2D;p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));if(cl)q.closePath();return q};
export const elp=(x,y,a,b=a,r=0)=>{const q=new Path2D;q.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);return q};
export const isi=(q,c)=>{G.g.fillStyle=c;G.g.fill(q)};
export const gs=(q,w,c)=>{const g=G.g;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(q)};
export const di=(x,y,s,r,fn)=>{const g=G.g,[a,b]=Array.isArray(s)?s:[s,s];if(!a||!b)return;g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(a,b);fn();g.restore()};
export const al=(a,fn,op)=>{const g=G.g;if(a<=0)return;g.save();g.globalAlpha*=a;if(op)g.globalCompositeOperation=op;fn();g.restore()};
// titik-titik licin sepanjang lengkung
export function licin(p,n=6){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3)))}}o.push(p[p.length-1]);return o}
// paip: poligon tebal berubah-ubah di sepanjang laluan. w = fungsi(0..1) atau [w0,w1]
export function paip(p,w,n=6,bulat=true){const q=licin(p,n),m=q.length,f=typeof w==='function'?w:u=>mix(w[0],w[1],u),A=[],B=[];for(let i=0;i<m;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,r=f(i/(m-1))/2;A.push([q[i][0]+nx*r,q[i][1]+ny*r]);B.push([q[i][0]-nx*r,q[i][1]-ny*r])}
 const o=new Path2D;A.forEach((a,i)=>i?o.lineTo(...a):o.moveTo(...a));if(bulat){const e=q[m-1],r=f(1)/2,t=Math.atan2(A[m-1][1]-e[1],A[m-1][0]-e[0]);o.arc(e[0],e[1],Math.max(.01,r),t,t-PI,true)}B.reverse().forEach(b=>o.lineTo(...b));if(bulat){const e=q[0],r=f(0)/2,t=Math.atan2(B[m-1][1]-e[1],B[m-1][0]-e[0]);o.arc(e[0],e[1],Math.max(.01,r),t,t-PI,true)}o.closePath();return o}
// garis pena meruncing dua hujung
export const tl=(p,w,c,a=0,b=0,n=5)=>isi(paip(p,u=>w*Math.max(.12,S(PI*clamp(mix(a?.5:0,b?.5:1,u)))**.7),n,false),c);
// teduhan cel: isi asas + bayang bertepi tajam pada bahagian yang tidak dilindungi salinan teralih (dx,dy)
export function cel(q,base,sh,dx,dy,lw=0,lc='#3b2430',U=0){const g=G.g;if(U&&lw)gs(q,lw*2,lc);if(sh){isi(q,sh);g.save();g.clip(q);g.translate(dx,dy);isi(q,base);g.restore()}else isi(q,base);if(lw&&!U)gs(q,lw,lc)}
export const lin=(x0,y0,x1,y1,...st)=>{const q=G.g.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>Array.isArray(c)?q.addColorStop(c[0],c[1]):q.addColorStop(i/(st.length-1),c));return q};
export const rad=(x,y,r0,r1,...st)=>{const q=G.g.createRadialGradient(x,y,r0,x,y,Math.max(r0+.01,r1));st.forEach((c,i)=>Array.isArray(c)?q.addColorStop(c[0],c[1]):q.addColorStop(i/(st.length-1),c));return q};
export const kotak=(c,x=0,y=0,w=W,h=H)=>{G.g.fillStyle=c;G.g.fillRect(x,y,w,h)};
const kv=(w=W,h=H)=>{const q=document.createElement('canvas');q.width=w;q.height=h;return q};export{kv};
// ---------- lapisan watak: lukis di kanvas sendiri, kemudian warna suasana + cahaya tepi ----------
const L1=kv(),L2=kv(),l1=L1.getContext('2d',{willReadFrequently:true}),l2=L2.getContext('2d',{willReadFrequently:true});
export function lapis(fn,{mul,rim,rd=[-7,5],ra=1,grad,add,al:A=1,glow}={}){const g=G.g,m=g.getTransform();l1.setTransform(1,0,0,1,0,0);l1.globalAlpha=1;l1.globalCompositeOperation='source-over';l1.clearRect(0,0,W,H);l1.setTransform(m);G.g=l1;fn();l1.setTransform(1,0,0,1,0,0);
 const warna=(c,op,a=1)=>{l2.globalCompositeOperation='copy';l2.globalAlpha=1;l2.drawImage(L1,0,0);l2.globalCompositeOperation='source-in';G.g=l2;l2.fillStyle=typeof c==='function'?c():c;l2.fillRect(0,0,W,H);l1.globalCompositeOperation=op;l1.globalAlpha=a;l1.drawImage(L2,0,0);l1.globalAlpha=1;l1.globalCompositeOperation='source-over'};
 if(mul)warna(mul,'multiply');if(grad)warna(grad,'multiply');if(add)warna(add,'screen');
 if(rim){l2.globalCompositeOperation='copy';l2.drawImage(L1,0,0);l2.globalCompositeOperation='source-in';l2.fillStyle=rim;l2.fillRect(0,0,W,H);l2.globalCompositeOperation='destination-out';l2.drawImage(L1,rd[0],rd[1]);l2.drawImage(L1,rd[0]*.4,rd[1]*.4);l2.globalCompositeOperation='source-over';{const[a,b]=rd.map(v=>Math.ceil(Math.abs(v))+1);if(rd[0])l2.clearRect(rd[0]>0?0:W-a,0,a,H);if(rd[1])l2.clearRect(0,rd[1]>0?0:H-b,W,b)}l1.globalCompositeOperation='screen';l1.globalAlpha=ra;l1.drawImage(L2,0,0);l1.globalAlpha=1;l1.globalCompositeOperation='source-over'}
 G.g=g;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=A;if(glow){g.shadowColor=glow;g.shadowBlur=40}g.drawImage(L1,0,0);g.restore()}
