// Boneka kertas: kepingan berasingan (rambut, kepala, badan, lengan dua sendi, kaki) dicantum pin. Asal = tapak kaki.
const KL={sawo:'#f0bd92',cerah:'#f8d3b0',gelap:'#ad7550'};
const BN={
 adam:{k:'sawo',rb:'pendek',rw:'#43302f',bj:'t',b1:'#f2d79a',b2:'#8b8f6a',ks:'#fffaf0',lp:1},
 adamS:{k:'sawo',rb:'pendek',rw:'#43302f',bj:'sekolah',b1:'#fffdf6',b2:'#3b4f7d',ks:'#3a3138',tl:'#4f7fc0',lp:1},
 mia:{k:'cerah',rb:'ekor',rw:'#43302f',bj:'t',b1:'#79acd6',b2:'#6f7690',ks:'#fffaf0',p:1,rb2:'#ef7f64'},
 ibu:{k:'cerah',rb:'sanggul',rw:'#3f2b2c',bj:'kurung',b1:'#f2a3b1',b2:'#9a86c2',p:1,d:1,ks:'#b3574f'},
 ayah:{k:'sawo',rb:'pendek',rw:'#3a2a2a',bj:'kolar',b1:'#f2a04f',b2:'#7c8088',d:1,ks:'#5a4650'},
 nenek:{k:'cerah',rb:'sanggul',rw:'#bcb4bb',bj:'kurung',b1:'#9fc4a4',b2:'#5f8f86',p:1,d:1,cm:1,lp:1,ks:'#7a5a50',bg:1},
 datuk:{k:'sawo',rb:'pendek',rw:'#cfc9cb',bj:'kolar',b1:'#7fb0ab',b2:'#6b5a50',d:1,ms:1,ks:'#5a4650'},
 kaviS:{k:'gelap',rb:'keriting',rw:'#35262a',bj:'sekolah',b1:'#fffdf6',b2:'#3b4f7d',ks:'#3a3138',tl:'#4f7fc0'},
 nenekK:{k:'gelap',rb:'sanggul',rw:'#b5adb4',bj:'kurung',b1:'#e0a33f',b2:'#a8484f',p:1,d:1,sr:1,ks:'#7a5a50'},
 ainaS:{k:'cerah',rb:'tudung',rw:'#fffdf6',bj:'kurung',b1:'#fffdf6',b2:'#4a72b0',p:1,ks:'#3a3138'},
 meiS:{k:'cerah',rb:'bob',rw:'#33262a',bj:'sekolah',b1:'#fffdf6',b2:'#3b4f7d',p:1,sk:1,ks:'#3a3138'}};
const SP={adamS:'adam',mia:'mei',kaviS:'kavi',ainaS:'aina',meiS:'-',nenekK:'-',nenek:'-',datuk:'-'};
const kapsul=(L,a,b)=>`M0 ${-a}L${L} ${-b}A${b} ${b} 0 0 1 ${L} ${b}L0 ${a}A${a} ${a} 0 0 1 0 ${-a}Z`;
function lenganK(n,D,sx,sy,hx,hy,ar){const a1=D.d?60:43,a2=D.d?58:42,dx=hx-sx,dy=hy-sy,d=had(Math.hypot(dx,dy),Math.abs(a1-a2)+6,a1+a2-.5),a=Math.atan2(dy,dx),q=Math.acos(had((a1*a1+d*d-a2*a2)/(2*a1*d),-1,1))*ar,ex=sx+C(a+q)*a1,ey=sy+S(a+q)*a1,tx_=sx+C(a)*d,ty=sy+S(a)*d,b=Math.atan2(ty-ey,tx_-ex),pj=D.bj=='kurung'||D.pj,w=D.d?17:13.5,kl=KL[D.k];
 const at=lembar(n+'la',[-26,-26,a1+52,52],g=>gunting(g,kapsul(a1*(pj?1:.82),w+2.5,w+(pj?0:3.5)),D.b1,{d:0}),{b:4}),bw=lembar(n+'lb',[-24,-26,a2+62,52],g=>{gunting(g,`M${a2-4} -8C${a2+6} -15 ${a2+26} -13 ${a2+26} 0C${a2+26} 13 ${a2+6} 15 ${a2-4} 8Z`,kl,{d:0});gunting(g,kapsul(a2-(pj?4:0),w-(pj?0:1.5),w-(pj?-1:3.5)),pj?D.b1:kl,{d:pj?1.5:0})},{b:4});
 if(!pj&&D.d!==9){/* siku kulit di bawah lengan baju */}di(ex,ey,()=>letak(bw),{r:b});di(sx,sy,()=>letak(at),{r:a+q});di(sx,sy,()=>{isi(el(0,0,4.6),'#c98f3c');isi(el(-1.2,-1.4,1.7),'#ffe9b0')});return[tx_,ty,b]}
