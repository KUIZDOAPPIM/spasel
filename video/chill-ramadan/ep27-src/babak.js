// Babak Episod 27 "Puasa Pertama Adik". Peti Sejuk ialah watak penggoda (jenaka), bukan makhluk ghaib. Komen "// i: ..." dipakai untuk jadual skrip.
const PS=(t,x,z,s=.82,ry=0,o={})=>{const g=letak('peti',x,0,z,s,ry);g.set({t,buka:kelip(t,4),...o});return g};
const DP=(t,o={})=>letak('dapur',0,.02,-9.6).set({t,api:0,wap:0,lampu:1,...o});
const Dk=(t,x,z,ry=0,p={})=>org('D',t,{x,z,ry,...p});
const jamB=(t,j,o={})=>jm(0,3.7,-6.0,1.3,{t,jam:j,buka:kelip(t,1),...o});
const siangL=(k=1)=>({lp:[lw(-.6,7.4,-3.6,0xfff0d0,28*k,26),lw(1.2,4.2,-4.6,0xffc070,14*k,14),lw(0,8,10,0xffe8c8,24*k,44)]});
const minta={hL:[-.24,1.4,.78],hR:[.24,1.4,.78]};
const TBl=(t,L,o={})=>{mjk(L);};
export default [
['T','dalam',t=>{DP(t);PS(t,1.0,-6.4,.62,-.15,{mul:.2,brow:.6,look:[-.5,-.4],aL:.5,aR:.6});Dk(t,-1.1,-4.9,.35,{look:[.6,.5],brow:1.1,mouth:.1});return cam3(t,0,3.5,[-1.2,6.4,8.4,0,5.1,-6,45],[.3,6.0,7.2,0,4.9,-6,45])},KD()],
// 0: Adik enam tahun, nak puasa
[0,'dalam',(t,u)=>{const k=lam(t,m(0,'Dia'),.3);Dk(t,0,-5.4,0,{hL:[mix(-.45,-.85,k),mix(1.9,2.2,k),mix(.85,.3,k)],hR:[mix(.45,.85,k),mix(1.9,2.2,k),mix(.85,.3,k)],mouth:.45,brow:1,y:.18*k*Math.abs(S1(t*6))});return kam(u,[1.2,4.8,3.0,0,3.0,-5.4,43],[.1,4.6,2.2,0,3.0,-5.4,43])},DO()],
// 1: "Puasa penuh?"
[1,'dalam',(t,u)=>{org('I',t,{x:1.15,z:-5.8,ry:-.5,mouth:ucap(t,1),brow:1.1,look:[-.4,-.4],hx:.10,hL:[-.12,1.4,.72],hR:[.12,1.4,.72]});Dk(t,-1.3,-5.1,.5,{look:[.4,.4],mouth:.3,brow:1,hL:[-.7,1.2,.2],hR:[.7,1.2,.2]});return kam(u,[-1.2,5.0,3.8,0,3.4,-5.5,43],[-.3,4.8,3.2,0,3.4,-5.5,43])},DO()],
// 2: "Penuh!"
[2,'dalam',(t,u)=>{Dk(t,0,-5.4,0,{hL:[-.75,1.15,.15],hR:[.62,2.5,.35],pR:[1,-.2,0],mouth:ucap(t,2),brow:.9,marah:.25,y:.16*S1(PI*clamp((t-m(2))/.4))});return kam(u,[.6,3.9,1.2,0,3.0,-5.4,42],[0,3.8,.4,0,3.0,-5.4,42])},DO()],
// 3: Sahur, tiga pinggan
[3,'dalam',(t,u,a)=>{mjk([AA]);const n=Math.min(3,Math.floor((t-a)/.55)+1);duk('D',t,AA,{...suap(t,16),brow:1});for(let i=0;i<n;i++)letak('nasi'+(i+1),[0,-1.55,1.55][i],2.07,[-6.3,-5.5,-5.5][i],.72*back(clamp((t-a-i*.55)/.3))+.001);return kam(u,[1.2,6.6,5.8,0,3.5,-6.8,43],[.1,6.2,5.0,0,3.5,-6.8,43])},DK()],
// 4: Pukul lapan pagi
[4,'dalam',(t,u)=>{jamB(t,8,{mul:.1});return kam(u,[-.8,4.4,3.2,0,4.1,-6,43],[0,4.3,2.4,0,4.1,-6,43])},DO(siangL())],
// 5: "Mak. Dah Maghrib?"
[5,'dalam',(t,u)=>{DP(t,{api:1,wap:1});org('I',t,{x:1.2,z:-6.6,ry:-.75,hL:[-.3,1.2,.8],hR:[.3,1.2,.8],mouth:.05,brow:1.2,look:[-.5,-.4]});Dk(t,-1.1,-5.2,.5,{mouth:ucap(t,5),brow:1,marah:-.4,look:[.5,.5],...minta,hz:.06*S1(t*5)});return kam(u,[-1.2,5.0,3.6,0,3.3,-5.6,43],[-.2,4.8,2.8,0,3.3,-5.6,43])},KD(siangL())],
// 6: Pukul sembilan
[6,'dalam',(t,u)=>{jamB(t,9,{mul:.1});return kam(u,[.8,4.4,3.0,0,4.1,-6,43],[0,4.3,2.2,0,4.1,-6,43])},DO(siangL())],
// 7: "Sekarang?"
[7,'dalam',(t,u)=>{Dk(t,mix(-1.6,0,ss(0,.25,u)),-4.8,.1,{mouth:ucap(t,7),brow:1.2,marah:-.5,...minta,look:[.1,.4],hz:-.10});return kam(u,[.4,4.0,1.4,0,3.0,-4.8,42],[0,3.9,.8,0,3.0,-4.8,42])},DO(siangL())],
// 8: Pukul sepuluh, adik jumpa musuh: Peti Sejuk
[8,'dalam',(t,u)=>{jm(2.0,6.0,-9.0,.7,{t,jam:10,buka:1});DP(t);const z=mix(-4.4,-5.4,u);Dk(t,-.2,z,PI-.1,{...jalan(t,5)});PS(t,.4,-9.4,.78,0,{mul:0,brow:.3,look:[-.1,-.4]});return kam(u,[1.4,5.6,5.4,0,3.9,-7,43],[.4,5.2,4.4,0,3.9,-7,43])},DO(siangL())],
[[8,'Peti'],'dalam',(t,u)=>{PS(t,0,-6.4,.92,0,{mul:.25*lam(t,m(8,'Peti')+.4,.3),marah:.6,brow:.5,look:[0,-.45],aL:.9,aR:.9,buka:.7});return kam(u,[1.2,3.4,2.2,0,4.0,-6,45],[.2,3.0,1.0,0,4.1,-6,45])},DO({lp:[lw(0,2,-2,0x9ad8ff,30,18),lw(-5,7,2,0x8a70ff,24,28),lw(4,7,0,W1,14,26)]})],
// 9: "Adik... dalam ni ada air sirap"
[9,'dalam',(t,u)=>{const k=lam(t,m(9,'Dalam'),.5);PS(t,.75,-6.6,.78,-.2,{mul:ucap(t,9),brow:.8,look:[-.6,-.5],pintu:.85*k,aL:1.2+.3*S1(t*3),aR:.4,hz:.03*S1(t*2),buka:.75});if(t>m(9,'air')-.1)letak('srp',.0,1.7+.1*S1(t*2),-3.9,.72*back(lam(t,m(9,'air')-.1,.3))+.001);Dk(t,-1.45,-4.8,.7,{mouth:.2,brow:1.2,marah:-.4,look:[.6,.2],...minta});return kam(u,[-1.2,5.0,4.6,0,3.7,-6,44],[-.2,4.8,3.8,0,3.6,-6,44])},DO({lp:[lw(0,8,2,W2,24,34),lw(1.5,3,-3,0xbfeaff,18,14),lw(-5,6,2,0x9a90ff,16,26)]})],
// 10: "Ada aiskrim, perisa coklat"
[10,'dalam',(t,u)=>{PS(t,.9,-6.8,.74,-.2,{mul:ucap(t,10),brow:.9,look:[-.5,-.5],pintu:1,aL:1.5+.4*S1(t*4),aR:.4,hz:.04*S1(t*3),buka:.7});letak('ais',.45,1.9+.12*S1(t*2.4),-3.6,.92*back(lam(t,m(10,'aiskrim')-.1,.3))+.001,.3*S1(t),0,.08);Dk(t,-1.5,-5.4,.7,{mouth:.45,mm:.0,brow:1.3,look:[.8,.1],...minta,hz:.05*S1(t*5)});return kam(u,[1.2,4.8,3.8,0,3.4,-6,44],[.2,4.7,2.8,0,3.4,-6,43])},DO({lp:[lw(0,8,2,W2,24,34),lw(1.5,3,-3,0xbfeaff,18,14),lw(-5,6,2,0x9a90ff,16,26)]})],
// 11: Adik lari, tidur; mimpi dikejar peti sejuk
[11,'dalam',(t,u)=>{const q=t<m(11,'Dia')-.1;if(q){Dk(t,mix(1.0,-.6,clamp((t-m(11)+.2)/1)),mix(-6.5,-3.6,clamp((t-m(11)+.2)/1)),-.4,{...jalan(t,16),hL:[-.7,2.1,.4],hR:[.7,2.1,.4],mouth:.7,brow:1.3,marah:-.4});PS(t,1.6,-8.4,.7,-.3,{mul:.4,brow:.8,look:[-.4,-.4],aL:1.8+.4*S1(t*9)})}else tid(t,1.0,-4.6,.95,'D');return kam(u,q?[-.8,5.2,4.6,0,3.3,-5.4,43]:[-1.3,6.6,5.0,-.75,2.4,-5,43],q?[-.4,5.0,4.2,0,3.3,-5.4,43]:[-1.0,6.3,4.4,-.75,2.4,-5,43])},DO(siangL(.9))],
[[11,'Dalam'],'awan',(t,u)=>{const x=.5*S1(t*3);Dk(t,-.9+x,3.0,.15,{...jalan(t,17),y:.2*Math.abs(S1(t*9)),hL:[-.8,2.3,.3],hR:[.8,2.3,.3],mouth:.75,mm:.9,brow:1.3,marah:-.6});const g=PS(t,1.0-x*.6,-1.4,.82,-.1,{mul:.7,mm:.4,brow:1,aL:2.2+.3*S1(t*11),aR:2.2-.3*S1(t*11),look:[-.4,-.4],hz:.10*S1(t*11),buka:1});g.position.y=.35*Math.abs(S1(t*7));letak('srp',-1.9,4.2+.3*S1(t*5),-1,.55,t);letak('ais',2.4,5.0+.3*S1(t*5+1),-1.5,.6,t,0,.3);return kam(u,[1.6,5.2,13.6,0,4.0,0,44],[-.4,5.0,12.6,0,3.9,0,44])},AO()],
// 12: Pukul dua petang, rumah senyap; adik buka peti sejuk
[12,'dalam',(t,u)=>{jamB(t,14);return kam(u,[-.6,4.4,3.0,0,4.1,-6,43],[0,4.3,2.2,0,4.1,-6,43])},DO(siangL())],
[[12,'Rumah'],'dalam',(t,u)=>{Dk(t,mix(-1.8,-.6,u),mix(-4.0,-5.2,u),PI-.5,{...jalan(t,3.6)});PS(t,.6,-8.6,.78,-.05,{mul:0,brow:.4,look:[-.3,-.4]});return kam(u,[1.6,7.2,6.4,0,3.7,-6.4,43],[.8,6.6,5.6,0,3.7,-6.4,43])},DO(siangL(.7))],
[[12,'Adik'],'dalam',(t,u)=>{const k=ss(m(12,'buka')-.1,m(12,'buka')+.7,t);PS(t,.7,-6.8,.78,-.15,{mul:.25*k,brow:.8,look:[-.5,-.5],pintu:k});Dk(t,-1.15,-5.2,mix(1.9,1.3,k),{hR:[.3,1.7,1.1],pR:[1,-.4,0],mouth:.1,brow:1,marah:-.3});return kam(u,[-1.4,5.0,4.2,0,3.4,-6,43],[-.6,4.8,3.6,0,3.4,-6,43])},DO({lp:[lw(0,8,2,W2,18,34),lw(1.0,3,-3.6,0xbfeaff,22,14),lw(-5,6,2,0x9a90ff,14,26)]})],
// 13: Satu teguk
[13,'dalam',(t,u)=>{Dk(t,0,-5.2,.2,{hL:[-.22,1.95,.95],hR:[.22,1.95,.95],blink:0,hx:-.18,mouth:.12});const h=dunia(0,-5.2,.2,TG.D||1,[0,1.65,1.05]);letak('srp',h[0],h[1],h[2],.42,0,-.35);return kam(u,[-.8,4.0,.8,0,3.0,-5.2,42],[0,3.9,0,0,3.0,-5.2,42])},DO({lp:[lw(0,8,2,W2,18,34),lw(2.4,3,-3.6,0xbfeaff,22,14),lw(-5,6,2,0x9a90ff,14,26)]})],
// 14: Lap mulut, tutup perlahan-lahan, tak ada orang nampak
[14,'dalam',(t,u)=>{const k=ss(m(14,'tutup')-.1,m(14,'tutup')+1.0,t),q=t>m(14,'Dia#2')-.1;PS(t,.8,-6.8,.78,-.15,{mul:0,brow:.7,look:[-.5,-.4],pintu:1-k});Dk(t,-1.0,-5.2,q?1.3:.4,{hR:q?[.35,1.6,1.1]:[.1,1.86,.86],pR:[1,-.4,0],mouth:.02,brow:1,marah:-.4,look:q?[.2,0]:[-.4,0]});return kam(u,[1.0,5.0,4.0,0,3.4,-6,43],[-.2,4.8,3.4,0,3.4,-6,43])},DO({lp:[lw(0,8,2,W2,20,34),lw(1.0,3,-3.6,0xbfeaff,16,14),lw(-5,6,2,0x9a90ff,14,26)]})],
[[14,'Tak'],'dalam',(t,u)=>{Dk(t,0,-5.4,.9*S1(t*3.4),{mouth:.02,brow:1.2,marah:-.5,look:[.6*S1(t*3.4+.4),0],hL:[-.25,1.2,.7],hR:[.25,1.2,.7]});return kam(u,[.8,6.4,4.6,0,3.0,-5.4,43],[.2,6.6,5.6,0,3.0,-5.4,43])},DO(siangL(.75))],
// 15: Peti sejuk pura-pura tak nampak
[15,'dalam',(t,u)=>{PS(t,0,-6.4,.92,.12,{mul:.18,mm:0,brow:1.1,look:[.9,.7],aL:.3,aR:.3,hz:.03*S1(t*4)});for(let i=0;i<3;i++){const v=(t*.7+i*.33)%1;letak('not'+(i+1),1.1+.5*v+.15*S1(t*4+i),4.6+1.0*v,-4.4,.30*S1(PI*v)+.001)}return kam(u,[-1.0,4.6,2.6,0,4.0,-6,43],[-.1,4.5,1.8,0,4.0,-6,43])},DO(siangL())],
// 16: Petang itu semua orang puji
[16,'dalam',(t,u)=>{mjk([AA,AI,AL]);letak('hd',0,2.07,ZM,1);const k=t>m(16,'Hebat')-.1;duk('D',t,AA,{...minta,mouth:.05,brow:.9,marah:-.3,look:[.5*S1(t*2),0]});duk('I',t,AI,{mouth:k?ucap(t,16,'Hebat','adik'):.3,brow:1,hR:[.7,2.0+.15*S1(t*9),.7],pR:[1,-.3,0]});duk('L',t,AL,{mouth:k?ucap(t,16,'Puasa'):.3,brow:1,hL:[-.7,2.0+.15*S1(t*9),.7],pL:[-1,-.3,0]});return kam(u,[-1.8,7.6,12.6,0,4.1,-6,44],[-.3,7.2,11.0,0,4.1,-6,44])},DO({lp:DS(1.1)})],
// 17: Adik senyum, tapi kurma rasa pahit
[17,'dalam',(t,u)=>{const k=lam(t,m(17,'Tapi')-.1,.4);mjk([AA]);duk('D',t,AA,{hR:[mix(.45,.14,k),mix(1.5,1.86,k),.98],pR:[1,-.4,0],mouth:mix(.35,0,k),marah:-.7*k,brow:.8+.2*k,look:[.1,-.4*k],hx:.08*k});const[x,z,ry]=tpt(AA),h=dunia(x,z,ry,TG.D||1,[mix(.45,.14,k),mix(1.55,1.9,k),1.12]);letak('krm1',h[0],h[1]+.8,h[2],.8).set?.(t,0);return kam(u,[1.0,5.6,2.4,0,3.5,-7.6,42],[.1,5.4,1.4,0,3.5,-7.6,42])},DO()],
// 18: Malam itu dia tak boleh tidur
[18,'dalam',(t,u)=>{letak('td',1.0,.05,-4.6,.95);baring('D',1.0-.54*.95,.05+1.02*.95,-4.6,{s:1.1,blink:1,marah:-.5,brow:1,mouth:0,look:[.4*S1(t*1.6),.2]});jm(-2.2,5.6,-9.4,.62,{t,jam:23.6,buka:.4});return kam(u,[-1.5,6.6,5.2,-.8,2.4,-5,43],[-1.1,6.2,4.2,-.8,2.4,-5,43])},DK({lp:GL(2.4,-3.4,1.1)})],
// 19: "Mak, adik minum. Satu teguk je."
[19,'dalam',(t,u)=>{const p=t>m(19,'Adik')-.1;org('I',t,{...duduk,x:1.25,z:-5.9,ry:-.55,mouth:.03,brow:.9,look:[-.5,-.1],hL:[-.4,1.0,.8],hR:[.4,1.0,.8]});Dk(t,-1.05,-5.0,.55,{mouth:ucap(t,19),marah:-.85,brow:1,look:[.4,-.1],...minta,hx:.10});return kam(u,[1.0,4.8,3.4,0,2.9,-5.5,43],[.0,4.6,2.6,0,2.9,-5.5,43])},DK({lp:GL(2.2,-3,1.3)})],
// 20: "Tapi Allah nampak, kan?"
[20,'dalam',(t,u)=>{Dk(t,0,-5.0,.3,{mouth:ucap(t,20),marah:-.9,brow:1,look:[.3,mix(-.2,.5,lam(t,m(20,'Allah')-.1,.3))],...minta});nurI(1,t,-1.2,4.4,-6,.5*lam(t,m(20,'Allah'),.6),.10,.4);return kam(u,[-.8,4.0,.8,0,3.0,-5,42],[0,3.9,-.2,0,3.0,-5,42])},DK({lp:GL(2.2,-3,1.3)})],
// 21: Mak tak marah, mak peluk
[21,'dalam',(t,u)=>{const k=ss(m(21,'Mak#2')-.2,m(21,'peluk')+.1,t);org('I',t,{...duduk,x:.75,z:-5.6,ry:-.75,mouth:.12,marah:-.4,brow:.7,blink:mix(1,0,k),look:[-.4,-.2],hL:[-.30,1.45,1.0],hR:[.25,1.35,1.05],hx:.14*k});Dk(t,mix(-1.4,-.45,k),mix(-4.9,-5.0,k),mix(.6,.95,k),{mouth:.02,marah:-.8,brow:.9,blink:mix(1,0,k),hL:[-.3,1.4,.95],hR:[.35,1.4,.9],hx:.1});nurI(1,t,.2,2.6,-3.8,.5*k,.16,.4);return kam(u,[1.0,4.7,2.8,0,2.8,-5.4,42],[0,4.5,1.8,0,2.8,-5.4,42])},DK({lp:GL(2.0,-3,1.5)})],
// 22: "Adik boleh sorok, tapi adik tak sorok. Tu lah yang puasa ajar."
[22,'dalam',(t,u)=>{org('I',t,{...duduk,x:0,z:-5.6,ry:-.2,mouth:ucap(t,22),marah:-.4,brow:.8,look:[-.3,-.3],hL:[-.4,1.25,.95],hR:[.4,1.2,.95]});return kam(u,[1.0,4.6,1.4,0,3.0,-5.6,42],[0,4.4,.6,0,3.0,-5.6,42])},DK({lp:GL(1.8,-3,1.6)})],
[[22,'Tu'],'dalam',(t,u)=>{org('I',t,{...duduk,x:.95,z:-5.6,ry:-.5,mouth:ucap(t,22,'Tu'),marah:-.3,brow:.9,look:[-.4,-.2],hL:[-.55,1.75,1.05],pL:[-1,-.4,0],hR:[.4,1.0,.8]});Dk(t,-.95,-5.1,.6,{mouth:.12,brow:1,look:[.4,.3],hL:[-.3,1.2,.7],hR:[.3,1.2,.7]});return kam(u,[-1.0,4.8,3.4,0,2.9,-5.5,42],[0,4.6,2.6,0,2.9,-5.5,42])},DK({lp:GL(1.8,-3,1.6)})],
// 23: Zaman Nabi: kanak-kanak dilatih puasa, diberi mainan bulu sampai berbuka
[23,'gurun',()=>{},()=>({cam:[[3.5,10,-20,0,21,-100,45],[1.0,10.4,-24,0,22,-100,44]],sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]})],
[[23,'Bila'],'gurun',(t,u)=>{letak('biri',-.75,0,-23.6,1.0,.35);letak('bulu',1.25,0,-23.2,.8);letak('bulu1',.6,0,-22.4,.55,1);nurI(1,t,-1.9,2.7,-24.6,.6,.16,.4);return kam(u,[1.4,4.8,-13.2,0,2.1,-23.4,42],[.2,4.4,-14.6,0,2.0,-23.4,42])},{sh:[0,3,-24,14],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.3}),lp:[lw(0,8,-16,W2,40,34),lw(-6,5,-24,W1,16,24),lw(8,8,-34,0x9a90ff,26,40)]}],
[[23,'Sampai'],'gurun',(t,u)=>{for(let i=0;i<3;i++)letak('krm'+(i+1),(i-1)*.55,.62,-23.2+.3*(i%2),1.0,i).set?.(t,0);letak('png',0,.25,-23.2,1.2);letak('biri',-2.0,0,-25.0,.72,.5);letak('lt1',1.75,0,-24.4,.62).set(1);return kam(u,[-1.2,4.4,-13.6,0,1.6,-23.4,42],[-.1,4.1,-15,0,1.6,-23.4,42])},{sh:[0,3,-24,14],bl:[.17,.30,-1],br:.042,pg:()=>.8,g:t=>({bayu:.3}),lp:[lw(0,8,-16,0xffd0a0,40,34),lw(-6,5,-24,W1,16,24),lw(8,8,-34,0xff9ab0,26,40)]}],
// 24: Esoknya cuba lagi; mak buat biri-biri kapas
[24,'dalam',(t,u)=>{Dk(t,0,-5.3,0,{hL:[-.75,1.15,.15],hR:[.75,1.15,.15],mouth:.25,brow:.6,marah:.35,y:.05*Math.abs(S1(t*5))});return kam(u,[-.9,4.4,1.8,0,3.0,-5.3,43],[0,4.2,1.0,0,3.0,-5.3,43])},DO(siangL())],
[[24,'Mak'],'dalam',(t,u)=>{const k=lam(t,m(24,'Biri-biri')-.3,.4);letak('mejaR',0,0,-5.0,1.0);if(k<.5){letak('bulu',.7,.92,-4.7,.42);letak('bulu1',-.8,.92,-4.6,.34);org('I',t,{x:0,z:-7.2,hL:[-.25,1.5,1.1],hR:[.25+.1*S1(t*8),1.6+.1*Math.cos(t*8),1.1],hx:.18,look:[0,-.7],mouth:.1,brow:.6})}else{letak('biri',0,.93,-4.7,1.0*back(k),.2*S1(t*2)).set(kelip(t,2),.4);org('I',t,{x:-1.0,z:-7.3,ry:.15,mouth:.4,brow:.9,look:[.2,-.5],...minta});Dk(t,1.15,-6.9,-.15,{mouth:.6,brow:1.2,look:[-.3,-.4],hL:[-.6,1.9,.6],hR:[.6,1.9,.6]})}return kam(u,[1.0,5.2,3.0,0,3.2,-6,43],[.1,5.0,2.2,0,3.2,-6,43])},DO(siangL())],
// 25: Pukul dua petang lagi, rumah senyap
[25,'dalam',(t,u)=>{jm(-1.7,5.7,-9.2,.8,{t,jam:14,buka:1});Dk(t,-1.0,-5.0,.6,{hL:[-.26,1.15,.85],hR:[.26,1.15,.85],mouth:.02,brow:.7,look:[.5,.2]});const h=dunia(-1.0,-5.0,.6,TG.D||1,[0,.75,1.05]);letak('biri',h[0],h[1],h[2],.42,.6);PS(t,1.3,-8.0,.74,-.3,{mul:0,brow:.5,look:[-.6,-.3]});return kam(u,[-1.4,5.4,4.8,0,3.5,-6,43],[-.4,5.1,4.0,0,3.5,-6,43])},DO(siangL(.75))],
// 26: "Adik..."
[26,'dalam',(t,u)=>{PS(t,0,-6.4,.92,-.1,{mul:ucap(t,26),brow:.8,look:[-.4,-.6],aL:1.4+.3*S1(t*4),aR:.4,hz:.04*S1(t*3),buka:.7});return kam(u,[1.0,4.6,2.2,0,4.0,-6,43],[.2,4.5,1.4,0,4.0,-6,43])},DO({lp:[lw(0,3,-2,0x9ad8ff,26,18),lw(-5,7,2,0x8a70ff,20,28),lw(4,7,0,W1,16,26)]})],
// 27: "Allah nampak."
[27,'dalam',(t,u)=>{Dk(t,0,-5.0,.15,{hL:[-.26,1.15,.85],hR:[.26,1.15,.85],mouth:ucap(t,27),brow:.7,look:[.2,.25]});const h=dunia(0,-5.0,.15,TG.D||1,[0,.70,1.05]);letak('biri',h[0],h[1],h[2],.50,.15);return kam(u,[-.7,4.1,.9,0,2.9,-5,42],[0,3.9,.1,0,2.9,-5,42])},DO(siangL(.9))],
// 28: Peti sejuk tutup mulut
[28,'dalam',(t,u)=>{const k=lam(t,m(28,'tutup')-.1,.25);PS(t,0,-6.4,.92,0,{mul:0,brow:mix(.6,1.3,k),marah:-.5*k,look:[0,-.3],aL:.3+.2*k,aR:.3+.2*k,fL:1.1*k,fR:1.1*k,buka:1,sq:.05*k});if(k>.3)letak('tapak',0,3.98,-4.92,.62*k);return kam(u,[-.8,4.6,2.0,0,4.0,-6,43],[0,4.5,1.2,0,4.0,-6,43])},DO(siangL())],
// 29: Azan; adik menangis, bukan sebab lapar
[29,'halaman',(t,u)=>{return kam(u,[1.4,7.0,22,0,6.6,-3,45],[.4,6.8,20.6,0,6.8,-3,45])},HM(1.1,{pg:()=>.95})],
[[29,'Adik'],'dalam',(t,u)=>{mjk([AA,AI,AL]);letak('hd',0,2.07,ZM,1);duk('D',t,AA,{hL:[-.16,1.5,.9],hR:[.16,1.5,.9],mouth:.16+.05*S1(t*9),mm:1,marah:-.9,brow:1,blink:.42});duk('I',t,AI,{mouth:.12,marah:-.4,brow:.9,hy:-.35,hR:[.72,1.55,.85],pR:[1,-.3,0],blink:.7});duk('L',t,AL,{mouth:.15,brow:.9,hy:.35,look:[-.4,0]});for(const u2 of[-1,1]){const v=(t*.8+(u2>0?.4:0))%1;letak('air2'+(u2>0?1:2),u2*.36,4.0-.9*v,-6.95,.10*(1-v*.4))}return kam(u,[1.0,6.6,8.4,0,3.8,-6.6,43],[.1,6.2,6.6,0,3.8,-7,42])},DO({lp:DS(1.1)})],
// 30: Kita ini dah besar, dah lama puasa
[30,'dalam',(t,u)=>{org('L',t,{x:.0,z:mix(-4.4,-5.2,u),ry:PI-.35,...jalan(t,3.6)});PS(t,.9,-8.8,.78,-.1,{mul:0,brow:.5,look:[-.3,-.1]});DP(t);return kam(u,[1.4,5.6,5.6,0,4.0,-7,43],[.6,5.3,4.8,0,4.0,-7,43])},KD({lp:[lw(0,8,2,W2,16,34),lw(1.0,3,-4.6,0xbfeaff,16,14),lw(-5,6,2,0x9a90ff,18,26)]})],
// 31: Tapi bila pintu tertutup, kita ingat tak?
[31,'dalam',(t,u)=>{org('L',t,{x:-.95,z:-5.2,ry:.55,mouth:0,marah:-.45,brow:.8,look:[mix(.6,0,lam(t,m(31,'kita'),.4)),mix(.1,.3,lam(t,m(31,'kita'),.4))],hL:[-.35,1.15,.6],hR:[.35,1.15,.6]});PS(t,1.45,-7.2,.74,-.35,{mul:0,brow:.9,look:[-.5,-.1]});return kam(u,[-1.0,5.0,3.4,0,3.7,-6,43],[-.1,4.8,2.4,0,3.7,-6,43])},DK({lp:GL(2.0,-3,1.3)})],
['X','dalam',(t,u)=>{const v=ss(0,.8,u);PS(t,1.35,-7.2,.66,-.2,{mul:.25,brow:.8,look:[-.3,-.3],aR:mix(.4,2.4+.3*S1(t*7),v)});Dk(t,-1.0,-5.2,.2,{hL:[-.26,1.15,.85],hR:[.26,1.15,.85],mouth:.4,brow:.9,blink:kelip(t,2)});const h=dunia(-1.0,-5.2,.2,TG.D||1,[0,.70,1.05]);letak('biri',h[0],h[1],h[2],.50,.2).set(kelip(t,5),.3);return kam(v,[1.2,5.6,6.4,0,3.9,-6,45],[0,6.4,9.4,0,5.2,-6,45])},DO()]
];
Object.assign(PB,{bulu:()=>{const k=new K();k.a(new T.SphereGeometry(.8,24,18),0xfff4e4,0,.8,0,{r:.95});for(let i=0;i<9;i++)k.a(new T.TorusGeometry(.79,.05,8,36),[0xf4e4cc,0xe8d4b8][i%2],0,.8,0,{rx:i*.7,ry:i*1.1,r:.95});return k.jadi()},
not:()=>{const k=new K();k.a(new T.SphereGeometry(.26,14,10),0xffe08a,-.1,0,0,{s:[1.2,.85,.6],rz:.4,r:.4,e:.4});k.c(.05,.05,1.0,0xffe08a,.14,.05,0,{r:.4,e:.4},8);k.tb([[.14,1.05,0],[.4,.85,0],[.42,.55,0]],.06,0xffe08a,{r:.4,e:.4},10,6);return k.jadi()},
tapak:()=>{const k=new K();for(const u of[-1,1]){k.a(new T.SphereGeometry(.36,18,12),0xfbe6c4,u*.22,0,0,{s:[1.15,.75,.5],rz:u*.4,r:.8});for(let i=0;i<4;i++)k.a(new T.CapsuleGeometry(.09,.36,5,10),0xfbe6c4,-u*(.22+.02*i)+u*.1,-.18+i*.15,.10,{rz:PI/2+u*.2,r:.8})}return k.jadi()},
air2:()=>sph(1,new T.MeshStandardMaterial({color:0xbfe6ff,roughness:.05,emissive:0x6ab8e8,emissiveIntensity:.5}),0,0,0,[.8,1.2,.8])});
