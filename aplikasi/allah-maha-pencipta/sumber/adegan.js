// Allah Maha Pencipta: semua syot 3D. Masa datang daripada jadual.json (panjang suara sebenar).
// Nabi Muhammad SAW tidak digambarkan: ketika kelahiran baginda diceritakan, hanya kota, langit, bintang dan cahaya subuh ditunjukkan (tiada sosok manusia langsung).
import {T,PI,mix,ss,clamp,S1,C1} from '@tiga/dunia.js';import {J,KL,G,diam,campur,lompat,jalan} from '@tiga/gerak.js';import {makkah} from '@tiga/makkah.js';import {lembah,savana,bawahAir,sgX,KS} from '@tiga/lembah.js';import {hutan} from '@tiga/hutan_set.js';import {BINA,percikA,debu} from '@tiga/zoo.js';import {PM,pokokM,atasD} from '@tiga/monyet.js';import {kelipan} from '@tiga/ajaib.js';import {daunS} from '@tiga/hutan.js';import {arnab3} from '@tiga/haiwan.js';import {bungaB} from '@tiga/kampung.js';import {rama} from '@tiga/halaman.js';
const BB=J.babak,A1=Math.abs,n0=(t,a,b)=>ss(a,b,t),kt=(i,re,n=0)=>{const k=KL[i].kata.filter(q=>re.test(q[0]))[n];if(!k)throw Error(i+re);return k[1]},Zf=i=>KL[i].tamat,Mf=i=>KL[i].mula,md=(a,b)=>((a%b)+b)%b,mk=(a,b,u)=>a.map((q,i)=>mix(q,b[i],u));
const LB=(d,t)=>({v:[d*(.80+.10*S1(t*7)),.36,.34],pol:[d*.6,-1,-.3],tapak:[0,0,1],arah:[d*.30*S1(t*7)+d*.1,1,0],b:'buka'}),SR=(d,t)=>({v:[d*.72,.58+.05*S1(t*8),.22],pol:[d*.8,-.8,-.2],tapak:[0,0,1],arah:[d*.30,1,0],b:'buka'}),TJ=(d,x,y,z=.2)=>({v:[d*x,y,z],pol:[d*.4,-1,-.2],tapak:[0,0,1],arah:[d*x,y,z],b:'tunjuk'}),dagu=d=>({v:[-d*.10,.06,.50],pol:[d,-.8,0],tapak:[0,.4,-1],arah:[-d*.4,1,-.1],b:'genggam'}),
 TD=(d,t)=>({v:[d*.13,-.20+.010*S1(t*1.6),.44],pol:[d*.95,-.8,-.1],tapak:[-d*.10,.80,-.62],arah:[-d*.06,.62,.78],b:'buka'});   // menadah tangan