const RB={topi:['M-58 10C-66 -50 -44 -80 0 -80C44 -80 66 -50 58 10Z','M-63 -12C-78 -66 -44 -98 0 -98C44 -98 78 -66 63 -12Q0 -36 -63 -12Z','M-63 -12Q0 -36 63 -12L64 -28Q0 -52 -64 -28Z'], // [belakang, depan] pada koordinat kepala
 pendek:['M-60 6C-72 -54 -44 -84 0 -84C44 -84 72 -54 60 6Z','M-63 8C-76 -58 -44 -90 2 -88C52 -88 77 -54 63 8C58 2 56 -14 50 -28C34 -20 10 -24 -4 -38C-18 -26 -36 -24 -50 -28C-56 -14 -58 2 -63 8Z','M-46 -38C-36 -66 -8 -76 20 -70C2 -64 -10 -54 -16 -42C-26 -36 -36 -36 -46 -38Z'],
 ekor:['M-62 20C-76 -54 -46 -86 0 -86C46 -86 76 -54 62 20C40 44 -40 44 -62 20Z','M-64 18C-78 -58 -46 -92 2 -90C50 -90 78 -56 64 18C58 8 56 -8 52 -22C34 -16 16 -20 4 -34C-10 -20 -34 -16 -52 -22C-56 -6 -58 8 -64 18Z','M-44 -36C-34 -66 -4 -78 24 -70C4 -64 -8 -52 -14 -40C-26 -32 -36 -32 -44 -36Z'],
 sanggul:['M-60 16C-74 -54 -44 -84 0 -84C44 -84 74 -54 60 16C40 36 -40 36 -60 16Z','M-63 14C-78 -60 -42 -92 4 -88C52 -86 78 -54 62 14C58 -4 50 -26 20 -46C2 -20 -36 -10 -54 -12C-58 -2 -60 6 -63 14Z','M22 -50C38 -56 54 -38 58 -14C64 -44 50 -74 20 -78C26 -70 26 -60 22 -50Z'],
 bob:['M-66 -6C-80 40 -72 60 -50 60H50C72 60 80 40 66 -6C62 -60 40 -86 0 -86C-40 -86 -62 -60 -66 -6Z','M-65 18C-78 -58 -46 -92 0 -92C46 -92 78 -58 65 18C58 4 56 -8 52 -22C24 -14 -24 -14 -52 -22C-56 -8 -58 4 -65 18Z','M-40 -34C-34 -62 -8 -76 20 -72C2 -62 -4 -48 -6 -32C-18 -30 -30 -31 -40 -34Z']};
