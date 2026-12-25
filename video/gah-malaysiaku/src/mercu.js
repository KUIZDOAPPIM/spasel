// Enam mercu tanda dalam meter sebenar (lebih kurang): Menara KL, KLCC, Masjid Kristal, A Famosa, Jambatan Pulau Pinang, batu kapur Mulu.
import {T,K,PI,rng,ns,fbm,mix,ss,clamp,bahan} from './bina.js';
const PT=0xf6f3ec,EM=0xe3b04b,KC=0x142430;
export function menaraKL(){const k=new K(),w={r:.5};
 // tapak
 k.c(46,46,2,0xd9d3c4,0,0,0,w,48).c(34,31,9,0x9fb6c4,0,2,0,{c:2},48).c(37,37,1.4,PT,0,11,0,{e:.3},48).c(24,20,8,0x9fb6c4,0,12,0,{c:2},48).c(26,25,1.2,PT,0,20,0,{e:.3},48);
 // batang tirus berusuk
 k.lt([[14.5,20],[11,50],[9.2,95],[8.2,150],[7.6,205],[7.4,246]],PT,0,0,0,{r:.55,e:.34},48);for(let i=0;i<24;i++){const a=i/24*PI*2,p=[];for(const[r,y]of[[14.9,20],[11.4,50],[9.6,95],[8.6,150],[8,205],[7.8,246]])p.push([Math.cos(a)*r,y,Math.sin(a)*r]);k.tb(p,.42,0xe6e2d8,{r:.6,e:.2},14,5)}
 // corong merah jambu bawah kepala
 k.lt([[7.6,244],[8.6,250],[11.8,258]],0xd9566a,0,0,0,{e:.75},48);for(let i=0;i<24;i++){const a=i/24*PI*2;k.tb([[Math.cos(a)*7.8,245,Math.sin(a)*7.8],[Math.cos(a)*8.9,250,Math.sin(a)*8.9],[Math.cos(a)*12.1,258,Math.sin(a)*12.1]],.3,0xf2b7bd,{e:.4},8,4)}
 // kepala: jalur putih dan kaca
 let y=258,r=11.8;const B=[[2.2,14.2],[2.6,15],[2.2,17.6],[2.8,18.4],[2.2,21],[3,21.8],[2.2,24.2]];B.forEach(([h,r2],i)=>{const g=i%2;k.lt([[r-(g?.7:0),y],[r2-(g?.7:0),y+h]],g?KC:PT,0,0,0,g?{r:.12,m:.6,e:1.1}:{r:.4,e:.3},64);if(!g)k.a(new T.TorusGeometry(r2,.28,6,64).rotateX(PI/2),0xffffff,0,y+h,0,{e:.5});y+=h;r=r2});
 k.c(24.6,24.6,1.5,0xffffff,0,y,0,{e:.6},64);y+=1.5;k.c(23.2,22.6,3.4,KC,0,y,0,{r:.1,m:.6,e:1.2},64);for(let i=0;i<36;i++){const a=i/36*PI*2;k.b(.4,3.4,.4,PT,Math.cos(a)*23.2,y,Math.sin(a)*23.2)}y+=3.4;k.c(24,23.4,1.3,PT,0,y,0,{e:.4},64);y+=1.3;
 for(const[a,b,h,g]of[[18.5,18.5,2.6,1],[19.6,19,1.2,0],[15,14.6,2.6,1],[15.8,15.4,1.1,0],[12.2,12,4.6,0],[11,11,2.4,1],[12.4,12,1.1,0],[8.6,8.2,7,0],[9.6,9.2,1,0],[6,5.6,6,0],[7,6.6,.9,0]]){k.c(a,b,h,g?KC:PT,0,y,0,g?{r:.12,m:.6,e:1.1}:{r:.45,e:.38},48);y+=h}
 // antena merah putih
 const H=421,n=9,y0=y;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;k.c(mix(3,.35,a),mix(3,.35,b),(H-y0)/n,i%2?0xffffff:0xd8322c,0,mix(y0,H,a),0,{e:.45},14);if(i<7)k.c(mix(3.8,1.2,a),mix(3.8,1.2,a),.5,0xdddddd,0,mix(y0,H,a),0,{},14)}k.a(new T.SphereGeometry(1.4,10,8),0xff3020,0,H,0,{e:3});return k.jadi()}
