// Babak Episod 30 "Sampai Jumpa, Ramadan" (penutup siri). Ramadan ditunjuk sebagai cahaya dalam tanglung dan sebuah beg, bukan orang. Komen "// i: ..." dipakai untuk jadual skrip.
const TM=(t,x,y,z,s=1,k=1)=>{const g=letak('ttm',x,y+.10*S1(t*1.5),z,s,.25*S1(t*.7));g.set(t,k);return g};
const BG=(t,x,z,s=1,b=0,ry=0)=>{const g=letak('bgR',x,0,z,s,ry);g.set(b,t);return g};
const TG1=(t,x,z,s=1,o={},ry=0)=>letak('tong',x,0,z,s,ry).set({t,buka:kelip(t,2),...o});
const SJ=(t,x,z,s=1,o={},ry=0)=>letak('sj',x,0,z,s,ry).set({t,buka:kelip(t,5),...o});
const TK=(x=1.35)=>GL(x,-3.2,1.1);
const malam=(o={})=>DK({lp:[lw(0,8,8,0x8a7ad8,16,40),lw(0,4.2,-3.6,0xffc070,20,18),lw(5,7,-6,0x6a7aff,9,26)],...o});
const gd=()=>({cam:[[3.5,10,-20,0,21,-100,45],[1.4,10.3,-23,0,22,-100,44]],sh:[0,6,-90,50],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.45}),lp:[lw(0,12,-66,W2,80,60),lw(-22,8,-70,W1,44,50),lw(22,8,-70,W1,44,50)]});
const GU={sh:[0,3,-24,14],bl:[.17,.30,-1],br:.042,g:t=>({bayu:.3}),lp:[lw(0,8,-16,W2,34,34),lw(-6,5,-24,W1,16,24),lw(8,8,-34,0x9a90ff,26,40)]};
const HN=(o={})=>HM(.8,o);
Object.assign(PB,{pinggir:()=>{const k=new K();k.b(2.4,.10,2.4,0xe9d8b8,0,0,0,{r:.8});return k.jadi()}});
export default [
['T','halaman',t=>{BG(t,.0,3.2,.62,0,-.15);TM(t,0,2.35,3.2,.62);return cam3(t,0,3.5,[-1.6,6.0,16.4,0,4.3,1,44],[.3,5.4,14.2,0,3.9,1,44])},HN()],
// 0: Rumah kampung menyala; al-Quran dan pelita di atas meja
[0,'halaman',(t,u)=>kam(u,[2.0,7.4,24,0,6.6,-3,45],[.6,7.0,21.4,0,6.4,-3,45]),HM(1)],
[[0,'Rumah'],'dalam',(t,u)=>{letak('mejaR',0,.0,-5.6,1.05);letak('pl',.95,.98,-5.4,1.0).set(t,1);letak('kitab',-.75,.98,-5.4,.62);letak('mt',0,.03,-3.2,.55);return kam(u,[-1.4,5.6,3.4,0,2.9,-5.6,43],[-.2,5.1,2.4,0,2.7,-5.6,43])},malam()],
// 1: Beg hijau dekat pintu; cahaya dalam tanglung keluar dari beg
[1,'dalam',(t,u)=>{letak('pt',0,-.2,-8.6,1.05).set(.15);BG(t,0,-5.6,.72,0,-.2);return kam(u,[1.6,5.4,3.6,0,3.0,-6,43],[.2,4.9,2.4,0,2.9,-6,43])},malam()],
[[1,'Ramadan'],'dalam',(t,u)=>{letak('pt',0,-.2,-8.6,1.05).set(.5);const v=back(clamp(u*2.2));BG(t,0,-5.6,.66,0,-.2);TM(t,0,mix(1.4,3.05,v),-5.4,.78*Math.max(.01,v),v);return kam(u,[-1.4,5.0,3.4,0,2.9,-6,43],[-.1,4.7,2.6,0,2.9,-6,43])},malam()],
// 2: Jam Loceng dari Episod 15
[2,'dalam',(t,u)=>{jm(0,2.25,-5.4,.98,{t,jam:12,buka:kelip(t,1),mul:.05,look:[.5,.1]});return kam(u,[-1.2,4.4,2.4,0,2.9,-5.4,43],[-.2,4.2,1.8,0,2.9,-5.4,43])},malam()],
// 3: Jam Loceng muram memandang tanglung
[3,'dalam',(t,u)=>{jm(-.75,1.85,-5.4,.80,{t,jam:12,buka:kelip(t,1),mul:ucap(t,3)*.9,marah:-.75,brow:.6,look:[.6,.2]});TM(t,1.35,2.9,-5.0,.55);return kam(u,[1.0,4.6,3.4,0,2.8,-5.4,43],[.1,4.4,2.6,0,2.8,-5.4,43])},malam()],
// 4: Tong Sampah dari Episod 19, dah kurus
[4,'halaman',(t,u)=>{TG1(t,0,3.0,.95,{gem:0,mul:.1,brow:.6,look:[.4,.2],lid:.1});return kam(u,[-1.2,5.0,11.4,0,2.9,3,43],[-.1,4.8,10.6,0,2.9,3,43])},HN()],
// 5: Tong mengembang balik
[5,'halaman',(t,u)=>{const k=ss(m(5,'gemuk')-.3,m(5,'balik')+.2,t);TG1(t,0,3.0,.95,{gem:.75*k,mul:ucap(t,5)*.8,mm:-.0-.75*k,marah:-.4-.4*k,brow:.6,look:[.3,mix(.1,-.4,k)],aL:mix(.9,.3,k),aR:mix(.9,.3,k),lid:.12+.10*Math.abs(S1(t*6))});return kam(u,[1.2,5.0,11.6,0,2.9,3,43],[.1,4.8,10.8,0,2.9,3,43])},HN()],
// 6: Ketupat dari Episod 21
[6,'dalam',(t,u)=>{kt(t,0,.9*Math.abs(S1(u*5))*(1-u)+.05,-5.3,1.10,0,{mul:.3,brow:1.0,aL:.8,aR:.8});return kam(u,[1.0,4.4,2.4,0,2.3,-5.4,43],[.1,4.2,1.8,0,2.3,-5.4,43])},DO({lp:DS(.9)})],
// 7: Ketupat pakai songkok, bintang bertabur
[7,'dalam',(t,u)=>{const k=lam(t,m(7,'Giliran')-.1,.2);kt(t,0,.35*k*Math.abs(S1((t-m(7,'Giliran'))*7))+.05,-5.3,1.10,.2*S1(t*4),{mul:ucap(t,7),brow:1.2,aL:mix(.8,2.6,k),aR:mix(.8,2.6,k),fL:.2,topi:k>.5?1:0});if(k>.3)for(let i=0;i<10;i++)letak('bt'+(i+1),(i%5-2)*.95,1.2+((i*1.7+t*2.2)%5),-6.6,.10,t*2+i);return kam(u,[-1.0,4.4,2.6,0,2.5,-5.4,43],[0,4.3,2.0,0,2.5,-5.4,43])},DO({lp:DS(1)})],
// 8: Jam, Tong dan Sejadah pandang Ketupat; Ketupat terduduk
[8,'dalam',(t,u)=>{jm(-1.55,1.45,-5.6,.62,{t,jam:12,buka:.75,mul:0,marah:-.1,brow:-.2,look:[.7,-.3]});TG1(t,1.55,-5.6,.62,{buka:.7,mul:0,mm:-.4,brow:-.2,look:[-.7,-.3]},-.25);SJ(t,0,-6.8,.95,{buka:.7,mul:0,brow:-.2,look:[0,-.5]});kt(t,0,.05,-3.7,.55,0,{mul:.18,brow:1.3,aL:2.4,aR:2.4,topi:1,look:[.6*S1(t*4),.2]});return kam(u,[1.0,5.4,4.4,0,2.8,-5.4,43],[.1,5.1,3.6,0,2.8,-5.4,43])},DO({lp:DS(.8)})],
[[8,'Ketupat'],'dalam',(t,u)=>{const k=ss(m(8,'Ketupat'),m(8,'duduk')+.2,t);kt(t,0,.05-.18*k,-5.3,1.08,0,{mul:mix(.15,0,k),marah:-.7*k,brow:mix(1.2,.5,k),aL:mix(2.4,.15,k),aR:mix(2.4,.15,k),sq:.13*k,topi:1,look:[.5*k,-.5*k]});return kam(u,[-.8,4.3,2.2,0,2.2,-5.4,43],[0,4.1,1.6,0,2.1,-5.4,43])},DO({lp:DS(.7)})],
// 9: Sejadah dari Episod 18, tunduk
[9,'dalam',(t,u)=>{SJ(t,0,-5.4,1.05,{buka:mix(1,.55,ss(.4,.9,u))*kelip(t,5),mul:0,marah:-.25,brow:.5,look:[0,mix(0,-.3,u)]});return kam(u,[1.0,4.6,2.8,0,2.6,-5.4,43],[0,4.3,1.6,0,2.6,-5.4,43])},malam()],
// 10: Angah di depan tangga dengan beg dan tanglung
[10,'halaman',(t,u)=>{org('L',t,{...duduk,x:-.75,z:2.8,ry:.35,hL:[-.12,1.0,.95],hR:[.12,1.0,.95],mouth:.02,marah:-.4,brow:.6,look:[.5,-.1]});BG(t,1.6,2.6,.42,0,-.4);TM(t,1.6,1.95,2.8,.46);return kam(u,[-1.8,6.4,17.2,0,4.2,1,43],[-.3,5.9,15.4,0,4.0,1,43])},HN()],
// 11: Angah bercakap dengan cahaya; al-Quran terbuka
[11,'halaman',(t,u)=>{org('L',t,{...duduk,x:-1.05,z:3,ry:.6,hL:[-.2,1.05,.95],hR:[.3,1.15,1.0],mouth:ucap(t,11),marah:-.5,brow:.9,look:[.6,.2]});TM(t,1.35,2.5,3.2,.62);return kam(u,[-1.0,4.8,11.4,0,3.0,3,43],[-.1,4.6,10.6,0,3.0,3,43])},HN()],
[[11,'Aku'],'halaman',(t,u)=>{org('L',t,{...duduk,x:0,z:3,ry:.15,hL:[-.55,1.0,1.0],hR:[.42,1.25,.95],pR:[1,-.4,0],mouth:ucap(t,11),marah:-.75,brow:1,look:[.4,t>m(11,'Quran')?-.4:.2]});letak('kitab',0,.05,4.9,.55,PI);return kam(u,[1.0,5.2,11.6,0,2.9,3.4,42],[.1,5.0,10.6,0,2.9,3.4,42])},HN()],
// 12: Tanglung malap sekejap, kemudian terang
[12,'halaman',(t,u)=>{const k=1-.75*S1(PI*clamp((t-m(12,'kelip')+.05)/.45));TM(t,0,3.1,3,1.05,k);return kam(u,[-.8,4.4,10.4,0,3.4,3,43],[0,4.2,9.4,0,3.4,3,43])},HN()],
// 13: Tiga puluh tanglung; Angah gosok mata masa sahur; tangan berhenti dekat kurma
[13,'halaman',(t,u)=>{for(let i=0;i<30;i++)letak('le'+i,-2.1+(i%6)*.84,2.0+Math.floor(i/6)*.86+.05*S1(t*2+i),1.8,.17*back(clamp(u*2.4-i*.035))+.001).set?.(1);return kam(u,[.8,4.6,12.2,0,4.4,1.8,42],[0,4.5,11.4,0,4.3,1.8,42])},HM(.6)],
[[13,'Bangun'],'dalam',(t,u)=>{org('L',t,{...duduk,x:-.6,z:-5.6,ry:.15,blink:.35+.15*S1(t*2),hL:[-.42,1.0,.75],hR:[mix(.5,.36,.5+.5*S1(t*5)),2.55,.75],pR:[1,-.2,0],mouth:.35,marah:-.2,brow:.5});jm(1.5,1.22,-6.2,.52,{t,jam:4.5,bunyi:1,mul:.5,buka:1});letak('pl',1.0,.05,-3.6,1).set(t,1);return kam(u,[1.0,5.0,3.2,0,2.7,-5.6,43],[.1,4.8,2.6,0,2.7,-5.6,43])},DK({lp:TK(1.6)})],
[[13,'Berhenti'],'dalam',(t,u)=>{const k=ss(0,.35,u)*(1-.55*lam(t,m(13,'dekat')-.1,.3));letak('mejaR',0,.35,-4.7,1);letak('air1',.75,1.45,-4.3,.36).set?.(1);letak('png',-.75,1.45,-4.3,.62);letak('krm',-.95,1.62,-4.3,1.2);letak('krm2',-.6,1.62,-4.2,1.2);org('L',t,{x:0,z:-6.5,hR:[.45,1.45+.25*(1-k),mix(.8,1.5,k)],hL:[-.5,1.3,.7],mouth:.05,marah:-.2,brow:.9,look:[.2,-.5]});return kam(u,[-1.0,5.2,2.8,0,3.0,-5.6,43],[-.1,4.9,2.0,0,3.0,-5.6,43])},DO({lp:DS(.9)})],
// 14: Angah dan Naim bersalam; adik hulur bubur kepada Pak Din
[14,'halaman',(t,u)=>{const k=lam(t,m(14,'Maafkan')+.1,.4);org('L',t,{x:-1.15,z:3,ry:.85,hR:[.30,1.55,1.2],hL:[-.25,1.45,1.15],mouth:.25,brow:.7,blink:.8});org('N',t,{x:1.15,z:3,ry:-.85,hL:[-.30,1.6,1.2],hR:[.25,1.5,1.15],mouth:.4,brow:.8,blink:.8});letak('ht',0,3.9+.15*S1(t*3),3.4,.36*k+.001,.2*S1(t*2));return kam(u,[-1.2,5.2,12.4,0,3.5,3,43],[0,5.0,11.4,0,3.4,3,43])},HM(1)],
[[14,'Ingat'],'halaman',(t,u)=>{org('D',t,{x:-1.15,z:3,ry:.75,hL:[-.35,1.45,1.05],hR:[.35,1.45,1.05],mouth:.5,brow:.9,look:[.5,.1]});org('PD',t,{x:1.25,z:3,ry:-.7,hL:[-.35,1.25,1.0],hR:[.35,1.25,1.0],mouth:.45,brow:.8,look:[-.5,-.1]});letak('mangkuk',0,1.45,4.1,.6);return kam(u,[1.2,5.0,11.8,0,3.1,3,43],[.1,4.8,10.8,0,3.1,3,43])},HM(1)],
// 15: Tanglung terapung atas beg
[15,'halaman',(t,u)=>{BG(t,0,2.8,.62,0,.15);TM(t,0,2.95,2.8,.85);return kam(u,[1.2,5.4,12.0,0,3.0,3,43],[.2,5.0,10.6,0,2.9,3,43])},HN()],
// 16: Angah merenung
[16,'halaman',(t,u)=>{org('L',t,{...duduk,x:0,z:3,ry:.05,hL:[-.12,1.0,.95],hR:[.12,1.0,.95],mouth:0,marah:-.45,brow:mix(.6,1.1,u),look:[.1,.25],blink:kelip(t,3)});return kam(u,[.7,4.6,10.4,0,3.0,3,41],[0,4.3,8.2,0,3.1,3,40])},HM(.5,{lp:[lw(0,5,8,0xffc870,34,20),lw(0,8.5,-8.5,W1,18,34),lw(-7,8,8,0x8a94ff,20,40)]})],
// 17: Kubah hijau; sejadah, lima pelita menyala satu-satu, tunas kecil
[17,'gurun',()=>{},gd()],
[[17,'Amalan'],'gurun',(t,u)=>{letak('mt',0,.05,-23.2,.95);letak('lt1',1.55,0,-23.6,.5).set(1);nurI(1,t,0,2.2,-24.4,.7,.26,.4);return kam(u,[1.2,5.0,-13.0,0,2.0,-23.6,42],[.1,4.7,-14.2,0,2.0,-23.6,42])},GU],
[[17,'berterusan'],'gurun',(t,u)=>{const n=Math.min(5,1+Math.floor(u*7));for(let i=0;i<5;i++){const k=back(clamp(u*6.4-i*.95));letak('lt'+(i+1),(i-2)*.78,0,-23.4-.25*Math.abs(i-2),.42*Math.max(.001,k)).set(1)}return kam(u,[-1.2,4.4,-13.2,0,1.9,-23.6,42],[-.1,4.2,-14.6,0,1.9,-23.6,42])},GU],
[[17,'walaupun'],'gurun',(t,u)=>{letak('pkT',0,0,-23.4,1.0).set(t,back(clamp(u*2)));nurI(1,t,0,1.7,-24.2,.6,.26,.4);return kam(u,[.8,3.4,-15.4,0,1.5,-23.4,42],[0,3.2,-16.6,0,1.5,-23.4,42])},GU],
// 18: Angah solat, membaca satu muka, masukkan duit ke tabung
[18,'dalam',(t,u)=>{letak('mt',0,.03,-4.6,.9);siap('L',t,0,-5.6,0,{blink:0});return kam(u,[1.2,5.2,3.2,0,2.9,-5.4,43],[.1,4.9,2.6,0,2.9,-5.4,43])},DK({lp:TK(1.6)})],
[[18,'Satu'],'dalam',(t,u)=>{org('L',t,{...duduk,x:0,z:-6.2,hL:[-.42,1.02,1.0],hR:[.42,1.02,1.0],hx:.18,look:[0,-.5],mouth:.14+.1*Math.abs(S1(t*3)),brow:.5});letak('kitab',0,0,-4.0,.76,PI);return kam(u,[-1.0,5.2,3.2,0,2.7,-5.4,43],[-.1,4.9,2.4,0,2.7,-5.4,43])},DK({lp:TK(-1.6)})],
[[18,'Seringgit'],'surau',(t,u)=>{const k=ss(.1,.55,u);letak('tabung',.0,.0,1.6,1.0);letak('wang',-.1,mix(4.4,2.9,k),1.75,.34,.1).set(0);org('L',t,{x:-1.55,z:.4,ry:.7,hR:[.55,mix(2.4,2.0,k),1.1],pR:[1,-.3,0],hL:[-.4,1.1,.5],mouth:.3,brow:.8,look:[.4,-.1]});return kam(u,[1.2,5.2,10.2,0,3.0,1,43],[.1,4.9,9.4,0,3.0,1,43])},{sh:[0,3,1,16],bl:[.16,.40,-1],br:.045,lp:LS2}],
// 19: Pelita di padang; enam bulan sabit, dua kali
[19,'gurun',(t,u)=>{for(let i=0;i<4;i++)letak('lt'+(i+1),(i%2?1:-1)*(1.35+.25*(i>>1)),0,-22.6-(i>>1)*2.2,.42).set(1);return kam(u,[1.6,5.2,-13.6,0,2.0,-24,43],[.4,4.8,-15.0,0,1.9,-24,43])},GU],
[[19,'enam'],'gurun',(t,u)=>{const q=t>m(19,'Enam')-.1;for(let i=0;i<6;i++){const k=back(clamp((t-m(19,q?'Enam':'enam'))*3.2-i*.45+.6));letak('bln'+(i+1),(i%3-1)*1.35,3.2-Math.floor(i/3)*1.3,-23.6,.46*Math.max(.001,k),.12*S1(t+i),0,0).set(q?1:(i+1)/6)}nurI(1,t,0,.9,-23.8,.9,.28,.4);return kam(u,[-.8,4.0,-13.4,0,3.0,-23.6,42],[0,3.8,-14.4,0,3.0,-23.6,42])},GU],
// 20: Angah mengintai dalam beg yang bercahaya
[20,'halaman',(t,u)=>{const k=ss(m(20,'buka')-.1,m(20,'sikit')+.2,t);BG(t,0,4.0,.68,.75*k,0);org('L',t,{...duduk,x:0,z:1.7,hL:[-.7,1.3,1.1],hR:[.7,1.3,1.1],mouth:.1+.35*k,brow:.7+.5*k,look:[0,-.5],hx:.12});for(let i=0;i<7;i++)nurI(i+1,t,(i-3)*.42+.2*S1(t+i),1.6+((i*.47+t*.8)%2.0)*k,4.2,.7*k,.12,.4);return kam(u,[1.2,6.0,12.6,0,2.9,2.6,42],[.1,5.8,11.4,0,2.8,2.6,42])},HN()],
// 21: Angah liat bangun; kerusi ayah; nenek ketawa; selipar tersusun di surau
[21,'dalam',(t,u)=>{tid(t,1.55,-4.8,.92,'L');jm(-1.0,3.6,-6.6,.42,{t,jam:4.6,bunyi:1,mul:.6,buka:1});return kam(u,[-1.4,6.4,4.6,-.4,2.9,-5.2,43],[-.9,6.1,4.0,-.4,2.9,-5.2,43])},DK({lp:TK(-1.8)})],
[[21,'Kerusi'],'dalam',(t,u)=>{letak('ka',0,0,-6.0,1.15,.35+.1*S1(t));nurI(1,t,0,3.0,-6.6,.7,.40,.4);return kam(u,[1.2,5.0,3.0,0,2.7,-6,43],[.2,4.7,2.2,0,2.7,-6,43])},malam()],
[[21,'Gelak'],'dalam',(t,u)=>{org('NT',t,{...duduk,x:0,z:-5.6,ry:.1,hL:[-.35,1.3,.85],hR:[.2,1.55,.85],mouth:.65+.15*S1(t*14),blink:0,brow:.9,hx:-.06+.04*S1(t*14),y:.04*Math.abs(S1(t*14))});return kam(u,[-1.0,4.9,2.2,0,2.9,-5.6,43],[-.1,4.7,1.6,0,2.9,-5.6,43])},DO({lp:DS(.95)})],
[[21,'Selipar'],'laman',(t,u)=>{letak('slt',0,.02,5.4,1);return kam(u,[1.8,7.4,16.0,0,2.2,4,43],[.3,6.6,14.6,0,2.0,4,43])},LM()],
// 22: Pinggan tinggal di meja; sejadah, hati dan bunga masuk ke dalam beg
[22,'dalam',(t,u)=>{letak('mejaR',0,.9,-5.2,1.05);letak('png',-.95,2.0,-5.0,.85);letak('pnm',.75,2.0,-4.8,.85);letak('krm',-1.0,2.18,-5.0,1.2);letak('cw',1.75,2.0,-5.4,.8);return kam(u,[-1.2,5.6,1.8,0,2.4,-5.2,43],[-.2,5.3,1.0,0,2.4,-5.2,43])},malam()],
[[22,'Yang#2'],'halaman',(t,u)=>{const k=ss(m(22,'itu')-.2,me(22)+.2,t);BG(t,0,3.0,.80,.8*(1-k),0);['mt','ht','bunga','ht2','lt1'].forEach((n,i)=>{const v=clamp(u*2.6-i*.32),x=[-1.9,1.8,-1.2,1.1,0][i],h=3.6+.5*S1(PI*v);if(v>0&&v<.98){if(n==='mt')letak('mt',mix(x,0,v),mix(4.2,1.5,v),3,.26*(1-.5*v),t,1.2);else if(n==='lt1')letak(n,mix(x,0,v),mix(4.4,1.4,v),3,.34*(1-.5*v)).set(1);else letak(n,mix(x,0,v),mix(4.2,1.5,v),3.2,.34*(1-.5*v),t*2)}});return kam(u,[1.0,5.4,11.8,0,2.8,3,43],[0,5.1,10.6,0,2.8,3,43])},HN()],
// 23: Kubah hijau dengan cahaya; takbir ditulis pada skrin
[23,'gurun',(t,u)=>{for(let i=0;i<9;i++)nurI(i+1,t,(i-4)*2.0+1.0*S1(i*2.3),7+((t*.8+i*1.9)%9),-44-(i%3)*4,.6,.36,.35)},gd()],
// 24: Tanglung naik ke langit, Angah memandang
[24,'halaman',(t,u)=>{const v=ss(.05,1,u);TM(t,0,mix(2.4,8.6,v),2.2,.80);org('L',t,{x:0,z:3.4,ry:PI+.06,hL:[-.4,1.0,.3],hR:[.4,1.0,.3]});return kam(u,[1.4,4.4,17.6,0,mix(4.4,6.4,v),1,45],[.2,4.2,18.6,0,6.8,1,45])},HN()],
// 25: Tong dan Jam melambai; Ketupat menangis
[25,'halaman',(t,u)=>{TG1(t,0,3.0,.92,{gem:.2,mul:.25,marah:-.3,brow:.8,aR:2.4+.4*S1(t*8),fR:.2,look:[.2,.6],lid:.12});return kam(u,[-.8,4.8,11.4,0,2.7,3,43],[0,4.7,10.8,0,2.7,3,43])},HN()],
[[25,'Jam'],'halaman',(t,u)=>{jm(0,1.85,3.0,.80,{t,jam:12,mul:.25,marah:-.4,brow:.8,look:[.2,.6],buka:kelip(t,2),goyang:0});return kam(u,[.8,4.6,10.8,0,3.0,3,43],[0,4.5,10.0,0,3.0,3,43])},HN()],
[[25,'Ketupat'],'halaman',(t,u)=>{kt(t,0,.05,3.0,1.0,0,{buka:.35,mul:.35+.1*S1(t*9),mm:-.9,marah:-.9,brow:.9,aL:.5,aR:2.3+.4*S1(t*9),topi:1,hz:.05*S1(t*3)});for(let i=0;i<4;i++){const v=(t*.9+i*.5)%1,d=i%2?1:-1;letak('ts'+(i+1),d*(.55+.35*v),2.6-1.6*v*v,4.2,.35*(1-.4*v))}return kam(u,[-.8,4.3,10.6,0,2.4,3,43],[0,4.1,9.8,0,2.4,3,43])},HN()],
// 26: Angah melambai ke langit
[26,'halaman',(t,u)=>{org('L',t,{x:0,z:3,ry:.05,hR:[.85,2.45+.10*S1(t*7),.55],pR:[1,-.3,0],hL:[-.4,1.1,.4],mouth:ucap(t,26,0,undefined,.1),mm:0,marah:t>m(26,'Kalau')-.1?-.35:0,brow:.9,look:[.1,.55],hx:-.10});return kam(u,[.8,4.6,10.0,0,3.5,3,42],[0,4.4,8.8,0,3.5,3,42])},HN({lp:[lw(0,8,8,0xffd090,30,26),lw(0,8.5,-8.5,W1,24,34),lw(-7,8,8,0x8a94ff,22,40)]})],
// 27: Angah menggeliat bangun; Jam Loceng terkejut
[27,'dalam',(t,u)=>{const v=ss(.2,.6,u);letak('td',1.55,.05,-4.8,.92);org('L',t,{...duduk,x:mix(.6,.2,v),z:-4.9,y:1.0,ry:.1,blink:mix(.2,1,v),hL:[-.8,mix(1.2,2.7,v)-1.3*ss(.75,1,u),.4],hR:[.8,mix(1.2,2.7,v)-1.3*ss(.75,1,u),.4],mouth:.35*S1(PI*clamp(u*1.2)),brow:.6});return kam(u,[-1.0,6.0,4.4,.1,3.7,-5,43],[-.1,5.8,3.8,.1,3.7,-5,43])},DK({lp:[lw(0,8,8,0x8a9ae8,34,40),lw(4,5,-3,0xffc080,14,18)]})],
[[27,'Tak'],'dalam',(t,u)=>{jm(1.05,1.67,-6.6,.72,{t,jam:5.5,buka:mix(.0,1,lam(t,m(27,'siapa')-.2,.3)),mul:.35*lam(t,m(27,'siapa'),.3),mm:-.4,brow:1.3,look:[-.7,0]});org('L',t,{x:mix(-.4,-1.5,u),z:-4.8,ry:-.5,...jalan(t,6),mouth:.2,brow:.7});return kam(u,[1.0,5.2,4.4,0,3.4,-5.4,43],[.1,5.0,3.8,0,3.4,-5.4,43])},DK({lp:[lw(0,8,8,0x8a9ae8,34,40),lw(4,5,-3,0xffc080,14,18)]})],
// 28: Semua watak benda berkumpul; seluruh keluarga melambai
[28,'taman',(t,u)=>{jm(-1.75,1.22,1.0,.52,{t,jam:12,mul:.5,buka:kelip(t,1)});TG1(t,1.75,1.0,.55,{gem:.3,mul:.5,brow:.9,aR:2.2+.4*S1(t*8)},-.2);SJ(t,0,-.4,.80,{mul:.3,brow:.8});kt(t,-.70,.05,3.8,.46,.1,{mul:.6,brow:1,aL:2.2,aR:2.2+.3*S1(t*9)});{const g=letak('lima',.62,.05,3.8,.36,-.1);g.set({t,buka:kelip(t,3),mul:.5,brow:1,aR:2.2+.4*S1(t*9)})}{const g=letak('bat',1.85,.05,3.2,.36,-.2);g.set({t,isi:1,buka:kelip(t,2),mul:.5,brow:1,aL:2.2,aR:2.2})}letak('kuc',-1.95,0,3.4,.40,.2).set({t,buka:kelip(t,4),mul:.3});return kam(u,[1.4,5.0,15.4,0,2.9,1,43],[.2,4.8,14.4,0,2.8,1,43])},{sh:[0,2,0,18],bl:[-.3,.6,-1],br:.05,lp:TL(1.2)}],
[[28,'Terima'],'halaman',(t,u)=>{[['AY',-3.0,.4,.25],['I',3.0,.4,-.25],['NT',1.0,.2,-.05],['L',-1.0,.6,.05],['N',-1.2,5.0,.12],['D',1.2,5.0,-.12]].forEach(([n,x,z,r],i)=>org(n,t+i*.7,{...(i>3?duduk:{}),x,z,ry:r,hR:[.85,2.35+.14*S1(t*7+i),.5],pR:[1,-.3,0],hL:[-.4,1.05,.4],mouth:n==='L'?ucap(t,28):.45,brow:.9}));return kam(u,[1.4,8.2,23.4,0,4.4,1,43],[.2,7.8,21.6,0,4.3,1,43])},HM(1.2)],
['X','halaman',(t,u)=>{const v=ss(0,.9,u);TM(t,mix(2.2,3.1,v),mix(9.2,14.0,ss(0,.5,u)),2,.80,1);org('L',t,{x:-.7,z:3,ry:PI+.12,hL:[-.4,1.0,.3],hR:[.85,2.3+.12*S1(t*6),-.2]});org('D',t,{x:1.1,z:3.2,ry:PI-.12,hL:[-.4,1.0,.3],hR:[.4,1.0,.3]});return kam(v,[1.2,4.6,17.4,0,5.2,0,45],[0,4.2,21.0,0,6.6,0,46])},HM(.9)]
];
// tunas kecil dan bulan sabit kecil (penanda bulan)
Object.assign(PB,{pkT:()=>{const g=new T.Group(),k=new K(),L=new T.Group();k.a(new T.SphereGeometry(.75,26,14),0x7a5238,0,-.25,0,{s:[1.3,.55,1.1],r:1});const q=new K();q.tb([[0,0,0],[.05,.5,0],[-.03,1.0,0],[0,1.35,0]],.07,0x5fb060,{r:.8},14,8);for(const u of[-1,1]){q.a(new T.SphereGeometry(.42,18,12),0x6fd07a,u*.42,1.5,0,{s:[1,.30,.55],rz:u*.5,r:.7})}q.a(new T.SphereGeometry(.16,12,10),0x8fe09a,0,1.5,0,{s:[.6,1.3,.6],r:.7});L.add(q.jadi());L.position.y=.1;g.add(k.jadi(),L);g.set=(t,v)=>{L.scale.setScalar(Math.max(.001,v));L.rotation.z=.04*S1(t*2)};return g},
bln:()=>{const g=new T.Group(),k=new K(),s=new T.Shape();s.absarc(0,0,1,.963,2*PI-.963,false);s.absarc(.35,0,.85,-1.308,1.308,true);k.a(new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),0xffe2a0,0,0,0,{e:.9,r:.4});const a=k.jadi();a.rotation.z=-.35;g.add(a);g.set=()=>{};return g}});
