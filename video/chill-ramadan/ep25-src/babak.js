// Babak Episod 25 "Kucing Surau". Sahabat Nabi tidak dilakonkan: hanya bekas air, perigi dan haiwan. Komen "// i: ..." dipakai untuk jadual skrip.
Object.assign(PB,{
tkp:()=>{const g=new T.Group(),k=new K(),w=0xf2e4d0,c=0x9a5a34,W2=6,H=11;for(const[x,y,a,b]of[[-3.6,0,4.2,H],[3.6,0,4.2,H],[0,0,3.0,3.0],[0,6.6,3.0,H-6.6]])k.b(a,b,.3,w,x,y,-.2,{r:.85});for(const u of[-1,1])k.b(.26,3.9,.5,c,u*1.5,2.85,0,{r:.6});for(const y of[2.80,6.5])k.b(3.4,.26,.7,c,0,y,.05,{r:.6});k.b(3.0,3.6,.05,0x241a50,0,3.0,-.9,{e:.5,r:1});g.add(k.jadi());const P=[-1,1].map(u=>{const p=new T.Group(),q=new K();q.b(1.36,3.44,.12,0x2f8f6a,-u*.68,0,0,{r:.6});for(let i=0;i<5;i++)q.b(1.1,.14,.16,0x25755a,-u*.68,.4+i*.62,.02,{r:.6});p.add(q.jadi());p.position.set(u*1.38,3.06,.12);g.add(p);return p});g.set=(v=1)=>P.forEach((p,i)=>p.rotation.y=(i?1:-1)*2.1*v);return g},
pt:()=>{const g=new T.Group(),k=new K(),c=0x9a5a34,w=0xf2e4d0;for(const u of[-1,1]){k.b(4,11,.3,w,u*4.1,0,-.2,{r:.85});k.b(.3,7.2,.5,c,u*2.0,0,0,{r:.6})}k.b(4.3,3.9,.3,w,0,7.2,-.2,{r:.85});k.b(4.3,.3,.6,c,0,7.0,0,{r:.6});k.b(4,7,.05,0x241a50,0,0,-.9,{e:.5,r:1});g.add(k.jadi());const p=new T.Group(),q=new K();q.b(3.7,6.9,.16,0x2f8f6a,1.85,.05,0,{r:.6});for(const y of[.7,3.9])q.b(2.8,2.4,.2,0x25755a,1.85,y,.02,{r:.6});q.a(new T.SphereGeometry(.17,14,10),0xf3cf7a,3.35,3.4,.2,{m:.35,r:.3});p.add(q.jadi());p.position.set(-1.85,0,.1);g.add(p);g.set=(v=0)=>p.rotation.y=-1.9*v;return g},
anj:()=>{const g=new T.Group(),k=new K(),c=0xb98858,p=0xf4e4cc,d=0x7a5232;k.a(new T.SphereGeometry(.7,24,16),c,0,1.05,-.3,{s:[.85,.85,1.45],r:.9});for(const u of[-1,1])for(const v of[.45,-1.0])k.c(.15,.17,.8,u*v>0?c:p,u*.36,0,v,{r:.9},14);k.tb([[0,1.3,-1.25],[0,1.75,-1.6],[.1,2.1,-1.5]],.09,d,{r:.9},12,8);const H=new T.Group(),h=new K();h.a(new T.SphereGeometry(.56,24,18),c,0,.1,0,{r:.9});h.a(new T.SphereGeometry(.30,18,12),p,0,-.06,.48,{s:[1,.8,1.05],r:.9});h.a(new T.SphereGeometry(.10,12,8),0x2a1812,0,.06,.78,{s:[1.3,.9,.8],r:.3});for(const u of[-1,1])h.a(new T.SphereGeometry(.24,14,10),d,u*.54,.05,-.02,{s:[.5,1.35,.8],rz:u*.25,r:.9});H.add(h.jadi());const e=WTm.mata(.62);e.position.set(0,.28,.42);H.add(e);const l=sph(.13,mat(0xf0788a),0,-.27,.62,[.8,.35,1.3]);H.add(l);H.position.set(0,1.85,.62);g.add(k.jadi(),H);g.set=(t=0,m=0)=>{H.rotation.x=.55*m+.05*S1(t*9)*m;H.position.y=1.85-.55*m;H.position.z=.62+.25*m;l.scale.z=1.3+.5*S1(t*14)*m;e.set(m>.5?.6:kelip(t,2))};return g}});
const WTm=await import('/enjin/watak.js');
const RN=(o={})=>LM({fk:1.5,lp:[lw(0,8,10,0x9aa8ff,26,34),lw(0,6,-8,W1,20,26),lw(-9,7,6,0x7a88ff,18,36)],...o});
const SR=(o={})=>({sh:[0,3,3,18],bl:[.16,.40,-1],br:.045,lp:LS2,...o});
const hj=(t,k=1,z=4)=>letak('hjn',0,0,z).set(t,k);
const oyen=(t,x,z,s=.62,ry=0,o={},y=0)=>{const q=letak('kuc',x,y,z,s,ry);q.set({t,buka:kelip(t,3),...o});return q};
const jln=(t,f=7)=>({y:.10*Math.abs(S1(t*f)),kaki:.5+.5*S1(t*f)});
const payung=(x,z,ry,sk,rz=0)=>{const h=dunia(x,z,ry,sk,[.52,1.72,.72]);letak('pyg',h[0],h[1]+2.12,h[2],.72,0,.05,rz)};
const PGp={hR:[.52,1.72,.72],pR:[1,-.4,0]};
const lampuT=(t,x,z,ry,k=1)=>lt(t,x,z,ry,1.28,k);
const gd=()=>({cam:[[3.5,10,-20,0,21,-100,45],[1.4,10.3,-23,0,22,-100,44]],sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]});
const TM=(o={})=>({sh:[0,2,-1,14],bl:[-.3,.6,-1],br:.045,lp:[lw(0,8,8,0x8a94ff,30,34),lw(-6,6,-8,0x6a7aff,18,30),lw(6,6,2,0x9a90ff,14,28)],...o});
export default [
['T','laman',t=>{oyen(t,0,6.6,1.0,.1*S1(t),{kaki:.5,mul:.15});letak('mkO',1.7,0,7.4,.8,-.1);return cam3(t,0,3.5,[-1.2,6.6,18.6,0,4.6,4,45],[.3,6.2,17.2,0,4.4,4,45])},LM()],
// 0: Surau ini ada seekor kucing: Oyen
[0,'laman',(t,u)=>{oyen(t,mix(4.6,0,ss(0,.75,u)),5.0,.95,u<.75?-1.2:0,{},u<.75?.12*Math.abs(S1(t*9)):0);return kam(u,[2.0,8.4,28,0,7.2,-4,46],[.4,7.0,22,0,5.6,0,45])},LM({g:()=>({})})],
[[0,'Nama'],'laman',(t,u)=>{oyen(t,0,5.4,1.15,0,{kaki:.9*lam(t,m(0,'Oyen'),.25)*(.75+.25*S1(t*10)),mul:.5*lam(t,m(0,'Oyen'),.2),hx:-.05});return kam(u,[-1.0,4.8,11.6,0,2.9,5,42],[0,4.6,10.8,0,2.9,5,42])},LM()],
// 1: Tak pernah ponteng tarawih
[1,'surau',(t,u)=>{saf([-9.4,-5.6,-1.8],8,()=>1);saf([2.4],7,i=>i===3?0:1);oyen(t,0,2.4,.95,PI,{hx:.1});return kam(u,[-3.0,8.8,14.6,0,3.4,1,43],[-.8,8.0,12.6,0,3.3,1,43])},SR()],
// 2: Orang berdiri dia lalu; orang duduk dia baring
[2,'surau',(t,u)=>{['L','AY','N'].forEach((n,i)=>org(n,t,{x:(i-1)*2.5,z:-2,...qiam}));const x=mix(-3.4,3.0,u);oyen(t,x,.8,.72,PI/2-.25,{},.10*Math.abs(S1(t*9)));return kam(u,[1.2,5.8,12.0,0,3.5,-1,43],[.2,5.6,11.0,0,3.5,-1,43])},SR()],
[[2,'Orang#2'],'surau',(t,u)=>{['L','AY','N'].forEach((n,i)=>org(n,t,{...duduk,...pangku,x:(i-1)*2.6,z:-2,hx:.1,look:[(1-i)*.3,-.5],mouth:.05,brow:i?.5:.2}));letak('kucT',.2,.05,1.2,1.05,.2+.03*S1(t*2)).set?.(t);return kam(u,[-1.4,6.0,10.4,0,2.7,-.6,43],[-.2,5.6,9.4,0,2.7,-.6,43])},SR()],
// 3: Masa moreh dia paling khusyuk
[3,'dalam',(t,u)=>{letak('mejaR',0,0,-4.8,1.1);letak('nasi',0,1.0,-4.6,.85);letak('ik',-1.5,1.35,-4.7,.4);oyen(t,0,-7.3,1.2,0,{buka:1,look:[0,-.75+.05*S1(t*3)],hx:.18,mul:.12});return kam(u,[1.2,5.2,1.4,0,3.0,-6.2,43],[.1,4.9,.4,0,3.0,-6.2,42])},DO()],
// 4: Ada seorang tak suka: Angah
[4,'surau',(t,u)=>{org('L',t,{x:0,z:0,ry:.12,hL:[.22,1.42,.78],hR:[-.22,1.55,.70],pL:[-1,-.4,0],pR:[1,-.4,0],mouth:0,marah:.85,brow:.1,look:[.4,-.4]});oyen(t,1.75,2.0,.55,-.4,{look:[-.4,.4]});return kam(u,[-1.2,5.2,8.4,0,3.7,0,42],[-.1,4.9,7.4,0,3.7,0,42])},SR()],
// 5: "Syuh!"
[5,'surau',(t,u)=>{org('L',t,{x:-1.2,z:.2,ry:.55,hR:[.55,1.5+.3*S1(t*18),1.25],pR:[1,-.3,0],hL:[-.55,1.2,.4],mouth:ucap(t,5,0,undefined,.35),mm:.7,marah:.9,brow:.2,look:[.5,-.4],lean:.05});oyen(t,1.45,1.6,.78,-.6,{look:[-.5,.4]});return kam(u,[1.2,5.2,8.8,0,3.4,.5,42],[.4,5.0,8.2,0,3.4,.5,42])},SR()],
// 6: Oyen pandang; tak faham bahasa
[6,'surau',(t,u)=>{const k=lam(t,m(6,'Oyen#2'),.4);const o=oyen(t,0,1,1.25,0,{look:[-.2,.35]});o.rotation.z=.10*k;const b=(t-m(6,'Oyen#2'));return kam(u,[.9,4.9,8.0,0,3.1,1,42],[0,4.7,6.9,0,3.1,1,41])},SR()],
// 7: Malam kedua tutup pintu; Oyen masuk ikut tingkap
[7,'surau',(t,u)=>{letak('pt',0,0,-2.2,1).set(1-lam(t,m(7,'tutup'),.4));org('L',t,{x:1.35,z:.2,ry:-.5,hL:[-.75,1.6,.95],pL:[-1,-.3,0],hR:[.5,1.1,.5],mouth:.15,marah:.35,brow:.6,look:[-.4,.1]});return kam(u,[-1.2,5.8,10.2,0,3.9,-1,43],[-.1,5.4,9.2,0,3.9,-1,43])},SR()],
[[7,'Oyen'],'surau',(t,u)=>{letak('tkp',0,0,-2.2,1).set(1);const v=ss(m(7,'masuk')-.2,m(7,'masuk')+.6,t);oyen(t,0,mix(-2.0,1.0,v),.85,0,{buka:1,mul:.2},mix(2.95,0,v*v)+.7*S1(PI*v));return kam(u,[1.3,5.4,9.6,0,3.7,-1,43],[.2,5.1,8.6,0,3.7,-1,43])},SR()],
// 8: Malam ketiga tutup tingkap; Oyen dah ada kat dalam
[8,'surau',(t,u)=>{letak('tkp',0,0,-2.2,1).set(1-lam(t,m(8,'tutup'),.4));org('L',t,{x:1.45,z:.3,ry:-.6,hL:[-.75,1.9,.95],pL:[-1,-.3,0],mouth:.15,marah:.4,brow:.6,look:[-.4,.2]});return kam(u,[-1.2,5.6,9.8,0,3.9,-1,43],[-.1,5.3,8.8,0,3.9,-1,43])},SR()],
[[8,'Oyen'],'surau',(t,u)=>{const k=lam(t,m(8,'dalam')-.2,.2);letak('tkp',0,0,-2.6,1).set(0);org('L',t,{x:1.1,z:-.2,ry:-.55,mouth:.5*k,mm:.4,brow:.6+.8*k,marah:-.2*k,look:[-.6,-.4],y:.16*S1(PI*clamp((t-m(8,'dalam')+.2)/.35)),hL:[-.7,1.2+.8*k,.5],hR:[.7,1.2+.8*k,.5]});oyen(t,-1.15,1.6,.80,.2,{mul:.2,kaki:.8});return kam(u,[1.0,5.2,8.8,0,3.4,.2,42],[.1,5.0,8.0,0,3.4,.2,42])},SR()],
// 9: Malam keempat diangkat, dihantar ke hujung kampung
[9,'taman',(t,u)=>{const z=mix(-2.4,2.6,u);org('L',t,{x:0,z,...jalan(t,6),hL:[-.38,1.15,.95],hR:[.38,1.15,.95],mouth:0,marah:.55,brow:.3});const h=dunia(0,z,0,1.3,[0,.82,1.12]);oyen(t,h[0],h[2],.46,0,{look:[0,.3]},h[1]);return kam(u,[1.6,5.8,14.6,0,4.0,0,43],[.4,5.4,13.6,0,3.9,2,43])},TM()],
[[9,'Hantar'],'taman',(t,u)=>{letak('kucT',99,0,0);oyen(t,0,.6,.75,0,{look:[0,.5],hx:-.12});const z=mix(5.0,10.5,u);org('L',t,{x:1.5,z,ry:.1,...jalan(t,6)});return kam(u,[-1.4,5.0,13.0,0,3.2,0,43],[-.4,4.8,12.4,0,3.0,0,43])},TM()],
// 10: Surau senyap, Angah senyum
[10,'surau',(t,u)=>{saf([-6.6,-2.8],7,()=>1);org('L',t,{x:0,z:2,ry:0,...qiam,mouth:0,brow:.8,marah:.2*lam(t,m(10,'Angah'),.3),look:[.4*S1(t*2),0],blink:t>m(10,'senyum')?.45:1});return kam(u,[-1.2,5.4,10.8,0,3.9,1,42],[-.1,5.1,9.8,0,3.9,1,42])},SR()],
// 11: Hujan
[11,'laman',(t,u)=>{hj(t,lam(t,m(11)-.2,.6));return kam(u,[1.6,7.6,27,0,7.0,-4,46],[.4,7.0,25,0,6.8,-4,46])},RN({g:()=>({})})],
// 12: Tok Imam keluar bawa mangkuk dan lampu
[12,'laman',(t,u)=>{hj(t);const z=mix(3.2,5.4,ss(0,.7,u));org('G',t,{x:0,z,ry:.05,...(u<.7?jalan(t,4.6):{}),...PT(1),hL:[-.42,1.35,1.0],mouth:.1,marah:-.5,brow:.9,look:[.4*S1(t*1.6),0]});lampuT(t,0,z,.05);const h=dunia(0,z,.05,1.28,[-.42,1.42,1.15]);letak('mkA',h[0],h[1],h[2],.5);return kam(u,[1.4,5.8,15.6,0,4.2,4,43],[.2,5.4,14.6,0,4.2,4,43])},RN()],
// 13: "Oyen... Oyen..."
[13,'laman',(t,u)=>{hj(t);org('G',t,{x:0,z:5,ry:.45*S1(t*1.5),...PT(1),hL:[-.42,2.05,.85],pL:[-1,-.4,0],mouth:ucap(t,13),marah:-.7,brow:1,look:[.5*S1(t*1.5),0]});lampuT(t,0,5,.45*S1(t*1.5));return kam(u,[-1.0,5.0,12.0,0,3.8,5,42],[0,4.8,11.2,0,3.8,5,42])},RN()],
// 14: Dicari dalam hujan sampai tengah malam
[14,'taman',(t,u)=>{hj(t,1,2);const x=mix(-2.6,1.6,u);org('G',t,{x,z:.6,ry:.75,...jalan(t,4),...PT(1),mouth:.2,marah:-.7,brow:.9,hx:.14,look:[.3,-.3]});lampuT(t,x,.6,.75);return kam(u,[1.6,6.0,14.6,0,4.0,0,43],[.4,5.7,13.8,0,4.0,0,43])},TM({fk:1.3})],
[[14,'Sampai'],'laman',(t,u)=>{hj(t);jm(0,7.4,-1.8,1.0,{t,jam:11.7+.5*u,buka:.3});org('G',t,{...duduk,x:-1.3,z:4.6,ry:.2,...PT(1),hx:.18,mouth:.02,marah:-.8,brow:.9,blink:.5});lampuT(t,-1.3,4.6,.2,.8);letak('mkA',1.0,.02,6.2,.8);return kam(u,[1.4,5.8,15.4,0,4.4,3,43],[.2,5.5,14.6,0,4.4,3,43])},RN()],
// 15: "Tok. Kucing je."
[15,'laman',(t,u)=>{hj(t);org('L',t,{x:-1.3,z:4.6,ry:.55,...PGp,mouth:ucap(t,15),brow:.6,marah:-.1,look:[.5,.1],hL:[-.6,1.35,.7]});payung(-1.3,4.6,.55,1.3);org('G',t,{x:1.6,z:4.2,ry:-.6,...PT(1),mouth:0,marah:-.6,brow:.8,look:[-.4,0]});lampuT(t,1.6,4.2,-.6,.8);return kam(u,[-1.2,5.6,14.0,0,4.0,4,43],[-.1,5.3,13.0,0,4.0,4,43])},RN()],
// 16: Dia yang teman Tok kunci pintu
[16,'laman',(t,u)=>{hj(t);org('G',t,{x:0,z:4.8,ry:-.2,mouth:ucap(t,16,0,'balik'),marah:-.55,brow:.7,...PT(1),hL:[-.55,1.25,.7],look:[-.3,0]});lampuT(t,0,4.8,-.2,.8);return kam(u,[1.0,5.0,11.6,0,3.8,4.8,42],[0,4.8,10.8,0,3.8,4.8,42])},RN()],
[[16,'dia'],'surau',(t,u)=>{letak('pt',0,0,-1.6,1).set(.16*(1-lam(t,m(16,'kunci'),.4)));org('G',t,{x:.55,z:.3,ry:PI+.35,hR:[.55,1.75,1.0],pR:[1,-.4,0],mouth:0});oyen(t,-1.45,1.3,.68,PI-.9,{look:[.5,.4]});return kam(u,[-1.4,5.6,10.2,0,3.6,-.4,43],[-.3,5.3,9.2,0,3.6,-.4,43])},SR({lp:[lw(0,7,8,W2,30,34),lw(-5,6,4,0x9a90ff,16,26)]})],
// 17: Bekas air dicondongkan untuk kucing (tiada sahabat dilakonkan)
[17,'gurun',()=>{},gd()],
[[17,'pernah'],'gurun',(t,u)=>{const k=lam(t,m(17,'condongkan')-.2,.8);letak('ksa',99,0,0);const o=letak('mkA',-.75,1.05+.1*k,-23.6,1.25,0,0,-.42*k);nurI(1,t,-.5,2.5,-24,.35,.16,.4);oyen(t,1.25,-24.6,.85,-.95,{look:[-.3,-.4],hx:.30*k+.04*S1(t*9)*k,mul:.18*k*Math.abs(S1(t*9))});return kam(u,[1.4,5.0,-12.6,0,3.0,-24,43],[.2,4.7,-14.0,0,3.0,-24,43])},{sh:[0,3,-24,14],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.3}),lp:[lw(0,8,-16,W2,40,34),lw(-6,5,-24,W1,16,24),lw(8,8,-34,0x9a90ff,26,40)]}],
// 18: Seekor anjing yang kehausan diberi minum
[18,'gurun',()=>{},gd()],
[[18,'seorang'],'gurun',(t,u)=>{letak('prg',-1.5,0,-26.5,.72,.2);letak('anj',1.25,0,-23.0,.95,-.75).set(t,0);PW.sc;return kam(u,[1.6,5.4,-11.6,0,3.2,-24,43],[.4,5.0,-13.0,0,3.1,-24,43])},{sh:[0,3,-24,14],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.3}),lp:[lw(0,8,-16,W2,40,34),lw(-6,5,-24,W1,16,24),lw(8,8,-34,0x9a90ff,26,40)]}],
[[18,'seekor'],'gurun',(t,u)=>{const k=lam(t,m(18,'seekor')+.2,.6);letak('ksa',-.75,.1,-22.6,1.05,.35);letak('anj',1.15,0,-23.6,1.1,-1.0).set(t,k);letak('prg',-3.6,0,-29,.7);return kam(u,[1.2,5.0,-12.6,0,2.7,-23.4,42],[.1,4.6,-14.0,0,2.7,-23.4,42])},{sh:[0,3,-24,14],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.3}),lp:[lw(0,8,-16,W2,40,34),lw(-6,5,-22,W1,16,24),lw(8,8,-34,0x9a90ff,26,40)]}],
[[18,'Allah'],'gurun',(t,u)=>{for(let i=0;i<7;i++)nurI(i+1,t,(i-3)*2.6+1.2*S1(i*2),8+((t*.9+i*1.7)%7),-46-(i%3)*5,.8,.42,.4);return kam(u,[0,9,-18,0,20,-100,46],[0,9.6,-22,0,25,-100,46])},{sh:[0,6,-90,50],bl:[.17,.30,-1],br:.05,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50)]}],
// 19: Angah diam; dia ambil payung
[19,'laman',(t,u)=>{hj(t);const k=lam(t,m(19,'Dia'),.35);org('L',t,{x:0,z:5,ry:.1,...(k>.3?PGp:{}),mouth:0,marah:-.6*(1-k)-.1,brow:.9,look:[mix(.4,0,k),mix(-.5,.1,k)],hx:.12*(1-k)});if(k>.05)payung(0,5,.1,1.3,.5*(1-k));return kam(u,[-1.0,5.2,12.4,0,4.0,5,43],[0,5.0,11.4,0,4.0,5,43])},RN()],
// 20: Hujung kampung gelap; dua biji mata bawah pokok
[20,'taman',(t,u)=>{hj(t,1,2);const z=mix(-3,1.2,u);org('L',t,{x:0,z,...jalan(t,4.4),...PGp,hL:[-.78,1.95,.8],pL:[-1,-.3,0],mouth:.1,marah:-.5,brow:1,look:[.5*S1(t*2),0]});payung(0,z,0,1.3);const d=dunia(0,z,0,1.3,[-.78,1.88,.86]);letak('lt1',d[0],d[1]-3.02*.4,d[2],.4).set(1);return kam(u,[1.6,5.8,14.6,0,4.2,0,43],[.4,5.5,13.8,0,4.2,0,43])},TM({fk:1.6,lp:[lw(0,7,6,0x7a84ff,18,30),lw(-6,6,-8,0x5a6aff,12,30)]})],
[[20,'Bawah'],'gelap',(t,u)=>{const k=lam(t,m(20,'dua')-.1,.25),b=kelip(t*1.1,2);for(const x of[-.42,.42]){const o=letak(x<0?'nur1':'nur2',x,2.6,-3,.17*(.25+.75*b)).set(t,1.1*k,.5)}hj(t,.8,0);const f=lam(t,m(20,'mata')+.1,.5);if(f>.01)oyen(t,0,-3.2,1.0,0,{buka:1,look:[0,.2]});return kam(u,[.8,4.4,4.6,0,2.9,-3,43],[0,4.3,3.4,0,2.9,-3,43])},()=>({sh:[0,3,-2,10],bl:[.2,.5,-1],br:.05,lpT:t=>[lw(0,6,3,0x9aa4ff,.4+26*lam(t,m(20,'mata')+.1,.5),20),lw(4,4,0,0xffb060,.2+12*lam(t,m(20,'mata')+.1,.5),16)]})],
// 21: "Oyen. Jom balik."
[21,'taman',(t,u)=>{hj(t,1,2);org('L',t,{...duduk,x:-1.2,z:0,ry:.75,...PGp,hL:[-.05,1.25,1.25],pL:[-1,-.4,0],mouth:ucap(t,21),marah:-.5,brow:.9,look:[.4,-.2]});const h=dunia(-1.2,0,.75,1.3,[.52,1.0,.72]);letak('pyg',h[0]+.35,h[1]+2.35,h[2],.86,0,.05,-.10);oyen(t,1.25,1.0,.78,-.75,{look:[-.4,.4]});return kam(u,[1.4,5.0,11.0,0,3.0,.4,43],[.3,4.8,10.0,0,3.0,.4,43])},TM({fk:1.2})],
// 22: Kali ini dia faham
[22,'taman',(t,u)=>{hj(t,.8,2);const k=lam(t,m(22,'faham')-.1,.35);oyen(t,0,1,1.15,0,{buka:mix(1,0,k),mul:.35*k,kaki:.9*k,look:[-.2,.35]},0);letak('pyg',.4,4.3,.6,1.0,0,.05,-.06);return kam(u,[-.9,4.6,9.0,0,3.0,1,42],[0,4.5,8.0,0,3.0,1,42])},TM({fk:1.1,lp:[lw(0,7,8,W2,30,30),lw(-6,6,-8,0x6a7aff,18,30)]})],
// 23: Saf penuh; Oyen masuk, pilih sejadah Angah
[23,'surau',(t,u)=>{saf([-9.4,-5.6,-1.8,2.0],8,()=>1);oyen(t,mix(3.0,.2,u),mix(6.6,5.0,u),.95,PI+.75,{},.10*Math.abs(S1(t*9)));return kam(u,[-3.4,9.0,17.0,0,3.8,3,43],[-1.4,8.2,15.4,0,2.9,4,43])},SR()],
[[23,'Dia'],'surau',(t,u)=>{letak('mt',0,.03,1.4,.95);letak('mt1',3.7,.03,1.4,.95);letak('mt2',-3.7,.03,1.4,.95);const v=ss(0,.55,u);const L=t>m(23,'Sejadah')-.1;oyen(t,mix(2.6,0,v),mix(4.6,1.9,v),.85,v<.98?-2.2:PI*0,{look:[0,.2]},v<.98?.1*Math.abs(S1(t*9)):0);org('L',t,{...duduk,x:0,z:-1.5,...pangku,mouth:.05+.1*L,brow:.7+.6*L,look:[0,-.6],hx:.16});return kam(u,[1.2,6.6,10.6,0,2.9,.4,43],[.1,6.2,9.6,0,2.9,.4,43])},SR()],
// 24: Angah geser sikit
[24,'surau',(t,u)=>{const k=lam(t,m(24,'geser')-.1,.5);letak('mt',0,.03,1.4,1.05);org('L',t,{...duduk,x:mix(0,-1.15,k),z:0,ry:.15*k,...pangku,mouth:.15+.2*k,brow:.8,blink:k>.8?kelip(t,1):1,look:[.6*k,-.4],hx:.08,hR:[.45+.3*k,1.2,.8]});oyen(t,1.0,.7,.85,-.15,{buka:.5,mul:.2,look:[-.5,.2]});return kam(u,[-1.0,5.4,9.4,0,2.9,.3,43],[-.1,5.1,8.6,0,2.9,.3,43])},SR()],
// 25: Mangkuk baru bertulis Oyen, tetamu tetap
[25,'laman',(t,u)=>{letak('mkO',0,.02,6.2,1.15);nurI(1,t,-1.7,2.8,5.6,.6,.12,.4);return kam(u,[-1.4,4.4,12.6,0,1.5,6,42],[0,3.9,11.6,0,1.5,6,41])},LM()],
[[25,'Tetamu'],'laman',(t,u)=>{letak('mkO',.1,.02,7.0,1.0);oyen(t,0,5.4,1.0,0,{look:[0,-.4],hx:.25+.05*S1(t*9),mul:.2*Math.abs(S1(t*9))});return kam(u,[1.0,4.6,13.0,0,2.7,5.6,42],[.1,4.4,12.2,0,2.7,5.6,42])},LM()],
// 26: Rahmat itu luas; datang dengan empat kaki
[26,'laman',(t,u)=>{org('G',t,{x:-1.5,z:3.4,ry:.3,mouth:.2,brow:.7,blink:.7,hL:[-.12,1.35,.75],hR:[.12,1.35,.75],look:[.4,-.3]});org('L',t,{x:1.5,z:3.4,ry:-.3,mouth:.25,brow:.8,look:[-.4,-.3]});oyen(t,0,5.0,.78,0,{mul:.15});for(let i=0;i<6;i++)nurI(i+1,t,(i-2.5)*1.1,5.6+.4*S1(t*1.3+i*2),1.5,.6,.13,.4);return kam(u,[2.0,6.6,18.0,0,4.4,2,44],[.3,6.0,15.4,0,4.0,3,43])},LM()],
// 27: Letak semangkuk air di depan rumah
[27,'halaman',(t,u)=>{const k=lam(t,m(27,'letak')+.1,.6);org('L',t,{...duduk,x:-.9,z:3.2,ry:.35,hL:[-.1,mix(1.4,.55,k),1.2],hR:[.45,mix(1.4,.55,k),1.15],hx:.2,look:[.2,-.6],mouth:.12,brow:.7});letak('mkA',mix(-.2,.35,k),mix(1.9,.05,k),mix(4.6,5.2,k),1.0);oyen(t,2.0,3.4,.62,-.8,{look:[-.4,0]});return kam(u,[1.4,5.6,13.6,0,3.1,3.6,43],[.2,5.2,12.4,0,3.0,3.6,43])},HM(1.1)],
['X','halaman',(t,u)=>{const v=ss(0,.8,u);letak('mkA',.6,.05,5.6,.9);oyen(t,.2,4.0,.95,.1,{hx:v>.4?.05:.25+.05*S1(t*9),mul:.15,kaki:v>.5?.7*(.7+.3*S1(t*8)):0,look:[0,v>.4?.1:-.4]});org('L',t,{...duduk,x:-1.75,z:2.8,ry:.35,...pangku,mouth:.3,brow:.8,blink:kelip(t,1)});return kam(v,[1.4,6.0,17.0,0,3.8,2,44],[0,6.8,20.4,0,5.6,2,44])},HM(1.1)]
];