// ---------- KLCC ----------
const jj=(()=>{const N=160,o=[];for(let i=0;i<N;i++){const q=i/N*PI*2,s=a=>1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));let r=Math.max(s(q),s(q+PI/4));const m=(q+PI/8)%(PI/4)-PI/8,cc=((q-PI/8)%(PI/4)+PI/4)%(PI/4),d=Math.min(cc,PI/4-cc);const D=.985,R=.27,k=R*R-(D*Math.sin(d))**2;if(k>0&&cc<9)r=Math.max(r,D*Math.cos(d)+Math.sqrt(k));o.push([Math.cos(q)*r,Math.sin(q)*r])}return o})();
function ekstrud(k,cx,cz,T0,c,p){const N=jj.length,v=[];const pt=(i,[y,s])=>[jj[i%N][0]*s,y,jj[i%N][1]*s];for(let j=0;j<T0.length-1;j++)for(let i=0;i<N;i++){const a=pt(i,T0[j]),b=pt(i+1,T0[j]),d=pt(i,T0[j+1]),e=pt(i+1,T0[j+1]);v.push(...a,...d,...b,...b,...d,...e)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();k.a(g,c,cx,0,cz,p)}
export function klcc(){const k=new K(),SL=0xdfe6ec,st={c:1,r:.3,m:.72},D=46;for(const d of[-1,1]){const x=d*D;
  ekstrud(k,x,0,[[0,23],[246,23]],SL,st);ekstrud(k,x,0,[[246,23],[246.1,20.6],[296,20.2]],SL,st);ekstrud(k,x,0,[[296,20.2],[296.1,17],[334,16.2]],SL,st);ekstrud(k,x,0,[[334,16.2],[334.1,12.6],[357,11.4]],SL,st);ekstrud(k,x,0,[[357,11.4],[357.1,8.4],[374,6.6]],SL,st);
  for(const[y,r]of[[246,23.6],[296,20.8],[334,16.9],[357,12]]){ekstrud(k,x,0,[[y-1.2,r],[y+.6,r],[y+.61,1]],0xffffff,{r:.3,m:.6,e:1.1})}
  // puncak: kon, gelang bebola, tiang
  k.lt([[7.2,374],[5.6,381],[3.4,391],[2.3,402],[1.6,414]],SL,x,0,0,{r:.25,m:.8,e:.9},20);for(let i=0;i<7;i++)k.a(new T.TorusGeometry(5.4-i*.55,.34,6,24).rotateX(PI/2),0xffffff,x,381+i*4,0,{r:.2,m:.8,e:1});k.a(new T.SphereGeometry(2.5,18,12),0xffffff,x,416,0,{r:.15,m:.9,e:1.2});k.c(1.05,.2,34,0xf4f6f8,x,418,0,{r:.2,m:.8,e:1},10);
  // menara iringan bulat
  const ax=x+d*27,az=-19;k.c(12.5,12.5,176,SL,ax,0,az,st,40);k.c(13.2,13.2,1.6,0xffffff,ax,176,az,{e:.8,m:.5,r:.3},40);k.c(10,9.4,9,SL,ax,177,az,st,40);k.c(6,5.4,5,SL,ax,186,az,st,30)}
 // jambatan langit dua tingkat + kaki V
 const gx=D-23;k.b(gx*2+4,9.6,7.4,0xe9eef2,0,170,0,{r:.3,m:.6,e:.4});for(const y of[171.2,175.6])k.b(gx*2+4,3.1,7.7,KC,0,y,0,{r:.1,m:.6,e:1.3});for(let i=-9;i<=9;i++)k.b(.4,9.6,7.9,0xf5f7f9,i*2.45,170,0,{m:.6,r:.3});for(const y of[169.4,174.6,179.4])k.b(gx*2+4,.7,8.4,0xffffff,0,y,0,{m:.6,r:.3,e:.6});
 for(const d of[-1,1])for(const z of[-2.4,2.4]){k.tb([[d*1.5,169.5,z],[d*12.5,143,z],[d*24,116,z]],1.15,0xe6ebef,{m:.7,r:.28,e:.6},4,10)}k.a(new T.SphereGeometry(2.6,16,12),0xffffff,0,169,0,{m:.8,r:.2,e:.8});
 // podium Suria
 const kr=0xe7dccb;k.b(210,22,64,kr,0,0,-24,{c:2,r:.5}).b(216,1.6,70,0xfaf4ea,0,22,-24,{e:.4}).b(150,8,46,kr,0,23.6,-26,{c:2}).b(154,1.2,50,0xfaf4ea,0,31.6,-26,{e:.3});k.lt([[26,0],[26,24],[25,25.5],[20,29],[12,32],[0,33.5]],0xdfe8ee,0,0,12,{c:5,r:.2,m:.4},56);for(let i=0;i<22;i++)k.b(1.6,20,1.6,0xfff8ee,-100+i*9.52,0,9.2,{e:.25});k.b(204,1.2,5,0xfff8ee,0,19.6,9.5,{e:.4});return k.jadi()}
// ---------- Masjid Kristal ----------
const kubahP=(r,h,f=1)=>{const o=[];for(let i=0;i<=22;i++){const u=i/22,a=u*PI*.5;let q=Math.cos(a)**.82*(1+.13*Math.sin(Math.min(1,u*2.2)*PI));o.push([Math.max(.02,r*q*(1-.0*u)),h*Math.sin(a)**1.06])}o[22][0]=.04;o.push([.03,h*1.09]);return o};
function kubah(k,x,y,z,r,o={}){const dr=o.d??r*.55;k.c(r*.93,r*.93,dr,KC,x,y,z,{c:5},32);k.c(r*1.05,r*1.05,r*.1,EM,x,y+dr-.01,z,{r:.3,m:.8,e:.5},40);k.c(r*1.02,r*1.02,r*.08,EM,x,y,z,{r:.3,m:.8,e:.4},40);const h=r*1.12;k.lt(kubahP(r,h),KC,x,y+dr+r*.08,z,{c:3},48);const t=y+dr+r*.08+h*1.05;k.c(r*.1,r*.03,r*.42,EM,x,t,z,{r:.25,m:.9,e:.8},10);for(const[a,b]of[[.13,.1],[.09,.24]])k.a(new T.SphereGeometry(r*a,12,10),EM,x,t+r*b,z,{r:.25,m:.9,e:.8});k.c(r*.028,r*.01,r*.45,EM,x,t+r*.38,z,{m:.9,r:.3,e:.8},6);const c=new T.TorusGeometry(r*.1,r*.022,6,20,PI*1.45);k.a(c,EM,x,t+r*.92,z,{rz:PI*.775+PI,m:.9,r:.3,e:1})}
const lengkung=(w,h,d,t)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);const p=new T.Path(),a=w/2-t,b=h-t*1.4,m=b*.62;p.moveTo(-a,0);p.lineTo(-a,m);p.quadraticCurveTo(-a,b*.9,0,b);p.quadraticCurveTo(a,b*.9,a,m);p.lineTo(a,0);s.holes.push(p);return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8}).translate(0,0,-d/2)};
export function masjidKristal(){const k=new K(),W=0xfbf8f1;k.b(112,3.2,84,0xf1ece0,0,-2,0,{e:.25}).b(108,.5,80,W,0,1.2,0,{e:.3});
 for(const z of[-41,41]){for(let i=0;i<=44;i++)k.b(.5,1.5,.5,W,-55+i*2.5,1.6,z,{e:.5});k.b(111,.35,.7,W,0,3,z,{e:.6})}for(const x of[-55,55]){for(let i=0;i<=32;i++)k.b(.5,1.5,.5,W,x,1.6,-41+i*2.56,{e:.5});k.b(.7,.35,82,W,x,3,0,{e:.6})}
 // tangga hadapan
 for(let i=0;i<5;i++)k.b(24-i*0,.4,1.2,W,0,1.7-.4*i-.4,42+i*1.1,{e:.3});
 // dewan bawah + serambi melengkung
 k.b(74,9,52,KC,0,1.7,0,{c:5});const A=lengkung(6,8.6,1.2,.7);for(let i=0;i<13;i++)for(const s of[-1,1])k.a(A,W,-36+i*6,1.7,s*29.4,{e:.5});for(let i=0;i<9;i++)for(const s of[-1,1])k.a(A,W,s*40.4,1.7,-24+i*6,{ry:PI/2,e:.5});k.b(84,1.3,62,W,0,10.3,0,{e:.55}).b(84.6,.35,62.6,EM,0,11.5,0,{m:.8,r:.3,e:.6});
 for(let i=0;i<34;i++)for(const s of[-1,1])k.b(.4,1.1,.4,W,-41+i*2.48,11.8,s*30.4,{e:.4});
 // tingkat atas kaca
 k.b(54,8,38,KC,0,11.6,0,{c:5}).b(56,1,40,W,0,19.6,0,{e:.6}).b(56.6,.35,40.6,EM,0,20.5,0,{m:.8,r:.3,e:.6});k.b(16,13,50,KC,0,11.6,3,{c:5}).b(17.4,1,51.4,W,0,24.6,3,{e:.6});const G=lengkung(13,12,1,1.1);k.a(G,EM,0,11.8,28.4,{m:.7,r:.3,e:.7});
 k.a(new T.CylinderGeometry(15,16,6,8),KC,0,23.6,0,{c:5});kubah(k,0,26,0,13.4,{d:8});
 for(const x of[-1,1])for(const z of[-1,1]){k.a(new T.CylinderGeometry(6.4,6.8,5,8),KC,x*20,23,z*12,{c:5});kubah(k,x*20,25,z*12,5.9,{d:3.4});k.a(new T.CylinderGeometry(4.2,4.6,7,8),KC,x*34,14.8,z*23,{c:5});kubah(k,x*34,18,z*23,3.9,{d:2})}
 for(const x of[-1,1]){kubah(k,x*9,24.8,24,2.7,{d:1.6})}
 // empat menara
 for(const x of[-1,1])for(const z of[-1,1]){const X=x*49,Z=z*35;k.b(8,3.4,8,W,X,1.7,Z,{e:.4});let y=5;for(const[r,h]of[[3,16],[2.7,16],[2.3,13]]){k.a(new T.CylinderGeometry(r*.93,r,h,8),KC,X,y+h/2,Z,{c:5});for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2;k.a(new T.CylinderGeometry(.14,.16,h,5),EM,X+Math.sin(a)*r*.97,y+h/2,Z+Math.cos(a)*r*.97,{m:.8,r:.3,e:.7})}y+=h;k.lt([[r,0],[r*1.42,1.1],[r*1.42,1.5]],W,X,y-.6,Z,{e:.7},16);k.a(new T.TorusGeometry(r*1.38,.12,5,24).rotateX(PI/2),EM,X,y+1.8,Z,{m:.8,r:.3,e:.8});for(let i=0;i<12;i++){const a=i/12*PI*2;k.b(.12,1,.12,EM,X+Math.cos(a)*r*1.38,y+.9,Z+Math.sin(a)*r*1.38,{m:.8,r:.3})}y+=.9}kubah(k,X,y,Z,2.05,{d:3});k.c(.3,.04,7,EM,X,y+6,Z,{m:.9,r:.3,e:.8},8)}
 return k.jadi()}
