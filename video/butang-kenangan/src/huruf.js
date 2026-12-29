// Huruf berangkai: laluan strok (dijejak daripada bentuk dan turutan anak panah buku teks) -> SVG, kanvas dan kedudukan mata pensel.
// Unit: 100 = satu ruang garisan. y=0 merah atas, 100 biru, 200 biru (tapak huruf), 300 merah bawah.
import H from './huruf.json';
// perkataan bersambung "ibu": ekor i disambung terus ke b dan u dalam satu gerakan; titik i ditulis akhir sekali
{const g=(c,dx)=>H[c][0].p.map(q=>[q[0]+dx,q[1]]),i=g('i',0),b0=H.b[0].p,n=b0.findIndex(q=>q[1]<i.at(-1)[1]-5),b=g('b',i.at(-1)[0]-b0[n][0]+4).slice(n),u=g('u',b.at(-1)[0]-H.u[0].p[0][0]+7);H.ibu=[{p:[...i,...b,...u]},{titik:H.i[1].titik}]}
const N=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),ANGKAT=1.1,TITIK=.35;
const C={};
export function info(c){if(C[c])return C[c];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const S=H[c].map(k=>{const p=k.titik?[k.titik]:k.p,cum=[0];for(let i=1;i<p.length;i++)cum.push(cum[i-1]+N(p[i],p[i-1]));p.forEach(q=>{x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});const len=cum.at(-1);return{p,cum,len,titik:!!k.titik,w:k.titik?TITIK:len/100,d:k.titik?`M${p[0]}L${p[0][0]+.1} ${p[0][1]}`:'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'),segmen:Object.entries(k.s||{}).map(([n,i])=>({n:+n,i:+i}))}});
 let W=0;S.forEach((s,i)=>{if(i)W+=ANGKAT;s.a=W;W+=s.w;s.z=W});return C[c]={S,W,x0,x1,y0,y1,cx:(x0+x1)/2,lebar:x1-x0}}
const titikDi=(s,L)=>{if(s.p.length<2)return s.p[0];let i=1;while(i<s.cum.length-1&&s.cum[i]<L)i++;const a=s.cum[i-1],k=Math.min(1,Math.max(0,(L-a)/(s.cum[i]-a||1))),p=s.p[i-1],q=s.p[i];return[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]};
// keadaan pensel pada kemajuan u (0..1): kedudukan, tinggi angkat dan bahagian strok yang siap
export function pensel(c,u){const I=info(c),w=Math.min(1,Math.max(0,u))*I.W;let x=0,y=0,h=0;const siap=I.S.map(s=>s.titik?(w>=s.a+TITIK*.3?1:0):Math.min(1,Math.max(0,(w-s.a)/s.w)));
 for(let i=0;i<I.S.length;i++){const s=I.S[i];if(i&&w<s.a){const e=(w-s.a+ANGKAT)/ANGKAT,k=e*e*(3-2*e),a=I.S[i-1].p.at(-1),b=s.p[0];return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,h:Math.sin(Math.PI*e),siap,i}}if(w<=s.z||i===I.S.length-1){[x,y]=titikDi(s,siap[i]*s.len);return{x,y,h,siap,i}}}}
// lukis strok yang siap pada konteks kanvas (transform sudah ditetapkan)
export function lukisHuruf(g,c,u,{warna='#1f3fb5',tebal=9}={}){const I=info(c),P=pensel(c,u);g.strokeStyle=g.fillStyle=warna;g.lineWidth=tebal;g.lineCap=g.lineJoin='round';I.S.forEach((s,i)=>{const k=P.siap[i];if(k<=0)return;if(s.titik){g.beginPath();g.arc(s.p[0][0],s.p[0][1],tebal*.72,0,7);g.fill();return}const L=k*s.len;g.beginPath();g.moveTo(...s.p[0]);for(let j=1;j<s.p.length&&s.cum[j]<=L;j++)g.lineTo(...s.p[j]);g.lineTo(...titikDi(s,L));g.stroke()});return P}
// anak panah bernombor: mengikut arah setiap segmen, diletak pada sisi yang lapang
const AP={};
export function panah(c){if(AP[c])return AP[c];const I=info(c),ink=I.S.flatMap(s=>s.p.filter((_,i)=>i%2===0)),dah=[],R=[];let bil=0;const semua=I.S.flatMap((s,si)=>s.titik?[{s,si,titik:1}]:s.segmen.map((g,j)=>({s,si,n:g.n,i:g.i,akhir:s.segmen[j+1]?.i??s.p.length-1})));
 for(const g of semua){bil=Math.max(bil,g.n||0);if(g.titik){R.push({si:g.si,n:g.n||bil+1,titik:g.s.p[0]});bil++;continue}
  const s=g.s,La=s.cum[g.i];let Lz=s.cum[g.akhir];
  // jangan lengkungkan anak panah melepasi bucu tajam
  for(let L=La+9;L<Lz-6;L+=3){const a=titikDi(s,L-7),b=titikDi(s,L),d=titikDi(s,L+7),c1=((b[0]-a[0])*(d[0]-b[0])+(b[1]-a[1])*(d[1]-b[1]))/((N(a,b)*N(b,d))||1);if(c1<.1&&L-La>14){Lz=L-4;break}}
  const len=Lz-La;let best=null;
  for(const pj of[46,36,28,22].map(v=>Math.min(v,Math.max(12,len*.9))))for(const mula of[0,.1,.2,.3,.45,.6])for(const sisi of[-1,1])for(const jr of[15,19,24]){if(mula*len+pj>len)continue;const a=La+mula*len,pts=[];for(let q=0;q<=8;q++){const L=a+pj*q/8,p=titikDi(s,L),b=titikDi(s,Math.min(Lz,L+6)),c0=titikDi(s,Math.max(La,L-6)),l=N(b,c0)||1;pts.push([p[0]-(b[1]-c0[1])/l*jr*sisi,p[1]+(b[0]-c0[0])/l*jr*sisi])}
   let pan=0;for(let q=1;q<9;q++)pan+=N(pts[q],pts[q-1]);if(pan<17)continue;
   let clr=1e9;for(const p of[...pts,[pts[8][0]*1.3-pts[6][0]*.3,pts[8][1]*1.3-pts[6][1]*.3]]){for(const q of ink)clr=Math.min(clr,N(p,q));for(const q of dah)clr=Math.min(clr,N(p,q)*.62)}
   let h=[pts[0][0]-pts[2][0],pts[0][1]-pts[2][1]];const hl=N(h,[0,0])||1;for(const pus of[0,.6,-.6,1.2,-1.2]){const c=Math.cos(pus),z=Math.sin(pus),v=[(h[0]*c-h[1]*z)/hl,(h[0]*z+h[1]*c)/hl],nomb=[pts[0][0]+v[0]*13,pts[0][1]+v[1]*13];let cn=1e9;for(const q of ink)cn=Math.min(cn,N(nomb,q));for(const q of dah)cn=Math.min(cn,N(nomb,q)*.72);
   const skor=Math.min(clr,13)*2.4+Math.min(cn,15)*1.4+Math.min(pan,40)*.42-mula*16-Math.abs(pus)*2;if(!best||skor>best.skor)best={skor,pts,nomb}}}
  dah.push(...best.pts,best.nomb);R.push({si:g.si,n:g.n,p:best.pts,nomb:best.nomb,La,Lz})}
 return AP[c]=R}
// perkataan bersambung "ibu": strok i, b, u dicantum; titik i ditulis akhir
export const NAMA={kecil:[...'abcdefghijklmnopqrstuvwxyz'],besar:[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']},BARIS=[[0,10],[10,19],[19,26]];