function kepalaK(n,D,P,to,t){const kl=KL[D.k],gx=to*14,hb=(id,p,f,b=4)=>letak(keping(n+id,[-92,-104,184,184],p,f,{b}));
 if(D.rb=='tudung'){letak(keping(n+'kp',[-70,-76,140,150],el(0,2,55,57),kl,{b:4}))}
 else{if(D.rb=='keriting')hb('rb0',gab(...[[-46,-34,30],[-22,-60,30],[14,-64,31],[44,-38,30],[54,-6,20],[-54,-4,20]].map(a=>el(...a))),gelap(D.rw,.1));else hb('rb0',RB[D.rb][0],gelap(D.rw,.14));
  for(const k of[-1,1])letak(keping(n+'tg',[-76,-20,152,50],gab(el(-58,5,11.5,14),el(58,5,11.5,14)),kl,{b:3}));
  letak(keping(n+'kp',[-70,-76,140,150],'M-57 -8C-58 36 -36 60 0 60C36 60 58 36 57 -8C54 -44 32 -62 0 -62C-32 -62 -54 -44 -57 -8Z',kl,{b:4}))}
 // muka
 const m=P.mata||'buka',kel=m=='buka'&&((t*.29+(P.benih||n.length)*.37)%1)<.04,pp=D.k=='gelap'?'#d9735c':'#f08d7c';
 for(const k of[-1,1])pudar(.62,()=>isi(el(gx+k*36,24,11.5,8.5),pp));
 for(const k of[-1,1]){const X=gx+k*22,Y=2;if(m=='gembira')garis(`M${X-9} ${Y+4}Q${X} ${Y-8} ${X+9} ${Y+4}`,DK,5);else if(kel||m=='pejam')garis(`M${X-8} ${Y}Q${X} ${Y+7} ${X+8} ${Y}`,DK,4.6);else{const px=(P.pandang?.[0]||0)*3+to*2,py=(P.pandang?.[1]||0)*3;isi(el(X+px,Y+py,6.8,8.8),'#3a2730');isi(el(X+px+2.2,Y+py-3.2,2.5),'#fff');if(D.p)garis(`M${X+k*6.5} ${Y-3}Q${X+k*10} ${Y-4} ${X+k*12.5} ${Y-8}`,'#3a2730',2.8)}
  const kn=(P.kening||0)+(D.p?3:0);garis(`M${X-8} ${-19-kn+k*-1.5}Q${X} ${-26-kn} ${X+8} ${-19-kn+k*1.5}`,D.al||(D.rw=='#fffdf6'?'#5a4340':gelap(D.rw,.15)),D.p?3.2:4)}
 garis(`M${gx*1.2-3.5} 14Q${gx*1.2} 18 ${gx*1.2+3.5} 14`,gelap(kl,.34),3.4);
 if(D.ms)letak(keping(n+'ms',[-26,14,52,22],'M-20 30C-16 18 -4 18 0 23C4 18 16 18 20 30C10 27 4 29 0 28C-4 29 -10 27 -20 30Z',D.rw,{b:1.5}));
 const mu=P.mulut||0,my=D.ms?35:30;if(mu>.08){const o=5+mu*13,w=12-mu*1.5;isi(`M${gx-w} ${my-2}Q${gx} ${my-1} ${gx+w} ${my-2}Q${gx+w*.9} ${my+o} ${gx} ${my+o}Q${gx-w*.9} ${my+o} ${gx-w} ${my-2}Z`,'#a33a44');if(mu>.3)isi(el(gx,my+o*.78,w*.5,o*.24),'#f08d8a')}
 else if(m=='gembira'||P.ketawa)isi(`M${gx-15} ${my-4}Q${gx} ${my} ${gx+15} ${my-4}Q${gx+12} ${my+13} ${gx} ${my+13}Q${gx-12} ${my+13} ${gx-15} ${my-4}Z`,'#a33a44');else garis(`M${gx-10} ${my-1}Q${gx} ${my+8} ${gx+10} ${my-1}`,'#8d3b40',4.2);
 if(D.lp&&(P.lesung||0)>=0)for(const k of[-1,1])garis(`M${gx+k*24} ${my-5}Q${gx+k*(28)} ${my+1} ${gx+k*24} ${my+6}`,gelap(kl,.42),3.2);
 // rambut depan
 if(D.rb=='keriting'){const L=[[-56,-14,15],[-52,-40,20],[-32,-62,23],[-4,-72,25],[26,-66,24],[48,-44,21],[57,-16,15],[-26,-42,15],[-2,-46,16],[24,-44,15]];letak(lembar(n+'rb1',[-92,-108,184,130],g=>{for(const[i,a]of L.entries())gunting(g,el(...a),i%2?D.rw:cerah(D.rw,.07),{d:1.6})},{b:4}))}
 else if(D.rb=='tudung'){letak(lembar(n+'rb1',[-96,-104,192,220],g=>{const p=new Path2D('M0 -84C-88 -84 -84 20 -64 60C-58 92 -30 104 0 104C30 104 58 92 64 60C84 20 88 -84 0 -84Z');p.moveTo(47,4);p.ellipse(0,4,47,50,0,0,TAU);gunting(g,p,D.rw,{d:0,r:'evenodd'});gunting(g,'M-50 54C-20 80 24 76 52 50C50 78 30 96 4 100C-22 98 -44 80 -50 54Z',gelap(D.rw,.05),{d:2})},{b:5}))}
 else{di(gx*.25,0,()=>letak(lembar(n+'rb1',[-92,-104,184,184],g=>{gunting(g,RB[D.rb][1],D.rw,{d:0});gunting(g,RB[D.rb][2],cerah(D.rw,.1),{d:1.6,tepi:.25})},{b:4})))}
 const mk=P.muka||D.muka;mk&&mk(gx,t);if(D.cm){for(const k of[-1,1])garis(el(gx+k*22,3,17.5),'#b3743a',4);garis(`M${gx-4.5} 1Q${gx} -3 ${gx+4.5} 1`,'#b3743a',4)}}