// ---------- A Famosa (Porta de Santiago) ----------
export function aFamosa(runtuhan=true){const k=new K(),B={c:4,r:.95},s=new T.Shape(),R=rng(5);const W=7.6;s.moveTo(-W,0);s.lineTo(-W-.0,0);const kiri=[[-W,0],[-W+.35,3],[-W+.7,6],[-W+.95,8.4],[-5.6,9.3],[-4.1,9.45],[-3.6,9.0],[3.7,8.7],[4.0,7.6],[5.0,7.4],[5.25,6.6],[W-.2,5.6],[W,0]];s.setFromPoints(kiri.map(q=>new T.Vector2(...q)));const p=new T.Path(),a=2.15,m=2.7;p.moveTo(-a,0);p.lineTo(-a,m);p.absarc(0,m,a,PI,0,true);p.lineTo(a,0);s.holes.push(p);
 let g=new T.ExtrudeGeometry(s,{depth:7.4,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:2,curveSegments:20,steps:6}).translate(0,0,-7.4);const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),e=(fbm(x*.8,y*.8,z*.8+9)-.45)*.36;P.setXYZ(i,x+e*.6,y+e*.5*(y>.3),z+e*.5)}g.computeVertexNormals();k.a(g,0xffffff,0,0,0,B);
 // pilaster, kapital, entablatur
 const PL=0xf1e4ca,pp={c:4,r:.95};for(const d of[-1,1]){k.b(1.15,.7,.7,PL,d*3.15,0,.2,pp).b(.86,4.5,.55,PL,d*3.15,.7,.2,pp).b(1.2,.28,.75,PL,d*3.15,5.1,.22,pp).b(1.05,.24,.66,PL,d*3.15,4.82,.2,pp);k.b(.8,2.35,.45,PL,d*3.05,5.95,.18,pp).b(1.05,.25,.6,PL,d*3.05,8.25,.2,pp)}
 k.b(8.1,.32,.95,PL,0,5.38,.22,pp).b(7.6,.24,.75,PL,0,5.68,.18,pp).b(7.4,.3,.8,PL,0,8.5,.16,pp);
 for(let i=0;i<13;i++){const q=PI*i/12,r=2.42;k.a(new T.BoxGeometry(.56,.6,.5),i===6?0xffffff:PL,Math.cos(q)*r,2.7+Math.sin(q)*r,.16,{rz:q-PI/2,...pp})}for(const d of[-1,1])for(let i=0;i<4;i++)k.b(.52,.62,.45,PL,d*2.42,.05+i*.66,.14,pp);
 // panel jata: timbul am (kapal/perisai) tanpa salinan tepat
 k.b(4.7,2.1,.2,0xf6ecd6,0,6.05,.1,{r:.95}).b(4.9,.14,.3,PL,0,6.0,.14,{r:.95}).b(4.9,.14,.3,PL,0,8.1,.14,{r:.95});const pr=new T.Shape();pr.moveTo(-.55,.75);pr.lineTo(.55,.75);pr.lineTo(.55,.05);pr.quadraticCurveTo(.5,-.55,0,-.8);pr.quadraticCurveTo(-.5,-.55,-.55,.05);k.a(new T.ExtrudeGeometry(pr,{depth:.12,bevelSize:.05,bevelThickness:.05}),0xe6d4b2,0,7.12,.2,{r:.95});for(const d of[-1,1]){for(let i=0;i<7;i++){const q=i*.5;k.a(new T.SphereGeometry(.17,8,6),0xe0cda9,d*(.95+.62*Math.abs(Math.sin(q))),6.45+i*.21,.22,{r:.95})}k.a(new T.SphereGeometry(.3,10,8),0xe0cda9,d*1.85,7.1,.2,{s:[1,1.7,.5],r:.95})}
 // gerbang loceng + turet bulat
 for(const d of[-1,1])k.b(.55,2.1,1,PL,d*.78,8.95,-1,pp);k.a(new T.TorusGeometry(.78,.29,8,18,PI),PL,0,11,-1,{s:[1,1,1.7],...pp});k.b(2.5,.35,1.4,PL,0,8.7,-1,pp);k.a(new T.CylinderGeometry(.95,1.2,6.6,18),PL,6.7,3.3,-1.2,pp);k.a(new T.SphereGeometry(.97,18,10,0,7,0,PI/2),PL,6.7,6.6,-1.2,pp);
 // runtuhan dinding kiri
 if(runtuhan)for(let i=0;i<16;i++){const h=1+R()*2.4*(1-i/18);k.b(1.3,h,1.6,0xffffff,-8.6-i*1.15,0,-2.8+R()*.5,B)}
 return k.jadi()}