export default async D=>{const set=D.set;set.makkah=makkah();set.lembah=lembah();set.savana=savana();set.air=bawahAir();set.hutan=hutan();const mt=pokokM();set.hutan.add(mt);await D.watak('amirI','aisyahI');
 const v=Object.fromEntries(J.video.map(q=>[q[0],[q[1],q[2]]])),B=[],add=(a,z,s,c0,c1,f,op={})=>{if(z-a<.03)throw Error('syot pendek '+a);B.push([a,z,s,c0,c1||c0,f,op])};
 const loop=(id,s,kam,f,op={})=>{const[a,z]=v[id],g=t=>{f(t-a,t);return kam((t-a)/(z-a))};add(a,z-.7,s,0,0,g,op);add(z-.7,z,s,0,0,g,{...op,larut:.7,geser:a-z})},sh=(x,z,r)=>({sh:[x,0,z,r]});
 // haiwan dikongsi semua set; disembunyikan pada permulaan setiap bingkai
 const HW={si:[BINA.si()],zi:[BINA.zi(),BINA.zi()],ga:[BINA.ga(),BINA.ga(),BINA.ga()],ze:[0,1,2,3].map(()=>BINA.ze()),mo:[0,1,2].map(i=>BINA.mo(i)),ar:[arnab3()]},pc=[percikA(30,4),percikA(24,9),percikA(24,12)],db=[debu(10,6),debu(10,9)],kl=kelipan(26),dn=daunS(.62,.26),bg=[bungaB(0xff5a8a,0xffd23a,1.5,3),bungaB(0xffb02a,0xffffff,1.2,6),bungaB(0xb06bff,0xffd23a,1.1,9)],rk=[rama(0xff8a1f,0xffd35a),rama(0x5aa8ff,0xffffff)],semuaO=[...Object.values(HW).flat(),...pc,...db,kl,dn,...bg,...rk];let SC=null;
 for(const n in set){const s=set[n],g0=s.gerak;s.gerak=(t,op)=>{SC=s;semuaO.forEach(o=>o.visible=false);set.savana.ak[0].visible=true;g0(t,op)}}
 const on=o=>{SC.add(o);o.visible=true;return o},hw=(k,i,p)=>{const o=on(HW[k][i]);o.set(p);return o};
 const kel=(t,x,y,z,r=1.6,h=1.6,k=1)=>{if(k<.01)return;on(kl).position.set(x,y,z);kl.set(t,r,h,k)},pr=(i,p,u,k=1)=>{if(u>0&&u<1){const o=on(pc[i]);o.position.copy(p);o.scale.setScalar(k);o.set(u)}};
 // singa berbaring: kaki depan ke hadapan, kaki belakang dilipat
 const baring=(o,p={})=>{const s=p.s||1;o.set({...p,y:(p.y||0)-.60*s});o.K.forEach(k=>{k.a.rotation.x=k.j?-1.30:-1.42;k.b.rotation.x=k.j?2.35:-.05;k.f.rotation.x=k.j?-1.0:1.35;if(k.j)k.a.rotation.z=k.d*.22});return o};
 const tgk=(o,x,y,z)=>{o.updateMatrixWorld(true);return o.H.localToWorld(new T.Vector3(x,y,z))};
 // ---------- kanak-kanak ----------
 const wt=(n,t,o={})=>D.org(n,t,{...diam(t,n==='amirI'?1:2),y:.02,s:1,senyum:.95,senyumCakap:.70,...o}),lj=(t,h=.30,T0=.9,f=0)=>{const e=lompat(md(t+f,T0)/(T0*.86),h);return{y:.02+e.y,naik:e.naik}},rehat=d=>({v:[d*.22,-.88,.14],pol:[d*.45,-.35,-1],tapak:[-d,0,.25],b:'buka'});
 const dua=(t,a={},b={})=>{wt('amirI',t,{x:-1.05,z:0,ry:.12,...a});wt('aisyahI',t,{x:1.05,z:0,ry:-.12,...b})},dg=(c,t)=>t>=Mf(c)-.1&&t<=Zf(c)+.15;
 const K2=[0,2.75,9.4,0,2.35,0,35],KA=[-1.7,2.6,7.0,-.75,2.35,0,34],KS2=[1.7,2.6,7.0,.75,2.35,0,34],SL=sh(0,-1,11);
 // ================= 1. pembukaan =================
 {const[a,z]=v.buka,s=set.lembah;
 add(a,a+4.0,'lembah',0,0,t=>{s.burung(t,[mix(-17,15,(t-a)/5.4),11.5+.5*S1(t),-13],PI/2,1.25);s.kupu(t,0,2.2,1);const u=ss(0,1,(t-a-.3)/3.7);return mk([-3,7.5,20,-5,19,-20,46],[0,3.4,13.5,0,3.6,-10,42],u)},{...sh(0,-6,30),mekar:.0});
 const jl=t=>clamp((t-a-4.0)/1.15);
 add(a+4.0,BB.b2,'lembah',[.4,2.9,11.5,0,2.5,0,38],[0,2.8,9.8,0,2.4,0,36],t=>{s.kupu(t,0,3.2,-1);const u=jl(t),f=u<1;const g=(n,d)=>f?{...jalan(D.W[n],t,2.6),x:d*mix(5.6,1.05,u),ry:-d*PI/2*(1-ss(.8,1,u)),L:SR(-1,t),R:rehat(1)}:{};wt('amirI',t,{x:-1.05,ry:.12,L:LB(-1,t),R:G.pinggang(1),kepala:[-.03,.05,.06*S1(t*3)],...g('amirI',-1)});wt('aisyahI',t,{x:1.05,ry:-.12,R:LB(1,t+.4),L:G.pinggang(-1),kepala:[-.03,-.05,.05*S1(t*3+1)],...g('aisyahI',1)})},{...SL,mekar:.5});
 add(BB.b2,BB.b3,'lembah',KS2,[1.5,2.6,6.4,.75,2.4,0,34],t=>{s.kupu(t,1,3,-1);const k=n0(t,kt('b2',/dua/i)-.3,kt('b2',/dua/i));dua(t,{ry:.45,L:G.pinggang(-1),kepala:[.02,.2,.04*S1(t*2)]},{L:campur(G.dada(-1),G.buka(-1,-.12),k),R:campur(G.dada(1),{v:[.52,.40,.40],pol:[.6,-1,-.2],tapak:[0,0,1],arah:[.05,1,0],b:'dua'},k),kepala:[-.02,.03,.07*S1(t*3)]})},{...SL,mekar:.6,larut:.3});
 add(BB.b3,BB.b4+.35,'lembah',K2,[0,2.7,8.6,0,2.4,0,35],t=>{s.kupu(t,0,3.2,-1);dua(t,{L:SR(-1,t),R:SR(1,t),...lj(t,.36,.8)},{L:SR(-1,t+.2),R:SR(1,t+.2),...lj(t,.36,.8,.4)});kel(t,0,3.6,-1.2,3.4,2.6,1)},{...SL,mekar:1,larut:.3});
 add(BB.b4+.35,BB.b5+.15,'makkah',[-26,15,34,0,3.5,-3,37],[-15,12,32,0,3.6,-3,36],()=>{},{...sh(0,4,34),larut:.4});
 add(BB.b5+.15,z,'savana',[-3,3.6,13.5,1,3.2,-6,40],[2,3.4,12.5,1,3.2,-6,40],t=>{hw('zi',0,{t,x:4.6,z:-4.5,ry:-.5,kepala:[.1,.1*S1(t),.05*S1(t*1.3)]});hw('ga',0,{t,x:-1.6,z:-3.2,ry:.35,s:1.05,kipas:1.2});hw('ze',0,{t,x:9.0,z:-7,ry:-.7});hw('ze',1,{t,x:10.8,z:-9,ry:-.5,sd:2});hw('si',0,{t,x:1.9,z:.1,ry:-.05,s:.95,buka:.2})},{...sh(1,-4,17),larut:.4})}
 // ================= 2. Kota Makkah =================
 {const[a,z]=v.makkah,b1=kt('k1',/lahirlah/i)-.45,fj=kt('k2',/Nabi/i)-.35;
 // siang: kota lama dari udara, penduduk kecil dari jauh
 add(a,BB.k1+.3,'makkah',[-52,34,66,0,1,-4,40],[-30,19,42,0,3,-4,38],t=>{const s=set.makkah;s.burung.visible=true;s.burung.set(t,[mix(-10,14,(t-a)/6),19,6],[16,3.4,8],PI/2,1.3)},{...sh(0,2,52),orang:1});
 add(BB.k1+.3,b1,'makkah',[19,5.2,26,0,4.0,0,38],[13,5.0,24,0,4.1,0,37],()=>{},{...sh(0,4,26),orang:1,larut:.4});
 // kelahiran: tiada manusia. Malam berbintang bertukar menjadi subuh yang bercahaya
 add(b1,fj,'makkah',[-24,17,44,-4,17,-14,46],[-20,14,40,-3,12.5,-12,45],t=>{kel(t,-3,24,-10,24,13,1.2)},{...sh(0,0,48),wk:'malam',m:1,hi:1.7,si:1.9,larut:.6});
 add(fj,BB.k3+.1,'makkah',[-20,14,40,-3,12.5,-12,45],[-15,12,36,-2,11.5,-12,44],t=>{const s=set.makkah;s.cy.visible=true;s.cy.position.set(-2,0,-6);s.cy.scale.setScalar(1.7);s.cy.set(t,.75*n0(t,fj,fj+1.6))},{...sh(0,0,48),wk:'fajar',m:.55,hi:1.2,larut:1.6});
 // Tahun Gajah
 add(BB.k3+.1,BB.k4+.1,'makkah',[-5.5,2.6,44,.2,3.6,20,37],[-3.8,2.5,42.8,.2,3.5,20,36],t=>{const s=set.makkah;s.tentera(t,30,{maju:0,pus:.86,belalai:.35+.35*S1((t-BB.k3)*1.7)});s.gj.slice(1).forEach(g=>g.visible=false);s.as.forEach(o=>o.visible=false)},{...sh(0,28,16),larut:.4});
 const kn=(t)=>{set.lembah.kupu(t,0,3,-1)};
 add(BB.k4+.1,BB.k5,'lembah',KA,[-1.4,2.6,6.4,-.75,2.4,0,34],t=>{kn(t);dua(t,{ry:.20,R:dagu(1),L:G.pinggang(-1),kepala:[-.05,.12,.12+.04*S1(t*2)]},{ry:-.45,L:G.dada(-1),R:rehat(1),kepala:[0,-.2,.05]});set.makkah.gj.forEach(g=>g.visible=true);set.makkah.as.forEach(o=>o.visible=true)},{...SL,mekar:1,larut:.35});
 add(BB.k5,z,'lembah',K2,[0,2.7,8.7,0,2.4,0,35],t=>{kn(t);dua(t,{L:SR(-1,t),R:SR(1,t),...lj(t,.26,.85)},{L:G.dada(-1),R:G.dada(1),...lj(t,.26,.85,.4)})},{...SL,mekar:1,larut:.3})}
 // ================= 3. tentera bergajah =================
 {const[a,z]=v.gajah,s=set.makkah,A=o=>{s.gj.forEach(g=>g.visible=true);s.as.forEach(q=>q.visible=true);return o},ty=t=>({}),b2=kt('g3',/batu/i)-.35,b3=kt('g3',/menggagalkan/i)-.30,x1=Zf('g3')+1.15;void ty;
 // dari jauh: Kaabah di hadapan, tentera kecil di padang pasir
 add(a,BB.g1+.15,'makkah',[-11,17,-21,1,3,30,42],[-9,14.5,-19,1,3.4,30,41],t=>{A();s.tentera(t,mix(74,69,(t-a)/2.8))},{...sh(0,34,52)});
 add(BB.g1+.15,BB.g1+2.45,'makkah',[-7.5,1.7,41,-.4,3.1,57,42],[-5.8,1.6,41.5,-.2,3.2,57,41],t=>{A();s.tentera(t,mix(57,54,(t-BB.g1)/2.6),{belalai:n0(t,BB.g1+1.0,BB.g1+1.5)*(1-n0(t,BB.g1+2.1,BB.g1+2.5))})},{...sh(0,56,20),larut:.3});
 add(BB.g1+2.45,BB.g2+.25,'makkah',[8,8.5,66,0,3.6,14,37],[4,7.4,62,0,3.7,12,37],t=>{A();s.tentera(t,mix(43,36,(t-BB.g1-2.45)/5))},{...sh(0,28,38),larut:.35});
 // Allah melindungi rumah-Nya
 add(BB.g2+.25,BB.g3+.1,'makkah',[-10,1.9,17.5,0,5.2,0,42],[-6,1.9,18.5,0,5.6,0,43],t=>{const k=n0(t,kt('g2',/melindungi/i)-.5,kt('g2',/melindungi/i)+.6);s.cy.visible=true;s.cy.position.set(0,0,-1);s.cy.scale.setScalar(1.15);s.cy.set(t,k)},{...sh(0,2,20),larut:.4});
 // kawanan Ababil datang
 add(BB.g3+.1,b2,'makkah',[7,2.6,27,-1,9.5,-6,46],[4.5,2.6,25,-1,10.5,-6,46],t=>{const u=(t-BB.g3)/(b2-BB.g3);s.burung.visible=true;s.burung.set(t,[mix(-6,-1,u),mix(17,13.5,u),mix(-32,1,u)],[13,4.2,9],.12,1.35,.06)},{...sh(0,0,28),larut:.35});
 add(b2,b3,'makkah',[1.6,10.2,17,-.2,10.4,8,34],[1.0,10.2,16.2,-.2,10.4,8,33],t=>{s.ab.forEach((b,i)=>{b.visible=true;b.set({t,sd:i,x:[-.2,-2.3,1.9][i]+.12*S1(t*2+i),y:[9.65,10.6,10.9][i]+.16*S1(t*3+i*2),z:[8,6,5.4][i],s:1.15,ry:[.22,.30,.05][i],terbang:1,sayap:.45+.95*S1(t*12+i*1.6),condong:.10})});s.burung.visible=true;s.burung.set(t,[0,12.4,-9],[15,4,6],.1,1.1)},{...sh(0,8,10),larut:.25});
 // batu kecil jatuh, tentera berpatah balik
 const T0=b3-.2,p=t=>({maju:n0(t,T0+2.4,T0+3.2),pus:ss(0,1,(t-T0-1.0)/1.7),panik:n0(t,T0+.6,T0+1.2)*(1-.45*n0(t,T0+3.6,T0+5)),belalai:.8*n0(t,T0+.8,T0+1.3)*(1-n0(t,T0+2.8,T0+3.4))}),zt=t=>34+Math.max(0,t-T0-2.6)*2.6;
 add(b3,x1,'makkah',[-20,12,47,1.5,2.8,33,42],[-16,10.5,50,2,2.6,35,42],t=>{A();s.tentera(t,zt(t),p(t));s.burung.visible=true;s.burung.set(t,[-1,11.6,30],[12,1.6,8],.05,1.05);s.bt.visible=true;s.bt.set(t-T0-.1,10.5,0,38,12,9,3.4)},{...sh(0,34,22),larut:.3});
 add(x1,BB.g4+.15,'makkah',[7,2.2,30,0,2.6,46,42],[6,2.8,27,0,2.6,48,42],t=>{A();s.tentera(t,zt(t)+4,p(t));s.burung.visible=true;s.burung.set(t,[0,10,42],[12,2.2,7],0,1.05)},{...sh(0,46,24),larut:.35});
 // Kaabah tetap selamat
 add(BB.g4+.15,BB.g5+.35,'makkah',[-10,16,-22,0,3,30,42],[-12,18,-25,0,3.6,30,43],t=>{A();s.tentera(t,mix(72,88,(t-BB.g4)/5),{pus:1,panik:.3})},{...sh(0,34,52),larut:.4});
 add(BB.g5+.35,z,'makkah',[13,3.4,24,0,5.4,0,43],[-1,4.0,26.5,0,6.0,0,43],t=>{s.cy.visible=true;s.cy.position.set(0,0,-1);s.cy.scale.setScalar(1.25);s.cy.set(t,n0(t,BB.g5+.3,BB.g5+1.3));kel(t,0,8,3,9,8,.9*n0(t,BB.g5+.6,BB.g5+1.3));s.burung.visible=true;s.burung.set(t,[2,17,-16],[14,2.4,5],.9,1.1)},{...sh(0,2,22),larut:.45})}
 // ================= 4. jom berselawat =================
 {const[a,z]=v.selawat,s=set.lembah,c=[0,2.9,10.6,0,2.7,0,38],kk=(t,o,q)=>dua(t,{x:-3.15,z:.2,ry:.34,...o},{x:3.15,z:.2,ry:-.34,...q}),dd=(t,k=1)=>({L:G.dada(-1),R:G.dada(1),kepala:[.05*k,0,.05*S1(t*1.6)]});
 const mk0=t=>.12+.35*n0(t,BB.s2g,Zf('s2g'))+.45*n0(t,Mf('s3d'),Zf('s3d'))+.3*n0(t,BB.s4u,BB.s4u+4),cah=(t,k)=>{s.cy.visible=true;s.cy.position.set(-1,-1,-7);s.cy.scale.setScalar(1);s.cy.set(t,k);s.kupu(t,0,3.4,-1.5,1.2)};
 add(a,BB.s2,'lembah',[0,3.6,14.5,0,3.0,-2,40],c,t=>{cah(t,.7);dua(t,{L:G.buka(-1,-.12),R:G.dada(1),kepala:[-.03,.06,.05*S1(t*2)]},{L:G.dada(-1),R:G.buka(1,-.12),kepala:[-.03,-.06,.05*S1(t*2+1)]})},{...SL,sh:[0,0,-1,12],mekar:.12});
 // bacaan: ruang tengah untuk teks besar; kanak-kanak di kiri dan kanan
 const f=t=>{cah(t,.85);const o=set.lembah;o.mk.set(t,mk0(t));const p5=t>BB.s5-.05;kk(t,p5?{L:SR(-1,t),R:SR(1,t),...lj(t,.24,.9)}:dd(t),p5?{L:SR(-1,t+.3),R:SR(1,t+.3),...lj(t,.24,.9,.4)}:dd(t+.8));kel(t,0,3.6,-3,5.5,4.0,.35+.65*n0(t,Mf('s3d'),Mf('s3d')+.5))};
 add(BB.s2,BB.s4u,'lembah',c,[0,2.9,10.2,0,2.7,0,38],f,{sh:[0,0,-1,12],larut:.5});add(BB.s4u,z,'lembah',[0,2.9,10.2,0,2.7,0,38],[0,2.95,10.9,0,2.8,0,38],f,{sh:[0,0,-1,12]})}
 // ================= 5. rimba yang indah =================
 {const[a,z]=v.rimba,s=set.lembah,P=[[14,3.2,6,2,5,-34,44],[8,5.5,-6,-2,6,-46,44],[2,9.5,-13,-12,5.5,-52,46],[-6,15,4,-4,4,-46,46]],lalu=u=>{const q=clamp(u)*3,i=Math.min(2,Math.floor(q)),f=q-i,p=j=>P[clamp(j,0,3)];return P[0].map((_,c)=>{const a=p(i-1)[c],b=p(i)[c],d=p(i+1)[c],e=p(i+2)[c];return .5*(2*b+(d-a)*f+(2*a-5*b+4*d-e)*f*f+(3*b-a-3*d+e)*f*f*f)})};
 const hwn=t=>{hw('ga',0,{t,x:-7.5,z:-13,ry:.9,s:.95,kipas:1.2,belalai:[-1.0+.2*S1(t*1.6),-.5,1.6]});hw('ga',1,{t,x:-10.4,z:-14.5,ry:.7,s:.55,sd:3});hw('zi',0,{t,x:-13.5,z:-20,y:s.TY(-13.5,-20),ry:1.0,s:.95,kepala:[.2+.1*S1(t),0,.05*S1(t*1.2)]});hw('ze',0,{t,x:-3.6,z:-22,ry:.8,s:.95,kepala:[.5,0,0]});hw('ze',1,{t,x:-6.0,z:-24,ry:1.2,s:.95,sd:2})};
 const zz=BB.r2+.3;add(a,zz,'lembah',0,0,t=>{hwn(t);s.burung(t,[mix(13,-6,(t-a)/9),7.6+.4*S1(t),mix(-4,-24,(t-a)/9)],PI+.5,1.0);s.kupu(t,9,3.2,0);return lalu(ss(0,1,(t-a)/(zz-a))*.6+.4*(t-a)/(zz-a))},{...sh(-2,-14,34),mekar:.9});
 add(zz,BB.r3+.3,'hutan',[-1.8,2.6,8.6,0,3.3,-3,42],[1.6,2.8,8.0,.2,3.4,-3,42],t=>{const u=(t-zz);hw('mo',0,{t,...PM.duduk(t,0),x:-.9,y:atasD(-.9),z:.06,...PM.lambai(t,1),buka:.3});hw('mo',1,{t,...PM.gantung(),x:1.3,y:atasD(1.3)-.24,z:.24,rz:.34*S1(t*3),KL:[-.17+.12*S1(t*3.1),-.36,.16],KR:[.17+.12*S1(t*3.1),-.36,.16],buka:.4});void u},{...sh(0,-1,13),larut:.45});
 add(BB.r3+.3,z,'lembah',[-2,4.2,14,0,5.6,-22,44],[1,4.8,17.5,0,6.4,-22,45],t=>{hwn(t);s.burung(t,[mix(-14,12,(t-BB.r3)/6),10.8+.4*S1(t),-13],PI/2,1.25);s.kupu(t,0,3,3,1.3);s.cy.visible=true;s.cy.position.set(-2,0,-14);s.cy.scale.setScalar(1.4);s.cy.set(t,.8);kel(t,0,5,-4,8,5,.9)},{...sh(0,-9,34),mekar:1,larut:.45})}
 // ================= 6. lima haiwan =================
 const LJ=(o,s)=>o.langkah*s,SV=(x,z,r=12)=>sh(x,z,r);
 {const[a,z]=v.hsi,n=Mf('nsi');
 add(a,BB.nsi+.6,'savana',[-9,6.5,17,0,2.6,-7,42],[7,5.0,15,1,2.7,-7,41],t=>{hw('zi',0,{t,x:-4.6,z:-6.5,ry:.5,kepala:[.05,.1*S1(t),.06*S1(t*1.3)]});hw('ga',0,{t,x:4.6,z:-6.5,ry:-.5,s:1.05,kipas:1.3});hw('ga',1,{t,x:7.4,z:-4.8,ry:-.7,s:.55,sd:2});hw('ze',0,{t,x:9.8,z:-10,ry:-.9});hw('ze',1,{t,x:12,z:-9,ry:-.7,sd:2});hw('si',0,{t,x:0,z:-2.0,ry:.1,kepala:[0,.2*S1(t*.8),.05*S1(t*2)]});hw('zi',1,{t,x:-13,z:-19,ry:1.2,sd:3})},{...sh(0,-5,19)});
 // singa berjalan gagah ke arah kamera
 const Z0=-13,L=LJ(HW.si[0],1.08),t0=BB.nsi+.6,vv=1.55,z1=t=>Z0+Math.min(t-t0,(Zf('nsi')+.9-t0))*vv,hn=Zf('nsi')+.9,au=t=>Math.min(n0(t,Zf('usi')+.05,Zf('usi')+.35),1-n0(t,Zf('usi')+1.5,Zf('usi')+1.9));
 const sg=t=>{const j=t<hn,k=au(t);return hw('si',0,{t,s:1.08,x:0,z:z1(t),ry:.0,...(j?{jalan:(z1(t)-Z0)/L}:{kepala:[-.20*k,.12*S1(t*1.2)*(1-k),(.10*S1(t*2.6))*(1-k)],buka:1.8*k,condong:-.05*k}),kibas:1.4})};
 add(t0,hn,'savana',[-3.2,1.35,-.8,0,1.9,-8,40],[-2.0,1.45,-1.6,0,1.9,-8,38],sg,{...SV(0,-9),larut:.35});const ze=z1(hn);
 add(hn,z,'savana',[-1.6,2.2,ze+6.2,0,1.95,ze,36],[.6,2.1,ze+5.0,0,2.0,ze,35],t=>{sg(t);const q=au(t);return q>.1?mk([-1.6,2.2,ze+6.2,0,1.95,ze,36],[.6,2.1,ze+5.0,0,2.0,ze,35],(t-hn)/(z-hn)).map((c,i)=>i===4?c+.05*q*S1(t*47):c):undefined},{...SV(0,-7),larut:.25})}
 // zirafah memakan daun akasia
 {const[a,z]=v.hzi,X=-3.0,ZZ=-2.0,mm=a+3.1,f=t=>{const ky=.45+.45*S1(t*9),o=hw('zi',0,{t,x:X,z:ZZ,ry:-1.05,kepala:[-.06+.05*S1(t*1.7),.10*S1(t*.9),.06*S1(t*1.4)],buka:ky*.6,kibas:1.6});const p=tgk(o,.02,1.82,1.36);on(dn).position.copy(p);dn.rotation.set(.5+.25*ky,-.6,.2);dn.scale.setScalar(1.7);set.savana.ak[0].rotation.z=.012*S1(t*5)};
 add(a,mm,'savana',[1.5,2.0,11.5,-3.0,3.4,-2,40],[.8,3.2,10.2,-3.2,3.9,-2,38],f,SV(-3.4,-2,13));add(mm,z,'savana',[-1.0,4.4,5.4,-3.9,5.0,-1.8,40],[-.5,3.9,7.8,-3.6,4.4,-1.8,40],f,{...SV(-3.4,-2,13),larut:.35})}
 // gajah menyembur air dengan belalai
 {const[a,z]=v.hga,X=KS.x+4.7,ZZ=KS.z+2.0,r0=Zf('uga')+.05,w1=Zf('nga')+.6,f=t=>{const k=Math.min(n0(t,r0-.4,r0),1-n0(t,r0+2.1,r0+2.5)),c=Math.min(n0(t,a+.6,a+1.2),1-n0(t,w1,w1+.6)),o=(set.savana.ak[0].visible=false,hw('ga',0,{t,x:X,z:ZZ,ry:mix(-.75,.15,n0(t,w1,w1+.8)),s:1.1,belalai:mk(mk([-1.05+.12*S1(t*2),-.55,1.5],[-.55,-.10,.35],c),[.15+.05*S1(t*9),1.25,.5],k),kepala:[.10*c-.22*k,0,.05*S1(t*2)],buka:.7*k,kipas:1.2+k}));o.updateMatrixWorld(true);const p=o.hujung.getWorldPosition(new T.Vector3());if(t>r0&&t<r0+2.3)for(let i=0;i<3;i++)pr(i,p,md((t-r0)/.66+i/3,1),1.7);if(c>.5)pr(0,new T.Vector3(p.x,.08,p.z),md(t*1.3,1),.7);hw('ga',1,{t,x:X+3.7,z:ZZ+1.0,ry:-.55,s:.56,sd:4,kipas:1.5,kepala:[-.15*k,0,.12*S1(t*3)],belalai:[-.9+.8*k,-.4+1.0*k,1.2]})};
 add(a,w1+.2,'savana',[X-6.5,3.4,ZZ+9.5,X,2.4,ZZ,40],[X-4.0,3.1,ZZ+9.0,X+.4,2.4,ZZ,39],f,SV(X,ZZ,13));add(w1+.2,z,'savana',[X+.5,2.7,ZZ+8.6,X+.9,2.8,ZZ,39],[X+1.8,2.6,ZZ+9.4,X+1.0,3.0,ZZ,41],f,{...SV(X,ZZ,13),larut:.3})}
 // zebra berjalan bersama kumpulan
 {const[a,z]=v.hze,L=LJ(HW.ze[0],1),V0=1.35,f=t=>[[0,0],[-3.4,-1.9],[-6.6,.3],[-3.0,2.2]].forEach(([x,q],i)=>{const X=-1.6+x+(t-a)*V0;hw('ze',i,{t,sd:i,x:X,z:-2.6+q,ry:PI/2-.05,jalan:(t-a)*V0/L+i*.29,kepala:[.04+.05*S1(t*1.5+i),i?0:.45*n0(t,BB.uze,BB.uze+.6),.04*S1(t*2+i)],kibas:1.5});if(i===3)return}),c=(t,o)=>{const X=-1.6+(t-a)*V0;return[X+o[0],o[1],o[2],X+o[3],o[4],o[5],o[6]]};
 const m=BB.uze-.05;add(a,m,'savana',0,0,t=>{f(t);return c(t,mk([1.5,2.6,10.4,-2.2,1.9,-2.6,40],[-.6,2.6,10.0,-2.4,1.9,-2.6,40],(t-a)/(m-a)))},{...SV(1,-2,14)});add(m,z,'savana',0,0,t=>{f(t);return c(t,mk([2.6,2.0,3.2,.1,1.95,-2.6,38],[3.0,2.3,6.0,-1.0,1.9,-2.6,40],ss(0,1,(t-m)/(z-m))))},{...SV(5,-2,14),larut:.3})}
 // monyet bergayut dari satu tempat ke tempat lain pada dahan
 {const[a,z]=v.hmo,HP=[-2.2,-.5,1.4,2.9],T1=1.55,f=t=>{mt.goyang(t);const u=(t-a-.3)/T1,q=clamp(u,0,2.999),i=Math.floor(q),e=q-i,g=e<.62?0:(e-.62)/.38,x=mix(HP[i],HP[i+1],ss(0,1,g)),y=mix(atasD(HP[i]),atasD(HP[i+1]),g)-.24-.30*S1(PI*g);const ak=u>=3,Y=ak?atasD(2.9)-.24:y,XX=ak?2.9:x,rz=ak?.46*S1((t-a)*3.4):g>0?.35*C1(PI*g):.50*S1(e/.62*2*PI*.75+.3);hw('mo',0,{t,...PM.gantung(),x:XX,y:Y,z:.24,s:1,rz,KL:[-.17+.16*S1(t*3.4),-.36,.16],KR:[.17+.16*S1(t*3.4+.6),-.36,.16],buka:.45,kening:.5,...(ak&&t>Zf('umo')?{R:[.62+.07*S1(t*8),.72,.30]}:{})});hw('mo',1,{t,sd:2,...PM.duduk(t,1),x:.55,y:atasD(.55),z:-.02,...(t>Zf('umo')?PM.sorak(t):PM.tepuk(t)),buka:.4});hw('mo',2,{t,sd:4,...PM.duduk(t,3),x:-1.5,y:atasD(-1.5),z:-.04,...PM.lambai(t,-1),buka:.25});return XX};
 add(a,BB.umo,'hutan',[-2.6,1.7,7.4,-1.2,2.35,0,39],[-.9,1.7,7.0,.2,2.35,0,38],t=>{f(t)},sh(0,0,11));add(BB.umo,z,'hutan',0,0,t=>{const x=f(t),w=n0(t,z-2.4,z-1.4);return mk([x*.6+.2,1.9,7.4,x*.7,2.6,0,38],[.9,2.0,8.4,.8,2.5,0,40],w)},{...sh(0,0,11),larut:.3})}
 // semua haiwan bersama
 const ram=(t,e=0,dz=0)=>{const j=i=>.28*e*A1(S1((t+i*.21)*PI/.62));hw('zi',0,{t,x:-4.9,z:-3.8+dz,ry:.35,y:.6*j(0),s:.92,kepala:[.05,0,.10*S1(t*(1.3+2*e))]});hw('ga',0,{t,x:4.5,z:-3.6+dz,ry:-.32,y:.4*j(1),s:1.0,kipas:1.4,belalai:mk([-1.08,-.55,1.5],[-.15+.3*S1(t*4),.8,.9],e)});hw('si',0,{t,x:-1.7,z:-1.0+dz,ry:.15,y:j(2),s:.95,buka:.5*e,kepala:[0,0,.08*S1(t*2.4)]});hw('ze',0,{t,x:1.55,z:-1.5+dz,ry:-.30,y:j(3),s:.95,kepala:[0,0,.08*S1(t*2+1)]});hw('mo',0,{t,x:.1,z:.55+dz,s:1.05,y:1.2*j(4),...(e>.3?PM.sorak(t):PM.lambai(t,1)),buka:.4,kepala:[0,0,.07*S1(t*2.4)]})};
 const ramT=(t,e=.5)=>{const j=i=>.26*e*A1(S1((t+i*.21)*PI/.62));hw('zi',0,{t,x:-5.1,z:-5.4,ry:.35,y:.6*j(0),s:.92,kepala:[.05,0,.10*S1(t*(1.3+2*e))]});hw('ga',0,{t,x:3.9,z:-5.6,ry:-.30,y:.4*j(1),s:1.0,kipas:1.4,belalai:mk([-1.08,-.55,1.5],[-.15+.3*S1(t*4),.8,.9],e)});hw('si',0,{t,x:-3.0,z:-2.0,ry:.25,y:j(2),s:.95,buka:.5*e,kepala:[0,0,.08*S1(t*2.4)]});hw('ze',0,{t,x:2.9,z:-2.3,ry:-.35,y:j(3),s:.95,kepala:[0,0,.08*S1(t*2+1)]});hw('mo',0,{t,x:0,z:-.9,s:1.1,y:1.2*j(4),...PM.sorak(t),buka:.4,kepala:[0,0,.07*S1(t*2.4)]})};
 {const[a,z]=v.ramai;add(a,z,'savana',[-1.5,2.8,11.5,0,2.5,-2,40],[.6,2.9,12.8,0,2.8,-2,41],t=>{ram(t,n0(t,kt('h9',/ciptaan/i),kt('h9',/ciptaan/i)+.5));kel(t,0,4.6,-2.4,7,4,.9)},sh(0,-2,14))}
 // ================= 7. montaj keindahan ciptaan =================
 {const[a,z]=v.indah,s=set.lembah,c1=BB.i1+1.0+2.45,c2=BB.i2+.2,Q=[a,c1,c2,mix(c2,BB.i3,.5),BB.i3+.15,mix(BB.i3,BB.i4,.52),BB.i4+.25,z];
 // rama-rama hinggap pada bunga
 add(Q[0],Q[1],'lembah',[-3.2,1.9,6.0,-3.9,1.45,1.4,34],[-3.1,1.8,4.9,-3.9,1.5,1.4,33],t=>{bg.forEach((b,i)=>{on(b).position.set([-4.0,-5.3,-2.9][i],0,[1.5,.7,.9][i]);b.scale.setScalar([1,.9,.85][i]);b.rotation.z=.05*S1(t*1.6+i)});const u=ss(0,1,(t-a)/2.1),r=on(rk[0]),e=t-a-2.1,kp=u<1?t*9:t*2.2;r.set(0,mix(-1.6,-4.0,u)+.35*S1(u*7)*(1-u),mix(2.9,1.92,u)+.25*S1(u*9)*(1-u),mix(2.6,1.62,u),mix(-1.6,-.3,u));const w=.25+1.0*A1(S1(kp));r.children[0].rotation.z=-w;r.children[1].rotation.z=w;r.scale.setScalar(1.25);void e;const q=on(rk[1]);q.set(t,-5.4+.7*S1(t*.9),2.5+.25*S1(t*1.4),.2,1.0)},{...sh(-4,1,8),mekar:0});
 add(Q[1],Q[2],'lembah',[-5,6.5,9,1,9.0,-16,42],[-1,6.8,9,3,9.0,-16,42],t=>s.burung(t,[mix(-9,9,(t-Q[1])/(Q[2]-Q[1])),9.0+.3*S1(t*1.3),-5],PI/2,1.3),{...sh(0,-6,20),mekar:1,larut:.35});
 add(Q[2],Q[3],'air',[-.8,2.2,7.8,0,2.2,-1,42],[.7,2.1,7.0,0,2.2,-1,42],()=>{},{...sh(0,-1,11),larut:.35});
 // gajah bersama anaknya
 const L=HW.ga[0].langkah;add(Q[3],Q[4],'savana',[4.6,2.2,7.6,.4,1.9,-3,40],[3.4,2.1,7.2,1.3,1.8,-3,39],t=>{const d=(t-Q[3])*1.0;hw('ga',0,{t,x:-1.6+d,z:-3.6,ry:PI/2-.12,s:1.1,jalan:d/(L*1.1),belalai:[-.95+.10*S1(t*1.4),-.35,.9],kipas:1.2});hw('ga',1,{t,x:1.5+d,z:-1.9,ry:PI/2-.35,s:.54,jalan:d/(L*.54)+.3,kipas:1.7,belalai:[-.5+.35*S1(t*2.6),.1+.4*S1(t*2),.8],buka:.35,sd:3})},{...sh(0,-3,12),larut:.35});
 // singa berehat di bawah pokok
 add(Q[4],Q[5],'savana',[-1.2,1.9,5.0,-4.4,1.5,-1.6,37],[-1.9,1.8,3.8,-4.4,1.35,-1.6,36],t=>{baring(HW.si[0],{t,x:-4.4,z:-1.7,ry:-.42,s:1.05,kepala:[.04+.05*S1(t*1.1),.12*S1(t*.7),.05*S1(t*.9)],kibas:.8,kelip:.75,buka:.5*Math.max(0,S1((t-Q[4]-1)*1.6))});on(HW.si[0])},{...sh(-4,-2,10),larut:.35});
 // zirafah berjalan di padang rumput
 const Lz=HW.zi[0].langkah;add(Q[5],Q[6],'savana',[1,2.6,12,-.5,3.3,-6,42],[2.2,2.8,12,1.4,3.4,-6,42],t=>{const d=(t-Q[5])*1.5;hw('zi',0,{t,x:-3.2+d,z:-5.6,ry:PI/2-.05,jalan:d/Lz,kibas:1.4});hw('zi',1,{t,x:-7.4+d,z:-8,ry:PI/2,s:.8,jalan:d/(Lz*.8)+.4,sd:2})},{...sh(0,-6,14),larut:.35});
 add(Q[6],z,'lembah',[0,2.9,11.2,0,2.7,-1,40],[0,3.4,13.4,0,3.4,-3,42],t=>{dua(t,{L:SR(-1,t),R:SR(1,t),...lj(t,.24,.95)},{L:SR(-1,t+.3),R:SR(1,t+.3),...lj(t,.24,.95,.45)});s.kupu(t,0,3.4,-1.5,1.3);s.burung(t,[mix(-10,10,(t-Q[6])/7),9.5,-12],PI/2,1.2);kel(t,0,3.8,-2,6,4,1)},{...sh(0,-1,13),mekar:1,larut:.4})}
 // ================= 8. cabaran =================
 {const[a,z]=v.cabar;add(a,z,'lembah',[-.6,2.7,9.6,0,2.4,0,36],[.4,2.6,8.2,0,2.4,0,35],t=>{set.lembah.kupu(t,0,3.2,-1);const k=t>kt('c1',/jom/i)-.15;dua(t,k?{L:SR(-1,t),R:SR(1,t),...lj(t,.34,.8)}:{L:G.pinggang(-1),R:TJ(1,.30,.85,.16)},k?{L:SR(-1,t+.2),R:SR(1,t+.2),...lj(t,.34,.8,.4)}:{ry:-.4,L:G.dada(-1),R:G.dada(1)});if(k)kel(t,0,3.6,-1,3.4,2.6,1)},{...SL,mekar:1})}
 // ================= 9. penutup =================
 {const[a,z]=v.tutup,s=set.lembah,m=set.makkah,k1=kt('z1',/kelahiran/i)-.4,k2=kt('z1',/kisah/i)-.35,k3=kt('z1',/keindahan/i)-.35,h1=kt('z2',/berselawat/i)-.4,h2=kt('z2',/bersyukur/i)-.35,h3=kt('z2',/menyayangi/i)-.35;
 add(a,k1,'lembah',[0,3.2,12.5,0,2.8,-1,39],[0,2.9,10.4,0,2.5,0,37],t=>{s.kupu(t,0,3.3,-1);dua(t,{L:LB(-1,t),R:G.pinggang(1)},{R:LB(1,t+.4),L:G.pinggang(-1)})},{...SL,mekar:1});
 add(k1,k2,'makkah',[-19,14,39,-3,12.5,-12,45],[-14,12,36,-2,11.6,-12,44],t=>{m.cy.visible=true;m.cy.position.set(-2,0,-6);m.cy.scale.setScalar(1.7);m.cy.set(t,.75)},{...sh(0,0,48),wk:'fajar',m:.5,hi:1.2,larut:.4});
 add(k2,k3,'makkah',[7,7.6,64,0,4.4,12,38],[4.6,7.0,61,0,4.6,12,38],t=>{m.gj.forEach(g=>g.visible=true);m.as.forEach(q=>q.visible=true);m.tentera(t,40-(t-k2)*.9);m.burung.visible=true;m.burung.set(t,[0,15,mix(2,16,(t-k2)/3)],[13,2.4,7],.05,1.2)},{...sh(0,28,38),larut:.35});
 add(k3,BB.z2+.15,'savana',[-2,3.0,13.0,0,2.8,-2,41],[1,3.0,12.4,0,2.8,-2,40],t=>ram(t,0),{...sh(0,-2,14),larut:.4});
 const dd=(t)=>({L:G.dada(-1),R:G.dada(1),kepala:[.04,0,.05*S1(t*1.6)]});
 add(BB.z2+.15,h1,'lembah',[1.5,2.7,8.4,.1,2.4,0,36],[1.0,2.7,7.9,.1,2.4,0,36],t=>{s.kupu(t,0,3.2,-1);dua(t,{L:G.pinggang(-1),R:G.jari(1),kepala:[-.02,.06,.05*S1(t*2)]},{L:G.buka(-1,-.15),R:G.dada(1),kepala:[-.02,-.06,.05*S1(t*2+1)]})},{...SL,mekar:1,larut:.4});
 add(h1,h2,'lembah',[-.8,2.8,8.6,0,2.4,0,36],[-.4,2.8,8.0,0,2.4,0,36],t=>{s.kupu(t,0,3.2,-1);s.cy.visible=true;s.cy.position.set(0,0,-6);s.cy.scale.setScalar(1);s.cy.set(t,.8);dua(t,dd(t),dd(t+.9));kel(t,0,3.4,-1.2,3.6,2.6,.8)},{...SL,mekar:1,larut:.35});
 add(h2,h3,'lembah',[.8,2.7,7.8,0,2.35,0,35],[.4,2.7,7.2,0,2.35,0,35],t=>{const p={L:TD(-1,t),R:TD(1,t),kepala:[.10,0,.025*S1(t*1.2)],mata:[0,-.18],senyum:.7};dua(t,p,{...p,kepala:[.10,0,.02*S1(t*1.2+1)]})},{...SL,mekar:1,larut:.35});
 // menyayangi makhluk: arnab di antara mereka
 add(h3,BB.z3+.1,'lembah',[-.3,2.3,7.4,0,1.7,.2,36],[.2,2.2,6.7,0,1.65,.2,35],t=>{s.kupu(t,0,2.8,-1);const o=on(HW.ar[0]);o.set({t,x:0,z:.75,s:1.15,ry:.1*S1(t*.8),telinga:.1*S1(t*5),kepala:[-.12,.15*S1(t*1.1),.06*S1(t*2)]});const P=(d)=>({ry:d*1.0,bongkok:.42,kepala:[.22,d*.1,.04*S1(t*2)],[d>0?'R':'L']:{v:[-d*.02+d*.10,-.30+.05*S1(t*3.2),.72],pol:[d*.6,-1,-.1],tapak:[0,-1,.1],arah:[0,-.2,1],b:'buka'}});dua(t,{x:-1.35,z:.35,...P(1)},{x:1.35,z:.35,...P(-1)})},{...SL,mekar:1,larut:.35});
 add(BB.z3+.1,BB.z4+.1,'lembah',K2,[0,2.8,9.0,0,2.4,0,36],t=>{s.kupu(t,0,3.2,-1);dua(t,{L:SR(-1,t),R:SR(1,t),...lj(t,.36,.8)},{L:SR(-1,t+.2),R:SR(1,t+.2),...lj(t,.36,.8,.4)});kel(t,0,3.6,-1.2,3.4,2.6,1)},{...SL,mekar:1,larut:.3});
 add(BB.z4+.1,z,'lembah',[0,3.2,12.0,0,3.3,-2,42],[0,3.9,15.0,0,4.2,-3,44],t=>{ramT(t,.5);s.burung(t,[mix(-13,12,(t-BB.z4)/7),10.5,-15],PI/2,1.3);s.kupu(t,0,3.2,1.5,1.3);dua(t,{z:1.4,x:-1.25,L:LB(-1,t),R:G.pinggang(1),...lj(t,.12,.9)},{z:1.4,x:1.25,R:LB(1,t+.4),L:G.pinggang(-1),...lj(t,.12,.9,.45)});kel(t,0,5.2,-3,8,4.5,1)},{...sh(0,-2,17),mekar:1,larut:.4})}
 // ================= latar bergelung =================
 const gy=(r,u)=>r*S1(u*2*PI);
 loop('latarM','makkah',u=>[gy(1.4,u),9,38,0,5.2,0,40],t=>{},sh(0,4,34));
 loop('latarB','makkah',u=>[gy(1.0,u),2.6,27,0,9.0,-6,46],(u,t)=>{const s=set.makkah;s.burung.visible=true;s.burung.set(t,[0,14,-6],[16,4,9],.2,1.3)},sh(0,0,28));
 loop('latarR','savana',u=>[gy(.7,u),3.2,15,0,3.4,-2,42],(u,t)=>ram(t,.12),sh(0,-2,15));
 loop('latarZ','savana',u=>[gy(.5,u)+1.0,3.0,11.5,.2,3.5,-2,41],(u,t)=>{hw('zi',0,{t,x:-3.0,z:-2.4,ry:.55,kepala:[.04,.1*S1(t*1.6),.06*S1(t*1.57)]});hw('zi',1,{t,x:4.6,z:-6.5,ry:-.6,s:.9,sd:3,kepala:[.05,0,.07*S1(t*1.57)]})},sh(0,-3,13));
 loop('latarT','lembah',u=>[gy(.5,u),3.1,12.0,0,3.4,-3,42],(u,t)=>{set.lembah.kupu(t,0,3.6,-1,1.5)},{...sh(0,-2,15),mekar:1});
 loop('pesta','lembah',u=>[gy(.8,u),3.0,11.2,0,2.7,-1,39],(u,t)=>{ramT(t,.6);set.lembah.kupu(t,0,3.4,-1,1.3);dua(t,{L:SR(-1,t),R:SR(1,t),...lj(t,.34,1)},{L:SR(-1,t+.3),R:SR(1,t+.3),...lj(t,.34,1,.5)});kel(t,0,4.0,-1.5,5,3.4,1)},{...sh(0,-2,16),mekar:1});
 return B};