/* P: kiri,kanan (sasaran tangan relatif bahu), sk,sn arah siku, toleh, mata, mulut, lompat, jalan, condong, angguk, duduk, depan(), peg(A,B), tanganAtas, belakang() */
function boneka(n,x,y,s,P={}){const D=BN[n],t=TQ,bh=P.benih??n.length*2.7,d=D.d,nf=S(t*2+bh)*1.3,to=had((P.toleh||0)+S(t*.6+bh)*.05,-1,1),hip=P.duduk?-30:d?-150:-80,sh=hip-(d?112:80)+nf,w=d?47:39;
 c.save();c.translate(x,y);c.scale(s*(P.kilas?-1:1),s);if(!P.tb)pudar(.2,()=>isi(el(8,3,P.duduk?84:62,11),'#45222c'));c.translate(0,-(P.lompat||0));c.rotate((P.condong||0)+S(t*1.2+bh)*.007);P.belakang&&P.belakang();
 if(P.tk){}else if(P.duduk){letak(lembar(n+'sl',[-100,-62,200,84],g=>{if(D.bj=='kurung')gunting(g,'M-84 4C-92 -34 -56 -52 0 -52C56 -52 92 -34 84 4C60 16 -60 16 -84 4Z',D.b2,{d:0});else{for(const k of[-1,1])gunting(g,el(k*30,4,17,9),D.bj=='t'?KL[D.k]:D.ks,{d:1.5});gunting(g,'M-10 -50C-60 -50 -88 -24 -82 -2C-60 12 -20 10 20 -2C40 -18 20 -46 -10 -50Z',gelap(D.b2,.1),{d:1});gunting(g,'M10 -50C60 -50 88 -24 82 -2C60 12 16 12 -24 0C-38 -16 -14 -46 10 -50Z',D.b2,{d:3})}},{b:6}))}
 else if(D.bj=='kurung'){for(const k of[-1,1])letak(keping(n+'ks'+k,[-60,-22,120,28],el(k*17,-7,17,8.5),D.ks,{b:3}));letak(lembar(n+'kn',[-76,hip-20,152,-hip+20],g=>gunting(g,`M${-w+6} ${hip-12}C${-w-6} ${hip+30} ${-w-12} -40 ${-w-10} -12Q0 0 ${w+10} -12C${w+12} -40 ${w+6} ${hip+30} ${w-6} ${hip-12}Z`,D.b2,{d:0,corak:q=>{q.fillStyle=cerah(D.b2,.25);if(d)for(let i=0;i<22;i++){q.beginPath();q.arc(-56+(i%5)*28+(i/5|0)%2*14,hip+22+(i/5|0)*26,3.6,0,TAU);q.fill()}}}),{b:5}))}
 else{for(const k of[-1,1]){const f=P.jalan!==undefined?S(P.jalan+(k>0?0:Math.PI))*.42:0;di(k*17,hip+6,()=>letak(lembar(n+'kk'+k,[-30,-14,64,-hip+20],g=>{const L=-hip-12;gunting(g,`M-17 ${L-4}Q-18 ${L-15} -4 ${L-15}H6Q24 ${L-12} 24 ${L+4}H-17Z`,D.ks,{d:0});gunting(g,`M-15 -8H15L13 ${L-6}H-13Z`,D.sk?KL[D.k]:D.b2,{d:1.5})},{b:4})),{r:f})}if(D.sk)letak(keping(n+'sk',[-70,hip-24,140,70],`M-34 ${hip-14}H34L54 ${hip+34}Q0 ${hip+44} -54 ${hip+34}Z`,D.b2,{b:5}))}
 // rambut ikat di belakang badan
 const hy=sh-(d?50:50);const kep=f=>{c.save();c.translate(0,hy);c.rotate((P.angguk||0)+S(t*1.05+bh)*.014);f();c.restore()};
 if(D.rb=='ekor')kep(()=>di(52-to*16,22,()=>{letak(keping(n+'ek',[-16,-12,60,104],'M0 -6C34 0 40 44 16 84C-2 66 -14 24 0 -6Z',D.rw,{b:4}));letak(keping(n+'ek2',[-14,-14,28,28],el(2,0,10),D.rb2,{b:2.5}))},{r:-.18+S(t*2.2)*.07}));
 if(D.rb=='sanggul')kep(()=>di(44-to*30,34,()=>letak(lembar(n+'sg',[-36,-36,72,72],g=>{gunting(g,el(0,0,28),D.rw,{d:0});gunting(g,el(-3,-4,17),cerah(D.rw,.1),{d:2,tepi:.25});if(D.bg)for(let i=0;i<5;i++)gunting(g,el(16+C(i*1.257)*7,-18+S(i*1.257)*7,6),'#ef7f64',{d:1})},{b:4}))));
 // badan
 letak(lembar(n+'bd'+(P.duduk?1:0),[-76,hip-(d?122:90),152,d?176:130],g=>{const b=hip-(d?112:80),kr=D.bj=='kurung',bw=kr?(P.duduk?hip+6:hip+(d?34:24)):hip+10,lw=kr?w+9:w+1;
  if(D.bj!='kurung'||D.rb!='tudung')gunting(g,rr(-12,b-12,24,24,8),gelap(KL[D.k],.1),{d:0});
  gunting(g,`M${-w+9} ${b-4}C${-w-4} ${b} ${-w-2} ${b+30} ${-lw} ${bw}Q0 ${bw+10} ${lw} ${bw}C${w+2} ${b+30} ${w+4} ${b} ${w-9} ${b-4}Q0 ${b+18} ${-w+9} ${b-4}Z`,D.b1,{d:1.5,corak:q=>{if(n=='nenek'){q.fillStyle='#fff6';for(let i=0;i<24;i++){q.beginPath();q.arc(-54+(i%5)*26+(i/5|0)%2*13,b+18+(i/5|0)*27,4.4,0,TAU);q.fill()}}}});
  if(D.bj=='kolar'||D.bj=='sekolah'){for(const k of[-1,1])gunting(g,`M${k*25} ${b-5}L${k*3} ${b+10}L${k*17} ${b+26}L${k*33} ${b+6}Z`,D.bj=='kolar'?cerah(D.b1,.2):'#ffffff',{d:1.6});if(D.tl)gunting(g,`M-7 ${b+12}H7L5 ${b+22}L11 ${b+56}L0 ${b+66}L-11 ${b+56}L-5 ${b+22}Z`,D.tl,{d:2});else if(D.bj=='kolar')for(let i=0;i<3;i++)gunting(g,el(0,b+34+i*22,3.6),'#fffaf0',{d:1});if(D.bj=='sekolah'&&!D.sk)gunting(g,rr(-w,hip+2,w*2,9,3),'#3a3138',{d:1})}
  if(D.bj=='t'&&n=='adam')gunting(g,(()=>{const p=new Path2D();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?8:16;p.lineTo(C(a)*z,b+44+S(a)*z)}p.closePath();return p})(),'#ef7f64',{d:1.6});if(n=='mia')gunting(g,new Path2D(hatiPg(0,b+42,13)),'#fffaf0',{d:1.6});
  D.hb&&D.hb(g,b,w,hip);if(D.sr)gunting(g,`M${-w+8} ${b-4}L${-w+32} ${b-2}L${lw} ${bw-12}L${lw} ${bw+4}Q${w-20} ${bw+8} ${w-30} ${bw+8}Z`,'#a8484f',{d:2})},{b:6}));
 const sx=w-5,sy=sh+12,df=d?[10,104]:[8,76],A=P.kiri||[-df[0],df[1]],B=P.kanan||df,la=()=>lenganK(n,D,-sx,sy,-sx+A[0],sy+A[1],P.sk||(A[1]<-20?-1:1)),lb=()=>lenganK(n,D,sx,sy,sx+B[0],sy+B[1],P.sn||(B[1]<-20?1:-1)),tg=()=>{const a=la(),b=lb();P.peg&&P.peg(a,b)},kp=()=>kep(()=>kepalaK(n,D,P,to,t));
 if(P.depan&&P.dua){kp();P.depan(hip,sh);tg()}else if(P.depan){kp();la();P.depan(hip,sh);lb()}else if(P.tanganAtas){kp();tg()}else{tg();kp()}c.restore()}
