// Kedudukan kawasan haiwan, haiwan dan kamera di dalam zoo. Data sahaja (tiada import) supaya boleh dibaca oleh adegan 3D dan juga oleh apl.mjs untuk butang sentuh.
// c: pusat kawasan [x,z]. P: haiwan [x,z,ry,y] daripada pusat, mengikut turutan kiraan. s: skala. tb: tinggi lencana di atas haiwan (dx, dz jika perlu). kam: [x,y,z, x,y,z, fov] daripada pusat. bt: jejari butang sentuh
export const TEMPAT={
 si:{c:[-13,-5],s:1.0,P:[[-3.7,.9,.22,0],[0,-.9,0,.80],[3.7,.9,-.22,0]],tb:3.42,tg:1.25,bt:1.35,kam:[0,3.3,14.2,0,2.05,-.6,34]},
 zi:{c:[-12,-20],s:.95,P:[[-3.9,.4,.62,0],[0,-.8,.42,0],[3.9,.4,-.55,0]],tb:6.35,tg:3.6,bt:1.6,kam:[0,4.2,17.6,0,3.35,0,34]},
 ga:{c:[2,-20],s:1.05,P:[[-5.7,.6,.28,0],[-1.95,-.9,.10,0],[1.95,-.9,-.10,0],[5.7,.6,-.28,0]],tb:4.45,tg:1.9,bt:1.75,kam:[0,4.2,18.2,0,2.35,0,34]},
 mo:{c:[13,-5],s:1.15,P:[[-4.6,1.1,.20,.62],[-2.35,-.6,.05,'duduk'],[0,-.6,0,'gantung'],[2.35,-.6,-.05,'duduk'],[4.6,1.1,-.20,0]],tb:2.72,tg:.8,bt:1.0,kam:[0,3.4,14.6,0,2.35,0,34]},
 it:{c:[-7.6,6.6],s:1.25,P:[[-4.0,.2,.75,-.17],[-2.0,-1.25,.45,-.17],[0,.55,.60,-.17],[2.0,-1.25,-.45,-.17],[4.0,.2,-.70,-.17]],tb:2.55,tg:1.0,bt:1.15,kam:[0,4.0,12.8,0,1.05,-.3,34]},
 an:{c:[7.6,6.6],s:.92,P:[[-3.75,.1,.70,-.13],[-2.30,-1.2,.45,-.13],[-.80,.65,.60,-.13],[.80,-1.2,-.40,-.13],[2.30,.65,-.60,-.13],[3.75,-.35,-.70,-.13]],tb:1.98,tg:.78,bt:.95,kam:[0,3.8,11.6,0,.85,-.3,34]},
 ze:{c:[16,-20],s:1.0,P:[[-6.0,.9,.48,0],[-3.7,-.9,.36,0],[-1.25,.9,.26,0],[1.25,-.9,-.26,0],[3.7,.9,-.36,0],[6.0,-.9,-.48,0]],tb:3.95,tg:1.7,bt:1.25,kam:[0,4.1,18.6,0,2.05,0,34]}};
export const SUSUN=['si','zi','ga','mo','it','an','ze'],BIL=Object.fromEntries(SUSUN.map(k=>[k,TEMPAT[k].P.length]));
export const PALANG=3.05;   // tinggi palang monyet
// kedudukan dunia haiwan ke-i dan kamera kawasan k
export const letakH=(k,i)=>{const q=TEMPAT[k],p=q.P[i];return[q.c[0]+p[0],typeof p[3]==='number'?p[3]:PALANG,q.c[1]+p[1],p[2]]};
export const kamera=k=>{const q=TEMPAT[k],m=q.kam;return[q.c[0]+m[0],m[1],q.c[1]+m[2],q.c[0]+m[3],m[4],q.c[1]+m[5],m[6]]};
// unjuran titik ke peratus pentas 16:9; pulangan ketiga ialah peratus lebar bagi 1 unit
export const unjur=(K,x,y,z)=>{const s=(a,b)=>a.map((q,i)=>q-b[i]),d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],n=a=>{const l=Math.hypot(...a);return a.map(q=>q/l)},X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],e=K.slice(0,3),f=n(s(K.slice(3,6),e)),r=n(X(f,[0,1,0])),u=X(r,f),v=s([x,y,z],e),w=d(v,f),h=Math.tan(K[6]*Math.PI/360)*w,W=h*16/9;return[50+d(v,r)/W*50,50-d(v,u)/h*50,50/W]};
// butang sentuh dan lencana di atas klip latar (peratus pentas): [x,y,jejari%, lencanaX,lencanaY]
export const titikS=k=>{const q=TEMPAT[k],K=kamera(k);return q.P.map((p,i)=>{const[x,y,z]=letakH(k,i),m=p[3],b=m==='gantung',d=m==='duduk',L=k==='zi'?Math.sin(p[2])*1.25:0,a=unjur(K,x+L*.3,b?PALANG-1.35:d?y+.95:y+q.tg,z),c=unjur(K,x+(b?1.0:d?1.12:L),b?1.95:d?y+1.45:y+q.tb,z+.35);return[a[0],a[1],q.bt*a[2],c[0],c[1]].map(v=>+v.toFixed(2))})};
