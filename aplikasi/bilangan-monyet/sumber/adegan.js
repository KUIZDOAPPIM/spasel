// Berapakah Bilangan Monyet?: semua syot 3D. Masa datang daripada jadual.json (panjang suara sebenar).
import {T,PI,mix,ss,clamp,S1,C1} from '@tiga/dunia.js';import {J,KL,cakap} from '@tiga/gerak.js';import {back} from '@tiga/asas.js';
import * as Y from '@tiga/monyet.js';import {hutan,semak,pokokZ} from '@tiga/hutan_set.js';import {burungW,kelipan,MK} from '@tiga/ajaib.js';import {cendawan} from '@tiga/rimba.js';
const BB=J.babak,n0=(t,a,b)=>ss(a,b,t),kt=(i,re,n=0)=>{const k=KL[i].kata.filter(q=>re.test(q[0]))[n];if(!k)throw Error(i+re);return k[1]},Zf=i=>KL[i].tamat,A1=Math.abs,PM=Y.PM,BAR=2.4,T0=BB.lagu0+.05;
export default async D=>{const s=D.set.hutan=hutan(),v=Object.fromEntries(J.video.map(q=>[q[0],[q[1],q[2]]])),B=[],add=(a,z,c0,c1,f,op={})=>{if(z-a<.03)throw Error('syot pendek '+a);B.push([a,z,'hutan',c0,c1||c0,f,op])};
 const loop=(id,kam,f,op={})=>{const[a,z]=v[id],g=t=>{f(t-a,t);return kam((t-a)/(z-a))};add(a,z-.7,0,0,g,op);add(z-.7,z,0,0,g,{...op,larut:.7,geser:a-z})},sh=(x,z,r)=>({sh:[x,0,z,r]});
 const alat=o=>{s.add(o);s.alat.push(o);return o},ada=(o,x,y,z,sc)=>{o.visible=true;if(x!==undefined)o.position.set(x,y,z);if(sc)o.scale.setScalar(sc);return o};
 const MY=Object.fromEntries(Y.NMY.map(n=>[n,alat(Y.monyet(n))])),by=alat(Y.buaya()),pk=alat(Y.pokokM()),tg=alat(Y.tanganG()),LC=[1,2,3,4,5].map(n=>alat(Y.lencana(n))),kp=[alat(Y.kepul(16,3)),alat(Y.kepul(14,8))],bh=alat(Y.buih()),bola=alat(Y.bolaP(.34)),bw=alat(burungW()),kl=alat(kelipan(22)),pz=alat(pokokZ()),sm=alat(semak(1.2,4)),ps=[0,1,2].map(()=>alat(MK.banana())),cw=[alat(cendawan(1.4,0xe8343c)),alat(cendawan(1.0,0xb06bff))];
 const TIGA=['momo','miko','mimi'],LIMA=Y.NMY,X3=[-1.9,0,1.9],X5=[-2.35,-1.10,.15,1.40,2.65];
 // monyet: mulut ikut suara; my(nama,t,{...})
 const my=(n,t,p={})=>{const c=cakap(n,t)||(TIGA.includes(n)?cakap('bersama',t):null);ada(MY[n]).set({t,...p,buka:Math.max(c?c.buka*1.05:0,p.buka||0),kening:p.kening??(c?.5:0),kepala:[(p.kepala?.[0]||0)+(c?.05*S1(t*5)*c.on:0),(p.kepala?.[1]||0),(p.kepala?.[2]||0)+(c?.07*S1(t*3.1)*c.on:0)]});return MY[n]};
 const bu=(t,p={})=>{const c=cakap('buaya',t);ada(by).set({t,...p,buka:Math.max(c?c.buka*.62:0,p.buka||0)});return by};
 const loncat=(t,f=0,P=.9,h=.34)=>{const u=(((t+f)%P)+P)%P/P,k=u<.86?S1(PI*u/.86):0;return{y:h*k,sq:u<.86?-.05*k:.10*S1(PI*(u-.86)/.14),...(k>.15?PM.lompat():{})}};
 // pokok berdahan pada z = PZ; monyet duduk di atas dahan
 let PZ=-.5;const pokok=(t,z=-.5)=>{PZ=z;ada(pk,0,0,z);pk.goyang(t)},duduk=(n,t,x,p={})=>my(n,t,{...PM.duduk(t,x),x,y:Y.atasD(x)+(p.dy||0),z:PZ+.06,...p}),ayun=(n,t,x,p={})=>{const a=.42*S1(t*3.1);return my(n,t,{...PM.gantung(),x,y:Y.atasD(x)-.24,z:PZ+.24,rz:a,KL:[-.17+.12*S1(t*3.1),-.36,.16],KR:[.17+.12*S1(t*3.1),-.36,.16],...p})};
 // turun dari dahan (x0) ke tanah (x1,z1): u 0..1
 const turun=(n,t,u,x0,x1,z1,p={})=>{const e=clamp(u),y0=Y.atasD(x0),y=e<=0?y0:mix(y0,0,e)+1.15*S1(PI*e)*(1-.35*e);return my(n,t,{x:mix(x0,x1,e),z:mix(PZ+.06,z1,e),y,...PM.sorak(t),...PM.lompat(),buka:.7,sq:u>1?.16*Math.max(0,1-(u-1)*5):0,...p})};
 const lc=(i,t,x,y,z,a=-9,b=1e9,sc=1)=>{const o=ada(LC[i],x,y+.05*S1(t*3+i),z);o.set(t,Math.min(clamp((t-a)/.40),1-clamp((t-b)/.25)));o.scale.multiplyScalar(sc);return o},kel=(t,x,y,z,r=1.6,h=1.6,k=1)=>{kl.visible=k>.01;kl.position.set(x,y,z);kl.set(t,r,h,k)};
 const jalanM=(n,t,x,z,f,p={})=>my(n,t,{...Y.langkahM(f),x,z,...p}),DP=[.1,2.9,13,0,2.9,-.5,34];
 // buaya di sungai (belakang pokok, sebelah kanan)
 const BX=2.75,BZ=-5.35,BY=-.62,BS=1.28,bsungai=(t,m,p={})=>bu(t,{x:BX,z:BZ,y:mix(-4.2,BY,back(clamp(m)))+.05*S1(t*2),s:BS,ry:-.45,...p}),PC=-3.75;
 // ================= 1. pembukaan =================
 {const[a,z]=v.buka,bb=t=>{const u=t-a;ada(bw).set({t,s:1.5,terbang:1,sayap:.1+.85*S1(t*12),x:mix(-7,8,u/4.6),y:4.4+.4*S1(t*2),z:-1.4,ry:PI/2-.35});ada(cw[0],-3.0,0,2.1);ada(cw[1],-3.7,0,1.8)};
 add(a,a+2.1,[-7,7.4,17,0,4.4,-6,44],[-3,5.2,12.5,0,3.2,-5,43],bb,sh(0,-2,16));
 // momo mengintai dari belakang pokok
 const mm=t=>{const u=t-(a+2.1),k=back(clamp((u-.25)/.55)),j=clamp((t-(BB.b1-.05))/.55);ada(pz,-1.35,0,-.9);if(j<=0)my('momo',t,{x:mix(-1.0,.18,k),z:-1.25,ry:.10,rz:-.24*k,...PM.pinggang(-1),R:[.34,.2,.1],kening:1,mata:[-.2,0]});else{const q=t>kt('b1',/kawan/i)-.5||t>BB.b2;my('momo',t,{x:mix(.18,.55,j),z:mix(-1.25,1.0,ss(0,1,j)),y:.8*S1(PI*j)+(j>=1?loncat(t,0,.9,.10).y:0),rz:-.24*(1-j),ry:-.05,...PM.lambai(t,1),...PM.pinggang(-1),...(j<1?PM.lompat():{}),riang:0,buka:j<1?.7:0,kening:.6});void q}};
 add(a+2.1,BB.b1-.02,[1.0,2.3,8.6,-.1,1.65,-.6,37],[.7,2.1,7.4,0,1.6,-.6,36],t=>{mm(t);bb(t)},{...sh(0,0,9),larut:.35});
 add(BB.b1-.02,BB.b2,[.9,2.1,8.0,.35,1.55,0,35],[.7,1.9,6.6,.45,1.45,.6,34],t=>{mm(t);kel(t,.55,1.6,.7,1.7,1.6,.9)},sh(0,0,8));
 add(BB.b2,BB.b3+.3,[-.2,2.0,6.7,.3,1.50,.8,34],[.1,1.9,5.9,.35,1.45,.8,33],t=>{ada(pz,-1.35,0,-.9);const k=t>kt('b2',/matematik/i)-.2;my('momo',t,{x:.55,z:1.0,ry:-.12,...(k?PM.sorak(t):PM.tepuk(t)),...loncat(t,0,.8,k?.22:.08)});if(k){lc(0,t,-.95,2.35,.9,kt('b2',/matematik/i)-.1,1e9,.8);lc(1,t,1.95,2.35,.9,kt('b2',/matematik/i)+.12,1e9,.8);lc(2,t,2.15,1.25,1.1,kt('b2',/matematik/i)+.34,1e9,.8)}},{...sh(0,0,7),larut:.25});
 add(BB.b3+.3,z,[0,2.6,11.4,0,2.75,0,36],[0,2.4,9.6,0,2.45,0,36],t=>{TIGA.forEach((n,i)=>my(n,t,{x:[0,-2.3,2.3][i],z:[1.3,.8,.8][i],ry:[0,.15,-.15][i],...(i===0?PM.sorak(t):i===1?PM.lambai(t,-1):PM.lambai(t,1)),...loncat(t,i*.3,.9,.30)}));kel(t,0,3.2,-1.4,5.8,4,1);ada(cw[0],-4.6,0,1.0);ada(cw[1],4.5,0,1.2)},{...sh(0,0,11),larut:.35})}
 // ================= 2. jom kenal monyet =================
 const main3=(t,p=[{},{},{}])=>{pokok(t);duduk('momo',t,X3[0],{...PM.pinggang(-1),...p[0]});ayun('miko',t,X3[1],p[1]);duduk('mimi',t,X3[2],{...PM.tepuk(t),...p[2]})},lomp=(t,a,b)=>{const k=t>a&&t<b;return k?{...PM.sorak(t),dy:.75*A1(S1((t-a)*PI/.62)),...(A1(S1((t-a)*PI/.62))>.25?PM.lompat():{}),h:.36,buka:.7}:{}};
 {const[a,z]=v.kenal,l2=t=>lc(0,t,X3[0]+1.15,4.15,.1,BB.n2+.55),l3=t=>lc(1,t,X3[1]+.95,2.05,.6,BB.n3+.35),l4=t=>lc(2,t,X3[2]-1.05,4.15,.1,BB.n4+.35);
 add(a,a+4.2,[-3,3.4,14.0,-.4,3.1,-.5,36],[-.5,3.0,10.8,0,3.0,-.5,36],t=>main3(t,[{},{},{...PM.lambai(t,1)}]),sh(0,0,12));
 add(a+4.2,BB.n2,[1.2,3.1,10.2,.2,3.1,-.5,35],[.4,3.1,9.4,.1,3.1,-.5,35],t=>main3(t,[{...PM.lambai(t,-1),kening:.6},{buka:.5},{}]),{...sh(0,0,11),larut:.3});
 add(BB.n2,BB.n3,[-1.2,4.2,6.6,X3[0]+.1,3.95,-.4,37],[-1.5,4.1,6.0,X3[0]+.05,4.0,-.4,37],t=>{main3(t,[{...PM.sorak(t),...lomp(t,BB.n2,BB.n3)}]);l2(t)},{...sh(-1.5,0,8),larut:.2});
 add(BB.n3,BB.n4,[.9,2.3,6.6,.2,2.05,-.3,37],[.4,2.2,6.0,.1,2.1,-.3,37],t=>{main3(t,[{},{buka:.65,kening:.5},{}]);l3(t)},{...sh(0,0,8),larut:.2});
 add(BB.n4,BB.n5,[2.6,4.2,6.2,X3[2],3.95,-.4,37],[2.1,4.1,5.6,X3[2],3.95,-.4,37],t=>{main3(t,[{},{},{...PM.lambai(t,1),L:[-.3,.12,.16],kepala:[0,0,.14*S1(t*3)],kening:.5}]);l4(t)},{...sh(1.5,0,8),larut:.2});
 add(BB.n5,BB.n6,[0,3.2,12.0,0,3.7,-.5,36],[0,3.1,11.2,0,3.65,-.5,36],t=>{const q=[kt('n5',/satu/i,0),kt('n5',/satu/i,1),kt('n5',/satu/i,2)],T3=kt('n5',/tiga/i),c=t>T3-.1;main3(t,[0,1,2].map(i=>({...(c&&i!==1?PM.sorak(t):{}),...(i!==1&&t>q[i]-.05&&t<q[i]+.55?{dy:.35*S1(PI*(t-q[i]+.05)/.6)}:{}),kening:c?.6:0,buka:c?.5:0})));lc(0,t,X3[0]+.95,4.10,.1);lc(1,t,X3[1]+1.0,2.05,.6);lc(2,t,X3[2]-.95,4.10,.1)},{...sh(0,0,12),larut:.3});
 add(BB.n6,z,[-.8,3.0,11.6,0,3.55,-.5,36],[.4,2.9,10.8,0,3.5,-.5,36],t=>{main3(t,[lomp(t,BB.n6,z),{buka:.6,kening:.5},{...lomp(t+.3,BB.n6,z+.3)}]);kel(t,0,3.4,-.6,4.2,3.4,1)},{...sh(0,0,12),larut:.3})}
 // ================= 3. cerita monyet dan buaya (kelakar, tanpa keganasan) =================
 // satu = jumlah saat cerita: td mula turun, tb buaya muncul, tk kepulan
 const cerita=(t,td,tb,tk,o={})=>{pokok(t,PC);s.rm[1].visible=s.rm[3].visible=false;const u1=(t-td)/.75,u2=(t-td-.45)/.75,L=[['miko',X3[1],.55,-2.2,u1],['mimi',X3[2],1.75,-1.9,u2]],mk=n0(t,tb,tb+.5);
  duduk('momo',t,X3[0],{...(t<td?PM.tepuk(t):t<tk?PM.tunjuk(1,.62,.35,.42):{L:[-.18,.72,.40],R:[.18,.72,.40]}),kepala:[.10,.32,0],kening:t>td?.9:.2,buka:t>tk&&t<tk+1.4?.75:0,...o.momo});
  if(t<tk+.16)for(const[n,x0,x1,z1,u]of L){if(u<0)duduk(n,t,x0,{...(n==='miko'?PM.tepuk(t):PM.lambai(t,1)),kepala:[0,.2,.06*S1(t*3)]});else if(u<1.15)turun(n,t,u,x0,x1,z1,{ry:.4});else{const g=t-td-(n==='mimi'?.45:0)-.86,w=clamp(g/1.0),b=Math.max(0,t-tk+.42)/.58,X=mix(x1,n==='miko'?.75:1.60,w),Z=mix(z1,-3.35,w);if(b>0){const e=clamp(b);my(n,t,{x:mix(X,BX-.35+(n==='miko'?-.25:.15),e),z:mix(Z,BZ+1.15,e),y:1.25*e+.55*S1(PI*e),ry:PI*.86,s:mix(1,.55,ss(.55,1,e)),...PM.sorak(t),...PM.lompat(),buka:.7})}else if(w<1)jalanM(n,t,X,Z,t*2.4,{ry:2.6,...(mk>.5?PM.sorak(t):{})});else my(n,t,{x:X,z:Z,ry:PI-.35,...loncat(t,n==='miko'?0:.3,.6,.16),...PM.sorak(t),kening:1})}}
  const sk=Math.max(0,(t-tk)/1.15),mkn=n0(t,tk,tk+.35);if(t>tb)bsungai(t,(t-tb)/.65,{buka:t<tk+.10?1.05*n0(t,tb+.55,tb+.95)*(1+.06*S1(t*9)):0,kenyang:mkn,mata:t<tk?[-.25,.35]:[0,0],riang:t>tk+.5,L:t>tk+.5?[-.30,1.02+.05*S1(t*6),.54]:[-.72,1.45,.30],R:t>tk+.5?[.30,.98+.05*S1(t*6+1),.54]:[.72,1.45,.30],kepala:[t<tk?.10:-.06,0,t>tk?.10*S1(t*5):0],sq:t>tk&&t<tk+.5?.10*S1((t-tk)*PI/.5):0,...o.by});
  if(t>tb-.05&&t<tb+.95){ada(kp[1],BX,.05,BZ+.5);kp[1].set(clamp((t-tb+.05)/1.0)*.98+.01,.62)}if(sk>0&&sk<1){ada(kp[0],BX-.45,1.75,BZ+1.35);kp[0].set(sk,1.02)}};
 {const[a,z]=v.cerita,td=kt('c1',/turun/i)-.35,tb=Zf('c1')+.25,tk=kt('c2',/dimakan/i)+.55;
 const f=t=>cerita(t,td,tb,tk);
 add(a,td-.05,[-.8,3.1,8.0,0,3.05,PC,37],[-.3,3.0,7.2,.2,3.0,PC,37],f,sh(0,-4,10));
 add(td-.05,tb+.75,[.4,2.9,8.4,.7,2.45,PC,39],[1.0,2.7,7.2,1.0,2.15,PC,39],f,{...sh(1,-4,10),larut:.2});
 add(tb+.75,BB.c3-.25,[1.3,2.0,3.9,2.1,1.55,BZ,37],[1.7,1.9,3.0,2.35,1.55,BZ,36],f,{...sh(2,-4,8),larut:.2});
 add(BB.c3-.25,BB.c4,[1.7,1.9,2.6,2.55,1.55,BZ,33],[2.0,1.8,1.9,2.65,1.55,BZ,33],t=>{f(t);const u=(t-kt('c3',/kenyang/i)-.2)/1.5;if(u>0&&u<1){ada(bh,BX-.5,1.65,BZ+1.4);bh.set(u)}},{...sh(2,-4,8),larut:.2});
 add(BB.c4,BB.c4+3.3,[-.6,3.7,3.6,X3[0]+.1,3.95,PC,38],[-1.0,3.7,3.0,X3[0]+.1,3.95,PC,37],t=>cerita(t,td,tb,tk,{momo:{...PM.pinggang(-1),R:[.34,.72,.38],kepala:[.05,.45*S1(t*1.6),.10],kening:1,buka:0,mata:[.4*S1(t*1.6),0]}}),{...sh(-1,-4,9),larut:.25});
 const TJ={momo:{...PM.pinggang(-1),R:[.20,.74,.42],kepala:[0,.12,.16],kening:.8,buka:0}};
 add(BB.c4+3.3,z,[.3,3.0,8.8,.3,3.05,PC,38],[.4,3.0,8.2,.3,3.05,PC,38],t=>cerita(t,td,tb,tk,TJ),{...sh(0,-4,11),larut:.3});
 loop('fikir',u=>[.4+.3*S1(u*2*PI),3.0,8.2,.3,3.05,PC,38],(u,t)=>cerita(t,-50,-40,-30,{momo:{...TJ.momo,kepala:[0,.12*S1(u*PI/2*1),.16]}}),sh(0,-4,11))}
 // ================= 4. jom kira bersama =================
 {const[a,z]=v.kira,R3=[-2.2,0,2.2],hop=(t,q)=>t>q&&t<q+.5?.45*S1(PI*(t-q)/.5):0,Zb=1.0;
 // buaya membuka mulut, dua ekor monyet melompat keluar sambil ketawa
 add(a,BB.k2,[.6,2.6,11.0,0,1.95,0,36],[0,2.5,9.8,0,1.9,0,36],t=>{const u=t-a,k=clamp((u-.55)/.7),kk=clamp((u-.30)/1.0);bu(t,{x:0,z:-.6,s:1.18,ry:0,buka:u<1.2?1.0*n0(u,.05,.35):.12+.10*A1(S1(t*7)),riang:u>1.3,kenyang:1-k,...(u>1.4?{L:[-.85,1.35+.08*S1(t*8),.2],R:[.85,1.35+.08*S1(t*8+1),.2]}:{}),kepala:[0,0,.07*S1(t*5)]});if(kk>0&&kk<1){ada(kp[0],0,2.0,1.0);kp[0].set(kk,.95)}
  for(const[n,d]of[['miko',-1],['mimi',1]])if(k>0)my(n,t,{x:d*mix(.2,2.0,k),z:mix(.6,1.1,k),y:mix(1.9,0,k)+1.3*S1(PI*k)+(k>=1?loncat(t,d*.2,.8,.20).y:0),s:mix(.5,1,ss(0,.5,k)),ry:-d*.18*k,...PM.sorak(t),...(k<1?PM.lompat():{}),buka:.75,riang:1});
  const w=clamp((u-.2)/1.0);my('momo',t,{x:mix(-6,-3.7,w),z:1.2,ry:mix(PI/2,.45,ss(.8,1,w)),...(w<1?Y.langkahM(t*2.4):{...PM.lambai(t,1),...PM.pinggang(-1)})})},sh(0,0,10));
 const baris=(t,o={})=>TIGA.forEach((n,i)=>{const q=BB['k'+(i+3)]+.35;my(n,t,{x:R3[i],z:Zb,ry:-.03*(i-1),y:hop(t,q),...(t>q&&t<q+1?PM.sorak(t):PM.pinggang(-1)),buka:t>q&&t<q+.6?.7:0,...(o[n]||{})})}),ln=(t,x=9e9)=>[0,1,2].forEach(i=>lc(i,t,R3[i],2.62,Zb,BB['k'+(i+3)]+.38,i?x+(2-i)*.25:1e9,.95));
 add(BB.k2,BB.k3,[-.4,2.3,10.6,0,1.75,Zb,35],[0,2.2,9.8,0,1.75,Zb,35],t=>{const w=clamp((t-BB.k2)/1.5);TIGA.forEach((n,i)=>my(n,t,{x:R3[i]+mix(-3.4,0,w),z:Zb,ry:mix(PI/2,0,ss(.85,1,w)),...(w<1?Y.langkahM(t*2.3+i*.3):PM.lambai(t,1))}))},{...sh(0,0,10),larut:.3});
 add(BB.k3,BB.k6,[0,2.2,9.6,0,1.85,Zb,35],[0,2.2,9.0,0,1.85,Zb,35],t=>{baris(t);ln(t)},{...sh(0,0,10),larut:.2});
 const tp=kt('k6',/pergi/i)-.45;const pergi=t=>{const w=(t-tp)/2.4;return Object.fromEntries([['mimi',2.2,0],['miko',0,.30]].map(([n,x,l])=>{const e=Math.max(0,w-l*.5);return[n,e>0?{x:x+e*6.4,...Y.langkahM(t*2.5+x),ry:PI/2-.25,buka:.4,R:[.60,1.0+.1*S1(t*9),.1],kepala:[0,-.5,0]}:{}]}))};
 add(BB.k6,BB.k7,[.2,2.2,9.6,.3,1.85,Zb,37],[.6,2.2,10.2,.6,1.85,Zb,37],t=>{const p=pergi(t);baris(t,{...p,momo:{...PM.lambai(t,1),...PM.pinggang(-1),kepala:[0,.5,0]}});ln(t,tp)},{...sh(1,0,11),larut:.2});
 add(BB.k7,BB.k8,[-1.2,2.2,8.4,-1.9,1.65,Zb,34],[-1.6,2.0,6.6,-2.1,1.45,Zb,34],t=>{my('momo',t,{x:-2.2,z:Zb,...PM.tunjuk(1,.16,.55,.36),...PM.pinggang(-1),kening:.7,kepala:[0,0,.1*S1(t*3)]});lc(0,t,-2.2,2.62,Zb,-9,1e9,.95)},{...sh(-1,0,8),larut:.25});
 add(BB.k8,BB.k9,[0,2.6,10.4,0,2.6,0,36],[0,2.5,9.2,0,2.4,0,36],t=>{const k=t>kt('k8',/bersamaan/i)-.1;my('momo',t,{x:0,z:1.2,...(k?PM.sorak(t):PM.tunjuk(1,.5,1.0,.2)),...(k?loncat(t,0,.8,.42):{}),buka:k?.6:0});kel(t,0,2.0,.6,3.4,2.6,k?1:.4);ada(cw[0],-3.6,0,.8);ada(cw[1],3.7,0,.9)},{...sh(0,0,9),larut:.3});
 const h1=kt('k9',/bilangan/i),h2=kt('k9',/semakin/i),h3=kt('k9',/sedikit/i)-.1,PX=[-1.55,0,1.55];
 add(BB.k9,z,[-.3,2.7,11.4,.2,2.75,0,35],[.3,2.6,10.6,.2,2.75,0,35],t=>{my('momo',t,{x:-3.5,z:1.0,ry:.42,...PM.tunjuk(1,.60,.72,.34),...PM.pinggang(-1),kening:.6});const H=[1e9,h3,h2-.15];ps.forEach((o,i)=>{const g=clamp((t-H[i])/.45);if(g<1){ada(o,.7+PX[i]*1.15,1.55+.10*S1(t*2.4+i)+1.5*g*g,1.2);o.rotation.set(0,.25*S1(t*1.8+i),g*3);o.scale.setScalar(1.55*(1-g)*back(clamp((t-BB.k9-.2-i*.18)/.4))+.001)}const q=(t-H[i]-.12)/.9;if(i&&q>0&&q<1){ada(kp[i-1],.7+PX[i]*1.15,2.3,1.2);kp[i-1].set(q,.55)}});const n=t>H[1]+.3?1:t>H[2]+.3?2:3,ga=n===3?h1-.6:n===2?H[2]+.3:H[1]+.3;lc(n-1,t,4.15,1.8,1.2,ga,1e9,1.25)},{...sh(0,0,9),larut:.3})}
 // ================= 5. lagu monyet dan buaya =================
 {const[a,z]=v.lagu,s0=i=>T0+(2*i)*BAR,s_=i=>s0(i),bt=t=>(t-T0)/.6,tari=(t,i)=>{const b=bt(t)+i*0,f=A1(S1(PI*b)),k=Math.floor(b/2)%2?1:-1;return{y:.16*f,rz:.10*k*S1(PI*b),...(Math.floor(b/4)%2?PM.sorak(t):{L:[-.50,.55+.35*(k>0?f:0),.24],R:[.50,.55+.35*(k<0?f:0),.24]}),ek:1.8}};
 add(a,BB.lagu0,[.6,2.1,7.6,0,1.55,1,35],[.3,2.0,6.8,0,1.5,1,35],t=>{my('momo',t,{x:0,z:1.3,...PM.buka?.(t),L:[-.55,.55+.04*S1(t*5),.30],R:[.55,.55+.04*S1(t*5+1),.30],...loncat(t,0,.8,.10)});my('miko',t,{x:-1.7,z:.6,ry:.2,...PM.tepuk(t)});my('mimi',t,{x:1.7,z:.6,ry:-.2,...PM.tepuk(t+.2)})},sh(0,0,9));
 const nari=(t,r=2.2)=>TIGA.forEach((n,i)=>my(n,t,{x:[0,-r,r][i],z:[1.3,.8,.8][i],...tari(t,i)}));
 add(BB.lagu0,BB.s1,[-1.6,2.6,11.4,0,2.0,0,36],[1.2,2.5,10.6,0,2.0,0,36],t=>{nari(t);kel(t,0,2.8,-1,5,3.6,1);ada(cw[0],-4.4,0,.4);ada(cw[1],4.3,0,.6)},{...sh(0,0,10),larut:.3});
 const jg=(t,i)=>({dy:.18*A1(S1(PI*bt(t))),rz:.10*S1(PI*bt(t)),...(i%2?PM.sorak(t):PM.tepuk(t))}),at3=(t,o={})=>{pokok(t);TIGA.forEach((n,i)=>duduk(n,t,X3[i],{...jg(t,Math.floor(bt(t)/4)+i),...(o[n]||{})}))};
 add(BB.s1,s_(1)+BAR,[-.8,3.2,13.0,0,3.45,-.5,35],[.6,3.1,12.2,0,3.4,-.5,35],t=>{at3(t);TIGA.forEach((_,i)=>lc(i,t,X3[i],5.15,.1,BB.s1+.2+i*.3,1e9,.95))},{...sh(0,0,12),larut:.25});
 add(s_(1)+BAR,BB.s2,[0,3.6,8.6,0,3.75,-.5,38],[0,3.6,7.9,0,3.75,-.5,38],t=>{at3(t);TIGA.forEach((_,i)=>lc(i,t,X3[i],5.15,.1,-9,1e9,.95))},{...sh(0,0,10),larut:.2});
 // lompat, lompat, goyang ekor
 const L2=t=>{const b=bt(t)%4,j=b<2;TIGA.forEach((n,i)=>my(n,t,{x:[-2.1,0,2.1][i],z:1.1,ry:j?0:PI,y:j?.62*A1(S1(PI*b)):.06*A1(S1(2*PI*b)),...(j?{...PM.sorak(t),...(A1(S1(PI*b))>.3?PM.lompat():{})}:{...PM.pinggang(-1),...PM.pinggang(1),rz:.16*S1(2*PI*b),ek:6,ekor:-.1,kepala:[0,.75*(i<1?-1:1),0]})}))};
 add(BB.s2,BB.s2+BAR,[0,2.2,10.4,0,1.75,1,35],[0,2.2,9.6,0,1.75,1,35],L2,{...sh(0,0,10),larut:.2});add(BB.s2+BAR,BB.s3,[2.6,2.3,8.6,.2,1.6,1,37],[-1.8,2.2,8.4,0,1.6,1,37],L2,sh(0,0,10));
 // cerita ringkas dalam lagu
 const td=BB.s3+1.0,tb=BB.s4+.10,tk=BB.s5+.35,C=t=>cerita(t,td,tb,tk,t>BB.s6-.1?{momo:{...jg(t,1),kepala:[0,.1,0],kening:.6},by:{L:[-.80,1.30+.12*S1(t*10),.2],R:[.80,1.30+.12*S1(t*10+2),.2],y:BY+.10*A1(S1(PI*bt(t)))}}:{});
 add(BB.s3,BB.s3+BAR,[-.2,3.0,9.6,.4,2.7,PC,38],[.6,2.8,9.0,.7,2.4,PC,38],C,{...sh(1,-4,10),larut:.25});
 add(BB.s3+BAR,BB.s4,[1.0,2.3,5.4,1.6,1.5,PC,40],[1.5,2.1,4.6,1.9,1.4,PC,40],C,{...sh(1,-4,10),larut:.2});
 add(BB.s4,BB.s5-.02,[2.0,2.1,3.6,2.2,1.5,BZ,37],[2.4,1.9,2.6,2.4,1.55,BZ,37],C,{...sh(2,-4,8),larut:.2});
 add(BB.s5-.02,BB.s5+BAR,[1.6,1.9,2.6,2.35,1.6,BZ,36],[1.9,1.8,2.1,2.5,1.6,BZ,35],C,sh(2,-4,8));
 add(BB.s5+BAR,BB.s6,[3.6,1.7,1.6,2.75,1.5,BZ,37],[3.2,1.7,1.4,2.75,1.5,BZ,37],C,{...sh(2,-4,8),larut:.2});
 add(BB.s6,BB.s6+BAR,[-.8,3.6,4.2,X3[0],3.95,PC,38],[-1.2,3.6,3.7,X3[0],3.95,PC,38],t=>{C(t);lc(0,t,X3[0],5.0,PC+.5,BB.s6+.15,1e9,.8)},{...sh(-1,-4,9),larut:.2});
 add(BB.s6+BAR,BB.s7,[.2,3.0,10.2,.2,3.0,PC,38],[.3,3.0,9.4,.2,3.0,PC,38],t=>{C(t);lc(0,t,X3[0],5.05,PC+.5,-9,1e9,.95)},{...sh(0,-4,11),larut:.2});
 // tiga tolak dua, satu
 add(BB.s7,BB.s8,[0,2.6,10.6,0,2.6,0,36],[0,2.5,9.8,0,2.5,0,36],t=>{const b=(t-BB.s7)%BAR,x=[0,-2.6,2.6],g=clamp((b-1.15)/.3);TIGA.forEach((n,i)=>{if(i&&g>=1)return;my(n,t,{x:x[i],z:[1.3,.9,.9][i],...tari(t,i),...(i?{s:Math.max(.02,1-g)}:g>.5?PM.sorak(t):{})})});[0,1].forEach(i=>{const u=(b-1.15)/1.1;if(u>0&&u<1){ada(kp[i],x[i+1],.95,1.2);kp[i].set(u,.75)}});ada(cw[0],-4.6,0,.6);ada(cw[1],4.6,0,.6)},{...sh(0,0,10),larut:.25});
 const semua=t=>{bu(t,{x:0,z:-.7,s:1.12,y:.12*A1(S1(PI*bt(t))),L:[-.80,1.40+.22*S1(PI*bt(t)),.2],R:[.80,1.40-.22*S1(PI*bt(t)),.2],kepala:[0,0,.12*S1(PI*bt(t)/2)],buka:.10+.18*A1(S1(PI*bt(t))),riang:1});TIGA.forEach((n,i)=>my(n,t,{x:[-2.9,-1.35,2.2][i],z:[1.1,1.9,1.1][i],...tari(t,i)}));kel(t,0,2.8,-1.6,5,3.6,1)};
 add(BB.s8,BB.laguZ,[-1.8,2.6,11.6,0,2.0,0,36],[1.8,2.5,11.0,0,2.0,0,36],semua,{...sh(0,0,11),larut:.25});
 add(BB.laguZ,z,[1.8,2.5,11.0,0,2.0,0,36],[0,2.6,12.6,0,2.2,0,36],semua,sh(0,0,11))}
 // ================= 6. bahan maujud: tangan guru dengan tiga boneka jari =================
 {const[a,z]=v.boneka,TX=.10,TY0=1.72,TZ=5.0,TS=.86,tang=(t,l,j=[0,0,0],p={})=>{ada(tg,TX+(p.x||0),TY0+(p.y||0)+.025*S1(t*1.6),TZ,TS);tg.rotation.set(0,p.ry||0,.04*S1(t*1.2)+(p.rz||0));tg.set(t,l,j)},ton=(t,p={})=>{bu(t,{x:-3.35,z:.4,s:.98,ry:.42,L:[-.12-.16*A1(S1(t*6)),1.05,.62],R:[.12+.16*A1(S1(t*6)),1.05,.62],kepala:[-.04,.12,.06*S1(t*3)],buka:.08+.06*S1(t*3),riang:1,...p})};
 // lencana di atas setiap boneka; jari telunjuk (1) kekal, jari hantu (2) dan jari manis (3) dilipat
 const PX=[TX-.98,TX-.10,TX+.80],PYy=[4.36,4.62,4.36],lb=(t,b=9e9)=>[0,1,2].forEach(i=>lc(i,t,PX[i],PYy[i],TZ+.1,BB['p'+(i+3)]+.32,i?b+(2-i)*.75-.05:1e9,.52)),jj=(t,i)=>{const q=BB['p'+(i+3)]+.3;return t>q&&t<q+.5?S1(PI*(t-q)/.5):0},th=BB.p6+1.15,lp=t=>[0,n0(t,th+.75,th+1.45),n0(t,th,th+.7)];
 add(a,BB.p2,[-.5,3.1,11.6,.1,2.95,5,36],[.1,3.1,10.9,.1,2.95,5,36],t=>{const u=clamp((t-a-.15)/.9);tang(t,[0,0,0],[0,0,0],{y:mix(-4,0,1-Math.pow(1-u,3))});ton(t,u<1?{buka:.5}:{});kel(t,TX,3.5,4.6,1.5,1.4,n0(t,a+.8,a+1.4)*.7)},sh(0,2,9));
 add(BB.p2,BB.p6,[.2,3.1,11.2,.1,3.05,5,37],[-.1,3.1,10.8,.1,3.05,5,37],t=>{tang(t,[0,0,0],[0,1,2].map(i=>jj(t,i)));ton(t);lb(t)},{...sh(0,2,9),larut:.25});
 add(BB.p6,BB.p7,[-.1,3.1,10.9,.1,3.05,5,37],[-.2,3.1,10.5,.05,3.05,5,37],t=>{tang(t,lp(t));ton(t);lb(t,th)},{...sh(0,2,9),larut:.2});
 add(BB.p7,BB.p8,[-.3,3.2,12.2,.0,3.45,5,37],[-.2,3.2,11.8,.0,3.45,5,37],t=>{tang(t,[0,1,1],[t>kt('p7',/bersamaan/i)?.5*A1(S1(t*5)):0,0,0]);ton(t);lc(0,t,PX[0]-.62,PYy[0]-.55,TZ+.1,-9,1e9,.52)},{...sh(0,2,9),larut:.25});
 add(BB.p8,z,[-.8,3.1,11.6,.1,3.0,5,36],[.6,3.1,11.9,.1,3.0,5,36],t=>{const k=1-n0(t,BB.p8+.4,BB.p8+1.2);tang(t,[0,k,k],[0,1,2].map(i=>.5*A1(S1(t*4+i))),{rz:.08*S1(t*4)});ton(t,{L:[-.80,1.60+.12*S1(t*8),.2],R:[.80,1.60+.12*S1(t*8+1),.2],y:.12*A1(S1(t*5)),buka:.3});kel(t,TX,3.5,4.4,1.9,1.7,.7)},{...sh(0,2,9),larut:.3})}
 // ================= 7. cabaran: lima ekor monyet =================
 const lima=(t,td,o={})=>{pokok(t);LIMA.forEach((n,i)=>{const x=X5[i],q=i-3;if(q>=0&&t>td){const u=(t-td-q*.45)/.8,x1=[.9,3.1][q],z1=2.4;if(u<1.12)return turun(n,t,u,x,x1,z1,u<0?{y:Y.atasD(x),z:PZ+.06,x,...PM.duduk(t,x),...PM.sorak(t)}:{ry:.1});
   // main bola
   const g=(t-td)*1.15,f=((g%2)+2)%2,ke=f<1;const near=q?f>.72&&f<1.25:(f>1.72||f<.25);return my(n,t,{x:x1,z:z1,ry:q?-.75:.75,...(near?{L:[-.16,.95,.40],R:[.16,.95,.40],y:.12,buka:.6}:{L:[-.36,.55,.34],R:[.36,.55,.34],...loncat(t,q*.3,.8,.10)}),riang:0,void:ke})}
   duduk(n,t,x,{...(i%2?PM.tepuk(t+i):i===0?PM.lambai(t,-1):{}),kepala:[0,0,.08*S1(t*2+i)],...(o.d?.(i)||{})})});if(t>td+2.0){const g=(t-td)*1.15,f=((g%2)+2)%2,k=f<1?f:2-f;ada(bola,mix(1.35,2.65,k),1.25+1.05*S1(PI*(f%1)),2.55);bola.rotation.set(t*3,t*2,0)}};
 {const[a,z]=v.cabaran,td=kt('q2',/turun/i)-.4;
 add(a,BB.q1,[0,2.6,11.2,0,2.7,0,36],[0,2.5,10.2,0,2.5,0,36],t=>{LIMA.forEach((n,i)=>my(n,t,{x:(i-2)*1.75,z:1.1-.25*A1(i-2)+.2,...PM.sorak(t+i*.3),...loncat(t,i*.18,.9,.30),buka:.4}));kel(t,0,2.8,-1.2,5.4,3.6,1)},sh(0,0,11));
 add(BB.q1,BB.q2,[-1.2,3.2,12.4,.1,3.4,-.5,35],[.2,3.2,11.2,.15,3.4,-.5,35],t=>{const q=kt('q1',/lima/i);lima(t,1e9,{d:i=>t>q+i*.16&&t<q+.45+i*.16?{dy:.35*S1(PI*(t-q-i*.16)/.45)}:{}});LIMA.forEach((_,i)=>lc(i,t,X5[i],4.98,.1,q+i*.16,1e9,.80))},{...sh(0,0,12),larut:.3});
 add(BB.q2,BB.q3,[.6,3.1,13.2,.6,2.75,-.3,36],[.8,2.9,12.6,.7,2.6,-.2,36],t=>lima(t,td),{...sh(0,0,12),larut:.2});
 add(BB.q3,z,[.2,3.0,14.2,.2,2.95,0,36],[.2,3.0,13.8,.2,2.95,0,36],t=>lima(t,td),{...sh(0,0,12),larut:.3});
 // dalam gelung, monyet yang dua itu sudah berada di bawah; permainan bola berkala 4 saat dilicinkan oleh pudar silang
 loop('kuiz',u=>[.2+.35*S1(u*2*PI),2.2,13.3,.2,2.2,0,36],(u,t)=>lima(t,v.kuiz[0]-20),sh(0,0,12));
 add(v.semak[0],BB.r1,[.2,3.0,13.0,-.2,3.2,0,36],[-.4,3.2,11.6,-.8,3.5,-.4,35],t=>lima(t,td-20),sh(0,0,12));
 add(BB.r1,v.semak[1],[-.6,3.5,10.6,-.95,3.6,-.4,36],[-.7,3.5,9.8,-1.0,3.65,-.4,36],t=>{const q=i=>BB['r'+(i+1)]+.35;lima(t,td-20,{d:i=>i<3&&t>q(i)&&(t<q(i)+.6||t>q(2)+.5)?{...PM.sorak(t),dy:.30*A1(S1((t-q(i))*PI/.6)),buka:.6}:{}});[0,1,2].forEach(i=>lc(i,t,X5[i],5.00,.1,q(i),1e9,.86))},{...sh(-1,0,10),larut:.25})}
 // semua watak bersorak
 const ramai=(t,g,o={})=>{const w=(t+0)*PI/1.0;bu(t,{x:0,z:-1.0,s:1.15,y:.10*A1(S1(w)),L:[-.80,1.40+.20*S1(w),.2],R:[.80,1.40-.20*S1(w),.2],kepala:[0,0,.10*S1(w/2)],buka:.10+.16*A1(S1(w)),riang:1,...o.by});LIMA.forEach((n,i)=>my(n,t,{x:[-1.15,1.15,-2.6,2.6,4.0][i]*(i===4?1:1),z:[2.0,2.0,1.2,1.2,.5][i],ry:[.05,-.05,.15,-.15,-.25][i],...g(n,i)}))};
 loop('pesta',u=>[.5+.8*S1(u*2*PI),2.6,11.4,.5,2.35,0,37],(u,t)=>{ramai(t,(n,i)=>({...PM.sorak(t+i*.3),...loncat(t,i*.2,1.0,.32),buka:.4}));kel(t,0,3,-1.8,5.6,4,1)},sh(0,0,12));
 // ================= 8. penutup =================
 {const[a,z]=v.tutup,lam=(t)=>(n,i)=>({...PM.lambai(t+i*.3,i%2?1:-1),...PM.pinggang(i%2?-1:1),kepala:[0,0,.08*S1(t*2.4+i)]});
 add(a,BB.z1+3.3,[-2.0,2.7,12.0,.5,2.1,0,36],[-.2,2.6,10.6,.5,2.1,0,36],t=>{ramai(t,lam(t),{by:{L:[-.85,1.75+.12*S1(t*8),.2],R:[.50,.95,.34],y:0}});kel(t,0,3,-1.8,5.6,4,.8)},sh(0,0,12));
 add(BB.z1+3.3,BB.z2,[.8,2.2,8.8,0,1.7,1,35],[.2,2.1,8.0,0,1.7,1,35],t=>TIGA.forEach((n,i)=>my(n,t,{x:[0,-1.9,1.9][i],z:[1.6,1.0,1.0][i],...PM.tepuk(t+i*.2),...loncat(t,i*.25,.9,.14)})),{...sh(0,0,9),larut:.3});
 add(BB.z2,BB.z3,[.9,2.3,9.4,1.0,1.95,1,35],[1.0,2.2,8.8,1.0,1.95,1,35],t=>{my('momo',t,{x:-1.7,z:1.2,ry:.35,...PM.tunjuk(1,.60,.80,.34),...PM.pinggang(-1),kening:.6});[0,1,2].forEach(i=>lc(i,t,.15+i*1.45,1.75,1.2,BB.z2+.3+i*.28,1e9,1.25))},{...sh(0,0,9),larut:.3});
 add(BB.z3,BB.z4,[-.6,3.2,12.0,0,3.4,-.5,35],[.2,3.2,11.4,0,3.4,-.5,35],t=>{pokok(t);TIGA.forEach((n,i)=>duduk(n,t,X3[i],i%2?PM.tepuk(t):PM.lambai(t,i?1:-1)));[0,1,2].forEach(i=>lc(i,t,X3[i],5.05,.1,BB.z3+.35+i*.32,1e9,.95))},{...sh(0,0,12),larut:.3});
 add(BB.z4,BB.z5,[.2,3.2,12.2,.0,3.3,5,37],[-.1,3.2,11.8,.0,3.3,5,37],t=>{const q=BB.z4+.8;ada(tg,.10,1.72+.025*S1(t*1.6),5,.86);tg.rotation.set(0,0,.04*S1(t*1.2));tg.set(t,[0,n0(t,q+.4,q+1.1),n0(t,q,q+.7)]);bu(t,{x:-3.35,z:.4,s:.98,ry:.42,L:[-.12-.16*A1(S1(t*6)),1.05,.62],R:[.12+.16*A1(S1(t*6)),1.05,.62],riang:1})},{...sh(0,2,9),larut:.3});
 add(BB.z5,BB.z6,[.5,2.8,12.0,.5,2.75,0,37],[.5,2.7,11.0,.5,2.6,0,37],t=>{ramai(t,(n,i)=>({...PM.sorak(t+i*.3),...loncat(t,i*.15,.8,.42),buka:.6}));kel(t,0,3.2,-1.8,6,4.4,1)},{...sh(0,0,12),larut:.25});
 add(BB.z6,z,[1.6,2.7,11.0,.5,2.5,0,37],[-.2,3.1,12.6,.5,2.8,0,38],t=>{ramai(t,lam(t),{by:{L:[-.50,.95,.34],R:[.85,1.75+.12*S1(t*8),.2],y:0}});kel(t,0,3,-1.8,5.8,4.2,1)},{...sh(0,0,12),larut:.35})}
 // latar permainan: kamera tetap supaya gambar monyet di dalam aplikasi sentiasa tepat di atas dahan
 loop('pokok',()=>[.2,2.3,12.4,.2,2.3,0,36],(u,t)=>pokok(t),sh(0,0,12));
 return B};