const hatiPg=(x,y,r)=>`M${x} ${y+r}C${x-r*1.75} ${y-r*.1} ${x-r} ${y-r*1.25} ${x} ${y-r*.38}C${x+r} ${y-r*1.25} ${x+r*1.75} ${y-r*.1} ${x} ${y+r}Z`;
// Deta versi kertas
function detaK(x,y,s,P={}){const t=TQ,ap=S(t*2.2)*5,to=(P.toleh||0)+S(t*.7)*.06,m=P.mata||'buka';c.save();c.translate(x,y);c.scale(s,s);pudar(.2,()=>isi(el(8,2,56,10),'#45222c'));c.translate(0,-14+ap-(P.lompat||0));c.rotate((P.condong||0)+S(t*1.3)*.012);
 letak(keping('dtA',[-36,-44,72,50],'M-26 -38H26L14 -4H-14Z','#8a8f9a',{b:4}));
 const ta=(p,k)=>{const sx=k*46,sy=-132,[dx,dy]=p||[k*26,52],hx=sx+dx,hy=sy+dy,L=Math.hypot(dx,dy),a=Math.atan2(dy,dx),n=6;for(let i=0;i<n;i++){const q=(i+.6)/n;di(lin(sx,hx,q),lin(sy,hy,q)+S(q*Math.PI)*8,()=>letak(keping('dtL'+(i%2),[-16,-16,32,32],rr(-9,-11,18,22,5),i%2?'#fbf0dd':'#aeb6bf',{b:2.5})),{r:a+(i%2?.2:-.2)})}di(hx,hy,()=>letak(lembar('dtT',[-26,-26,52,52],g=>{gunting(g,'M-4 -14C10 -24 22 -14 20 0C22 14 10 24 -4 14L2 4C10 6 10 -6 2 -4Z','#aeb6bf',{d:0});gunting(g,el(-6,0,9),'#8a8f9a',{d:1.5})},{b:3})),{r:a})};
 const ba=()=>{letak(lembar('dtB',[-62,-154,124,130],g=>{gunting(g,'M-46 -140Q0 -152 46 -140Q56 -84 34 -40Q0 -30 -34 -40Q-56 -84 -46 -140Z','#4fb3ac',{d:0});gunting(g,rr(-27,-120,54,52,14),'#fffaf0',{d:3});gunting(g,hatiPg(0,-94,14),'#ef7f64',{d:2.5})},{b:6}))};
 if(!P.tanganAtas){ta(P.kiri,-1);ta(P.kanan,1)}ba();
 c.save();c.translate(0,-206);c.rotate((P.angguk||0)+S(t*1.1)*.02);di(0,-62,()=>letak(lembar('dtN',[-18,-52,36,64],g=>{gunting(g,rr(-4,-30,8,40,4),'#8a8f9a',{d:0});gunting(g,el(0,-34,13),'#f4bd56',{d:2})},{b:3})),{r:S(t*3)*.07});
 letak(keping('dtE',[-104,-34,208,68],gab(rr(-96,-24,30,48,12),rr(66,-24,30,48,12)),'#f4bd56',{b:4}));
 letak(lembar('dtK',[-92,-76,184,150],g=>{gunting(g,rr(-82,-66,164,128,46),'#fffaf0',{d:0});const p=new Path2D();p.roundRect(-82,-66,164,128,46);p.roundRect(-64,-48,128,92,32);gunting(g,rr(-66,-50,132,96,34),'#2f5563',{d:0});gunting(g,p,'#fffaf0',{d:3.5,r:'evenodd'})},{b:7}));
 const gx=to*12,kel=m=='buka'&&((t*.27)%1)<.04;for(const k of[-1,1]){const X=gx+k*27;if(m=='gembira')garis(`M${X-11} 0Q${X} -15 ${X+11} 0`,'#8fe3dc',7);else if(kel)garis(`M${X-10} -4H${X+10}`,'#8fe3dc',6);else{isi(el(X+(P.pandang?.[0]||0)*4,-5,9,12.5),'#8fe3dc');isi(el(X+3+(P.pandang?.[0]||0)*4,-10,3),'#fff')}isi(el(gx+k*45,16,8.5,5.5),'#ef8f86')}
 const mu=P.mulut||0;if(mu>.08)isi(el(gx,20,8,3.5+mu*9),'#ef8f86');else garis(`M${gx-9} 17Q${gx} 26 ${gx+9} 17`,'#8fe3dc',5);c.restore();
 if(P.tanganAtas){ta(P.kiri,-1);ta(P.kanan,1)}c.restore()}