export function meriam(){const k=new K(),G=0x4c5148,W=0x5b3a22;const pr=[[.0,0],[.3,.0],[.34,.15],[.3,.3],[.27,1.1],[.24,1.9],[.29,2.05],[.29,2.2],[.16,2.2],[.15,1.7]];k.a(new T.LatheGeometry(pr.map(q=>new T.Vector2(...q)),20),G,0,.95,-.9,{rx:PI/2-.12,r:.42,m:.7});k.a(new T.SphereGeometry(.13,10,8),G,0,.95,-1.02,{r:.4,m:.7});for(const d of[-1,1]){k.b(.2,.6,2,W,d*.42,.45,0);for(const[z,r]of[[.7,.42],[-.6,.32]]){k.a(new T.CylinderGeometry(r,r,.16,18).rotateZ(PI/2),W,d*.62,r,z);k.a(new T.TorusGeometry(r,.05,6,18).rotateY(PI/2),0x2e2e2e,d*.62,r,z,{m:.6})}}return k.jadi()}
// ---------- Jambatan Pulau Pinang ----------
export function jambatan(panjang=2400){const k=new K(),CC=0xe9e6df,Y=33,S=112;const dek=x=>Y-26*ss(300,1050,Math.abs(x))+0;
 for(let x=-panjang/2;x<panjang/2;x+=24){const a=dek(x),b=dek(x+24),r=Math.atan2(b-a,24);k.b(24.15,2.2,29,0xd9d6cf,x+12,(a+b)/2-2.2,0,{rz:r});k.b(24.15,.12,27,0x4b4d52,x+12,(a+b)/2,0,{rz:r,r:.95});for(const z of[-14,14,0])k.b(24.15,1.05,.4,CC,x+12,(a+b)/2,z,{rz:r,e:.15});for(const z of[-10,-6.5,6.5,10])k.b(9,.05,.25,0xffffff,x+12,(a+b)/2+.12,z,{rz:r,e:.4});for(const z of[-14.2,14.2]){k.b(.22,8.5,.22,0xc9ccd0,x+12,(a+b)/2,z);k.b(.3,.3,2.6,0xc9ccd0,x+12,(a+b)/2+8.4,z-Math.sign(z)*1.2);k.b(.6,.25,1.1,0xfff2cc,x+12,(a+b)/2+8.2,z-Math.sign(z)*2.4,{e:5})}
  if(Math.abs(x+12)>S+20&&Math.round(x/24)%2===0){const h=(a+b)/2-2;for(const z of[-9,9])k.c(1.7,1.6,h+4,CC,x+12,-4,z,{},14);k.b(3.4,1.8,26,CC,x+12,h-1.8,0)}}
 for(const d of[-1,1]){const x=d*S;k.b(16,5,48,CC,x,-2,0);for(const z of[-17,17]){k.b(5.4,100,4,0xf4f1ea,x,2,z,{e:.4});k.b(6.4,2.4,5,CC,x,100,z,{e:.5});k.a(new T.SphereGeometry(.6,8,6),0xff3020,x,104,z,{e:4})}for(const y of[26,68,94])k.b(4.4,4.6,34,0xf4f1ea,x,y,0,{e:.35});
  for(const z of[-16,16])for(let i=0;i<12;i++)for(const s of[-1,1]){const X=x+s*(9+i*8.4),yt=99-i*2.1*.9;const a=new T.Vector3(x,yt,z),b=new T.Vector3(X,dek(X)+.6,z*.9),v=b.clone().sub(a),g=new T.CylinderGeometry(.2,.2,v.length(),5);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));k.a(g,0xf6f4ee,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,{e:.75,r:.5})}}
 const m=k.jadi();m.userData.dek=dek;return m}
// ---------- puncak batu kapur Mulu ----------
export function pinakel(sd=1,n=9,s=1){const k=new K(),R=rng(sd);for(let i=0;i<n;i++){const h=(i?16+R()*26:46)*s,r=(2.6+R()*2.4)*s*(h/40+.35),g=new T.ConeGeometry(r,h,13,18);const P=g.attributes.position,ox=R()*90;for(let j=0;j<P.count;j++){const x=P.getX(j),y=P.getY(j)+h/2,z=P.getZ(j),u=y/h,a=Math.atan2(z,x),q=1+(fbm(Math.cos(a)*1.6+ox,y*.09/s,Math.sin(a)*1.6,3)-.45)*1.5+.35*Math.sin(u*PI);P.setXYZ(j,x*q+(fbm(ox,y*.05/s)-.45)*4*s,y,z*q)}g.computeVertexNormals();const a=R()*7,d=i?(4+R()*17)*s:0;k.a(g,[0xd8d6cc,0xc9c8c0,0xe4e0d2][i%3],Math.cos(a)*d,-1.5,Math.sin(a)*d*.7,{c:6,r:.95})}return k.jadi()}
