// Watak kartun 2D. Asal (0,0) = tapak kaki, y ke atas negatif. Kanak-kanak lebih kurang 300 unit tinggi.
const INK='#3a2340',TAU=Math.PI*2;
const had=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lin=(a,b,u)=>a+(b-a)*u,lembut=u=>{u=had(u);return u*u*(3-2*u)},lantun=u=>{u=had(u);return u==0?0:u==1?1:1+Math.pow(2,-9*u)*Math.sin((u*9-.75)*TAU/3)},rawak=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function g0(c,w=5){c.strokeStyle=INK;c.lineWidth=w;c.lineJoin=c.lineCap='round'}
// bentuk berisi dengan teduhan lembut
function bn(c,p,f,o={}){if(typeof p=='string')p=new Path2D(p);c.fillStyle=f;c.fill(p);if(o.teduh!==0){c.save();c.clip(p);const[x,y,r]=o.t||[0,0,120],g=c.createRadialGradient(x-r*.35,y-r*.45,r*.15,x,y,r*1.15);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(70,20,90,.2)');c.fillStyle=g;c.fillRect(x-r*2.2,y-r*2.2,r*4.4,r*4.4);c.restore()}if(o.garis!==0)c.stroke(p);return p}
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,TAU);return p},rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};

const KULIT={cerah:['#ffdcb8','#ff9c8f'],kuning:['#ffe3c4','#ffa39a'],sawo:['#f3c08c','#f08a72'],gelap:['#b9784c','#d9604f']};
const W={
 adam:{k:'sawo',rb:'pendek',rw:'#33211c',baju:'tshirt',b1:'#ffc933',b2:'#3f6fd8'},
 adamS:{k:'sawo',rb:'pendek',rw:'#33211c',baju:'kemeja',b1:'#ffffff',b2:'#2a3f8f',tali:'#2f5fd0'},
 aina:{k:'cerah',rb:'tudung',tw:'#ff8fb8',baju:'kurung',b1:'#ffd0e0',b2:'#d94f86',p:1},
 ainaS:{k:'cerah',rb:'tudung',tw:'#ffffff',baju:'kurung',b1:'#ffffff',b2:'#2f56b8',p:1,lencana:1},
 mei:{k:'kuning',rb:'tocang',rw:'#241a26',baju:'tshirt',b1:'#ff7d6b',b2:'#5a4fc4',p:1,skirt:1,reben:'#ffd23f'},
 meiS:{k:'kuning',rb:'tocang',rw:'#241a26',baju:'pinafore',b1:'#ffffff',b2:'#24459c',p:1,reben:'#ff5d73'},
 kavi:{k:'gelap',rb:'keriting',rw:'#1f1518',baju:'tshirt',b1:'#45c08a',b2:'#8a5a34'},
 kaviS:{k:'gelap',rb:'keriting',rw:'#1f1518',baju:'kemeja',b1:'#ffffff',b2:'#2a3f8f',tali:'#2f5fd0'},
 ibu:{k:'cerah',rb:'tudung',tw:'#9a6bd6',baju:'kurung',b1:'#d9c2ff',b2:'#7b4cc0',p:1,d:1},
 ayah:{k:'sawo',rb:'pendek',rw:'#2b1c1a',baju:'tshirt',b1:'#4aa3df',b2:'#5b4a3f',d:1,misai:1},
 cikgu:{k:'cerah',rb:'tudung',tw:'#1f8f4e',baju:'kurung',b1:'#7ed957',b2:'#3f9f3a',p:1,d:1,tag:1},
 makcik:{k:'sawo',rb:'tudung',tw:'#ff7a59',baju:'kurung',b1:'#ffb59b',b2:'#c9523a',p:1,d:1,apron:'#ffffff'},
 pakcikB:{k:'sawo',rb:'pendek',rw:'#6d6470',baju:'kemeja',b1:'#9fd0ff',b2:'#39435f',d:1,misai:1,topi:'#2f5fd0'},
 pakcikG:{k:'gelap',rb:'pendek',rw:'#4a4048',baju:'kemeja',b1:'#dfe9f5',b2:'#2a3350',d:1,misai:1,topi:'#2a3350',tali:'#2a3350'},
 jiran:{k:'sawo',rb:'pendek',rw:'#3b2a26',baju:'tshirt',b1:'#6fb7e0',b2:'#6b5444',d:1,misai:1,jerami:1},
 makjiran:{k:'kuning',rb:'bob',rw:'#3a2c33',baju:'tshirt',b1:'#ef5350',b2:'#6b5b8a',p:1,d:1,skaf:'#ff6a4d'},
 adamT:{k:'sawo',rb:'pendek',rw:'#33211c',baju:'panjang',b1:'#ffc933',b2:'#ffc933',sampin:'#2f9e63',songkok:1},
 ainaT:{k:'cerah',rb:'tudung',tw:'#3a3340',baju:'kurung',b1:'#2f6b52',b2:'#6b2f2a',p:1,sampin:'#e0402f',bunga:1},
 abang:{k:'sawo',rb:'pendek',rw:'#2b1c1a',baju:'tshirt',b1:'#ff7a59',b2:'#39435f',d:1},
 adik:{k:'sawo',rb:'pendek',rw:'#3a2620',baju:'tshirt',b1:'#8ed07a',b2:'#e0662a'},
 hanaS:{k:'kuning',rb:'bob',rw:'#4a2f26',baju:'pinafore',b1:'#ffffff',b2:'#24459c',p:1,riben:'#ff8fb8'},
 ibuM:{k:'kuning',rb:'sanggul',rw:'#2c1f22',baju:'tshirt',b1:'#f6d3d8',b2:'#7a5a8f',p:1,d:1,apron:'#d8472f'},
 nenek:{k:'sawo',rb:'tudung',tw:'#e6d3a8',baju:'kurung',b1:'#a8d5c0',b2:'#5f9f86',p:1,d:1,cermin:1}};

// lengan dua sendi dari bahu ke sasaran
function lengan(c,sx,sy,hx,hy,arah,D,kl,tebal){const L=D.d?62:46,dx=hx-sx,dy=hy-sy,d=Math.min(Math.hypot(dx,dy),L*2-1)||1,a=Math.atan2(dy,dx),q=Math.acos(had(d/(2*L),-1,1))*arah,ex=sx+Math.cos(a+q)*L,ey=sy+Math.sin(a+q)*L,tx=sx+Math.cos(a)*d,ty=sy+Math.sin(a)*d,pj=D.baju=='kurung'||D.baju=='panjang'||!!D.kot;
 const gr=(w,f,t)=>{c.lineWidth=w;c.strokeStyle=f;c.beginPath();c.moveTo(sx,sy);if(t)c.lineTo(lin(sx,ex,t),lin(sy,ey,t));else c.quadraticCurveTo(ex,ey,tx,ty);c.stroke()};
 gr(tebal+9,INK);gr(tebal,pj?(D.kot||D.b1):(D.lp||kl));if(!pj){gr(tebal+17,INK,.52);gr(tebal+8,D.b1,.52)}g0(c);bn(c,el(tx,ty,tebal*.68),kl,{t:[tx,ty,14]});return[tx,ty]}

/* P: {toleh -1..1, kiri:[x,y], kanan:[x,y] (nisbah bahu; +y ke bawah), mata, mulut 0..1, senyum, jalan (fasa), condong, lompat, duduk, peg:(c,kiri,kanan)=>void, t, benih} */
function orang(c,nama,x,y,s,P={}){const D=W[nama],[kl,pp]=KULIT[D.k],t=P.t||0,bn0=P.benih??nama.length*3.3,kaki=P.duduk?20:P.rendah?(D.d?58:44):D.d?96:64,tor=D.d?128:92,nafas=Math.sin(t*2.1+bn0)*1.6,to=had((P.toleh||0)+Math.sin(t*.7+bn0)*.06,-1,1);
 c.save();c.translate(x,y);c.scale(s,s);if(P.kilas)c.scale(-1,1);
 if(!P.tiadaBayang){c.fillStyle='rgba(50,20,70,.18)';c.beginPath();c.ellipse(0,2,70*(1-had((P.lompat||0)/160)*.4),13,0,0,TAU);c.fill()}
 c.translate(0,-(P.lompat||0));c.rotate((P.condong||0)+Math.sin(t*1.3+bn0)*.006);g0(c);
 const hip=-kaki,bahuY=hip-tor+nafas,j=P.jalan;
 // kaki
 if(!P.duduk){for(const k of[-1,1]){const f=j!==undefined?Math.sin(j+(k>0?0:Math.PI)):0,a=j!==undefined?Math.max(0,Math.cos(j+(k>0?0:Math.PI)))*16:0,kx=k*20,fx=kx+f*26,fy=-10-a,kn=D.baju=='kurung'||D.skirt||D.baju=='pinafore';
   c.lineWidth=33;c.strokeStyle=INK;c.beginPath();c.moveTo(kx,hip+4);c.lineTo(fx,fy-6);c.stroke();c.lineWidth=24;c.strokeStyle=kn?(D.baju=='kurung'?D.b2:'#fff'):D.b2;c.stroke();g0(c);
   if(P.kakiAyam)bn(c,el(fx+4,fy+2,21,11),kl,{t:[fx,fy,20]});else if(P.selipar){bn(c,rr(fx-20,fy+5,48,9,5),'#ff5d73',{teduh:0});bn(c,el(fx+4,fy,20,10),kl,{t:[fx,fy,20]});c.lineWidth=8;c.strokeStyle='#ff5d73';c.beginPath();c.moveTo(fx-8,fy+4);c.quadraticCurveTo(fx+4,fy-14,fx+16,fy+4);c.stroke();g0(c)}
   else bn(c,`M${fx-20} ${fy+10}V${fy-4}Q${fx-18} ${fy-16} ${fx-2} ${fy-14}Q${fx+28} ${fy-10} ${fx+30} ${fy+10}Z`,D.kasut||(D.d?'#4a3a4f':0)||(D.baju=='tshirt'?'#fff':'#39303f'),{teduh:0})}}
 // rambut belakang
 const hy=bahuY-50,R=64;
 const kep=()=>{c.translate(0,hy);c.rotate((P.angguk||0)+Math.sin(t*1.1+bn0)*.015)};
 if(D.rb=='tocang'){c.save();kep();for(const k of[-1,1]){const g=Math.sin(t*2.3+k)*.06;c.save();c.translate(k*58-to*10,-6);c.rotate(k*(-.35)+g);bn(c,'M0 -8C34 -8 40 40 22 74Q10 92 -2 78C-20 44 -26 4 0 -8Z',D.rw,{t:[0,30,50]});bn(c,el(0,-4,14,12),D.reben,{t:[0,-4,12]});c.restore()}c.restore()}
 if(D.rb=='sanggul'){c.save();kep();bn(c,el(to*-16,-92,32,28),D.rw,{t:[0,-92,30]});bn(c,rr(to*-16-18,-74,36,11,5),'#e0503c',{teduh:0});c.restore()}
 if(D.rb=='bob'){c.save();kep();bn(c,'M-70 -10C-84 40 -74 64 -52 62H52C74 64 84 40 70 -10Z',D.rw,{t:[0,20,90]});c.restore()}
 // badan
 const b=bahuY,w=D.d?50:42;
 if(D.baju=='kurung'){if(!P.duduk){bn(c,`M${-w+2} ${hip-16}L${-w-2} ${-24}Q0 -12 ${w+2} -24L${w-2} ${hip-16}Z`,D.b2,{t:[0,hip+20,90]})}bn(c,`M${-w+10} ${b-6}Q${-w-10} ${b+20} ${-w-12} ${hip+(P.duduk?10:D.d?22:14)}Q0 ${hip+(P.duduk?20:D.d?36:26)} ${w+12} ${hip+(P.duduk?10:D.d?22:14)}Q${w+10} ${b+20} ${w-10} ${b-6}Z`,D.b1,{t:[0,b+50,95]})}
 else{const bd=`M${-w+8} ${b-6}Q${-w-4} ${b} ${-w-2} ${hip+8}Q0 ${hip+18} ${w+2} ${hip+8}Q${w+4} ${b} ${w-8} ${b-6}Q0 ${b+8} ${-w+8} ${b-6}Z`;bn(c,bd,D.b1,{t:[0,b+40,90]});
  if(D.baju=='pinafore'){bn(c,`M-24 ${b+2}L-30 ${b+36}H30L24 ${b+2}H12V${b+22}H-12V${b+2}Z`,D.b2,{teduh:0});bn(c,`M${-w+2} ${b+34}L${-w-22} ${hip+26}Q0 ${hip+40} ${w+22} ${hip+26}L${w-2} ${b+34}Z`,D.b2,{t:[0,hip,80]})}
  if(D.skirt)bn(c,`M${-w+2} ${hip-16}L${-w-20} ${hip+26}Q0 ${hip+40} ${w+20} ${hip+26}L${w-2} ${hip-16}Z`,D.b2,{t:[0,hip,80]});
  if(D.baju=='kemeja'){if(!P.duduk){c.lineWidth=9;c.strokeStyle=D.b2;c.beginPath();c.moveTo(-w,hip+8);c.quadraticCurveTo(0,hip+18,w,hip+8);c.stroke();g0(c)}bn(c,`M-18 ${b}L0 ${b+20}L-24 ${b+22}Z`,'#fff',{teduh:0});bn(c,`M18 ${b}L0 ${b+20}L24 ${b+22}Z`,'#fff',{teduh:0});if(D.tali)bn(c,`M-7 ${b+16}H7L5 ${b+26}L12 ${b+62}L0 ${b+74}L-12 ${b+62}L-5 ${b+26}Z`,D.tali,{teduh:0})}
  if(D.baju=='tshirt'){c.lineWidth=5;c.beginPath();c.arc(0,b-4,20,.3,Math.PI-.3);c.stroke();if(nama=='adam')bintang(c,0,b+46,17,'#fff')}}
 if(D.sampin)bn(c,`M${-w-3} ${hip-30}Q0 ${hip-16} ${w+3} ${hip-30}L${w+8} ${hip+(D.baju=='kurung'?24:30)}Q0 ${hip+44} ${-w-8} ${hip+(D.baju=='kurung'?24:30)}Z`,D.sampin,{t:[0,hip,70]});
 if(D.baju=='skrub'){if(D.rb!='tudung'){bn(c,`M-17 ${b-4}L0 ${b+30}L17 ${b-4}Q0 ${b+6} -17 ${b-4}Z`,kl,{teduh:0})}c.lineWidth=3.5;c.globalAlpha=.55;c.stroke(new Path2D(`M${-w+10} ${hip-26}H-8V${hip-2}M8 ${hip-2}V${hip-26}H${w-10}`));c.globalAlpha=1;g0(c)}
 if(D.kot){for(const k of[-1,1]){bn(c,`M${k*15} ${b+1}L${k*(w-7)} ${b-7}Q${k*(w+7)} ${b+14} ${k*(w+11)} ${hip+36}Q${k*32} ${hip+47} ${k*10} ${hip+44}L${k*13} ${b+54}Z`,D.kot,{t:[0,b+70,110]});bn(c,`M${k*15} ${b+1}L${k*30} ${b-5}L${k*33} ${b+28}L${k*13} ${b+54}Z`,'#fff',{teduh:0});c.lineWidth=3.5;c.stroke(new Path2D(`M${k*20} ${hip+2}H${k*42}`));g0(c)}}
 if(D.apron){bn(c,`M-26 ${b+20}H26L32 ${hip-24}Q50 ${hip} 46 ${hip+30}Q0 ${hip+44} -46 ${hip+30}Q-50 ${hip} -32 ${hip-24}Z`,D.apron,{t:[0,b+60,100]})}
 if(P.beg&&!P.kilasBeg){for(const k of[-1,1]){c.lineWidth=17;c.strokeStyle=INK;c.beginPath();c.moveTo(k*24,b-4);c.lineTo(k*31,b+52);c.stroke();c.lineWidth=9;c.strokeStyle=P.beg;c.stroke()}g0(c)}
 const SX=w-7,SY=b+14,lt=(p,k)=>p?[k*SX+p[0],SY+p[1]]:[k*(SX+13)+(j!==undefined?-Math.sin(j+(k>0?Math.PI:0))*-22:0),SY+(D.d?96:72)],tb=D.d?24:21;
 const buatLengan=()=>{const a=lt(P.kiri,-1),q=lt(P.kanan,1),A=lengan(c,-SX,SY,a[0],a[1],P.sikuKiri||1,D,kl,tb),Q=lengan(c,SX,SY,q[0],q[1],P.sikuKanan||-1,D,kl,tb);P.peg&&P.peg(c,A,Q)};
 const tudungDepan=()=>{const tw=D.tw;bn(c,`M-46 ${b-30}Q-62 ${b+14} -50 ${b+34}Q0 ${b+(D.d?76:62)} 50 ${b+34}Q62 ${b+14} 46 ${b-30}Z`,tw,{t:[0,b+10,80]});c.globalAlpha=.25;c.lineWidth=4;c.beginPath();c.moveTo(-6,b+2);c.quadraticCurveTo(4,b+30,24,b+44);c.stroke();c.globalAlpha=1;g0(c)};
 const atas=P.tanganAtas;if(!atas)buatLengan();if(D.rb=='tudung')tudungDepan();
 if(D.steto){const y=b+(D.rb=='tudung'?26:6);for(const[q,f]of[[11,INK],[5.5,D.steto]]){c.lineWidth=q;c.strokeStyle=f;c.stroke(new Path2D(`M-27 ${y-6}Q-30 ${y+34} -4 ${y+46}M27 ${y-6}Q32 ${y+30} 22 ${y+52}`))}g0(c);bn(c,el(-2,y+48,6),D.steto,{teduh:0});bn(c,el(21,y+60,11),'#dfe6f0',{t:[21,y+60,11]})}
 if(D.tag||D.lencana){bn(c,rr(14,b+(D.d?40:26),26,13,3),D.tag?'#fff':'#ffd23f',{teduh:0})}
 // kepala
 c.save();kep();const gx=to*17;
 if(D.rb!='tudung'){for(const k of[-1,1])bn(c,el(k*(R-1)-gx*.6,6,12,15),kl,{t:[k*R,6,14]})}
 else bn(c,'M0 -80C-90 -80 -84 20 -62 50Q0 82 62 50C84 20 90 -80 0 -80Z',D.tw,{t:[0,-10,105]});
 const muka=D.rb=='tudung'?el(gx*.45,2,52,52):'M-64 -6C-66 44 -38 62 0 62C38 62 66 44 64 -6C62 -50 36 -66 0 -66C-36 -66 -62 -50 -64 -6Z';bn(c,muka,kl,{t:[0,0,78]});
 // pipi
 c.fillStyle=pp;c.globalAlpha=.42;for(const k of[-1,1]){c.beginPath();c.ellipse(gx+k*37,25,11,7.5,0,0,TAU);c.fill()}c.globalAlpha=1;
 // mata
 const m=P.mata||'buka',kel=m=='buka'&&((t*.31+bn0*.37)%1)<.035,ex=D.rb=='tudung'?22:25;
 for(const k of[-1,1]){const X=gx+k*ex,Y=3;if(m=='gembira'){c.lineWidth=6;c.beginPath();c.arc(X,Y+6,11,Math.PI*1.12,Math.PI*1.88);c.stroke()}else if(kel||m=='pejam'){c.lineWidth=6;c.beginPath();c.arc(X,Y-3,11,.35,Math.PI-.35);c.stroke()}
  else{c.fillStyle='#fff';c.beginPath();c.ellipse(X,Y,13,16,0,0,TAU);c.fill();c.lineWidth=3.5;c.stroke();const lx=to*4+(P.pandang?P.pandang[0]*4:0),ly=P.pandang?P.pandang[1]*5:0;c.fillStyle='#4b2a22';c.beginPath();c.ellipse(X+lx,Y+1+ly,10,12.5,0,0,TAU);c.fill();c.fillStyle='#1d1018';c.beginPath();c.ellipse(X+lx,Y+2+ly,6,8,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X+lx+3.5,Y-4+ly,4,0,TAU);c.arc(X+lx-3.5,Y+6+ly,2,0,TAU);c.fill();
   if(D.p){c.lineWidth=4;c.beginPath();c.moveTo(X+k*11,Y-9);c.lineTo(X+k*18,Y-14);c.stroke()}}
  c.lineWidth=5;c.strokeStyle=D.rw&&D.rw!='#ffffff'?D.rw:INK;const ay=m=='terkejut'?-33:-26,dl=m=='sedih'?-5:0,lu=m=='sedih'?5:2;c.beginPath();c.moveTo(X-k*10,ay+dl);c.quadraticCurveTo(X+k*1,ay-5+dl*.3,X+k*12,ay+lu);c.stroke();c.strokeStyle=INK}
 // hidung, mulut
 c.lineWidth=4;c.beginPath();c.arc(gx*1.25,16,5,.4,2.5);c.stroke();
 if(D.misai){c.lineWidth=9;c.strokeStyle=D.rw;c.beginPath();c.moveTo(gx-19,28);c.quadraticCurveTo(gx,18,gx+19,28);c.stroke();c.strokeStyle=INK}
 const mu=P.mulut||0,my=D.misai?37:34;c.lineWidth=4.5;
 if(mu>.07){const o=4+mu*13,lw=13-mu*2;bn(c,`M${gx-lw} ${my-3}Q${gx} ${my-3-o*.25} ${gx+lw} ${my-3}Q${gx+lw*.9} ${my+o*1.15} ${gx} ${my+o*1.2}Q${gx-lw*.9} ${my+o*1.15} ${gx-lw} ${my-3}Z`,'#8e2340',{teduh:0});if(mu>.35){c.fillStyle='#ff8a94';c.beginPath();c.ellipse(gx,my+o*.85,lw*.5,o*.28,0,0,TAU);c.fill()}}
 else if(m=='sedih'){c.beginPath();c.arc(gx,my+12,11,Math.PI*1.2,Math.PI*1.8);c.stroke()}else if(m=='terkejut')bn(c,el(gx,my+3,7,9),'#8e2340',{teduh:0});
 else if(P.ketawa||m=='gembira')bn(c,`M${gx-18} ${my-5}Q${gx} ${my+1} ${gx+18} ${my-5}Q${gx+14} ${my+17} ${gx} ${my+17}Q${gx-14} ${my+17} ${gx-18} ${my-5}Z`,'#8e2340',{teduh:0});
 else{c.beginPath();c.arc(gx,my-9,15,.5,Math.PI-.5);c.stroke()}
 // rambut depan
 if(D.rb=='pendek')bn(c,`M-68 2C-82 -62 -44 -92 6 -88C62 -86 80 -46 67 4Q60 -10 ${54+gx*.3} -30Q40 -18 28 -36Q14 -20 0 -38Q-14 -22 -30 -36Q-42 -24 -54 -30Q-62 -12 -68 2Z`,D.rw,{t:[0,-50,85]});
 if(D.rb=='keriting'){c.lineWidth=5;const L=[[-60,-14,18],[-62,-40,20],[-44,-64,23],[-16,-76,24],[16,-77,24],[44,-64,23],[62,-40,20],[60,-14,18]];for(const[a,q,r]of L){c.beginPath();c.arc(a,q,r,0,TAU);c.fillStyle=D.rw;c.fill();c.stroke()}c.fillStyle=D.rw;c.beginPath();c.ellipse(0,-50,58,30,0,0,TAU);c.fill();for(const a of[-42,-20,2,24,44]){c.beginPath();c.arc(a+gx*.2,-34,14,0,TAU);c.fill()}c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse(-24,-68,20,9,-.4,0,TAU);c.fill()}
 if(D.rb=='tocang'||D.rb=='bob'||D.rb=='sanggul')bn(c,`M-67 6C-82 -62 -46 -90 0 -90C46 -90 82 -62 67 6Q62 -14 52 -30Q26 -22 ${gx*.4} -26Q-26 -22 -52 -30Q-62 -14 -67 6Z`,D.rw,{t:[0,-50,85]});
 if(D.riben)bn(c,'M30 -84L56 -100L60 -72L36 -72L14 -60L10 -88Z',D.riben,{teduh:0});
 if(D.songkok){bn(c,'M-62 -38L-54 -98Q0 -114 54 -98L62 -38Q0 -60 -62 -38Z','#2a2430',{t:[0,-76,60]});bn(c,el(22,-86,9),'#ffd23f',{teduh:0})}
 if(D.bunga){for(let i=0;i<5;i++)bn(c,el(50+Math.cos(i*1.257)*13,-46+Math.sin(i*1.257)*13,10),'#ff7ab0',{teduh:0});bn(c,el(50,-46,7),'#ffd23f',{teduh:0})}
 if(D.cermin){c.lineWidth=5;c.strokeStyle='#8a5a3a';for(const k of[-1,1]){c.beginPath();c.arc(gx+k*23,4,20,0,TAU);c.stroke()}c.beginPath();c.moveTo(gx-3,2);c.lineTo(gx+3,2);c.stroke();g0(c)}
 if(D.topi){bn(c,'M-66 -34C-70 -96 70 -96 66 -34Q0 -52 -66 -34Z',D.topi,{t:[0,-60,70]});bn(c,`M${-50+gx} -40Q${gx} -56 ${50+gx} -40Q${46+gx} -20 ${gx} -24Q${-46+gx} -20 ${-50+gx} -40Z`,D.topi,{teduh:0});bn(c,el(gx,-58,9),'#ffd23f',{teduh:0})}
 if(D.jerami){bn(c,el(0,-40,112,24),'#f0c75e',{t:[0,-40,110]});bn(c,'M-58 -44C-60 -108 60 -108 58 -44Q0 -28 -58 -44Z','#f6d77c',{t:[0,-70,70]});c.lineWidth=11;c.strokeStyle='#c8553d';c.beginPath();c.moveTo(-56,-50);c.quadraticCurveTo(0,-36,56,-50);c.stroke();g0(c)}
 if(D.capb){bn(c,'M-70 -16C-80 -100 80 -100 70 -16Q0 -50 -70 -16Z',D.capb,{t:[0,-60,80]});c.globalAlpha=.5;c.lineWidth=4;c.stroke(new Path2D('M-66 -28Q0 -60 66 -28'));c.globalAlpha=1;g0(c)}
 if(D.skaf)bn(c,'M-70 -22C-78 -84 -40 -96 0 -96C40 -96 78 -84 70 -22Q0 -58 -70 -22Z',D.skaf,{t:[0,-60,80]});
 c.restore();if(atas)buatLengan();c.restore()}

// Kiki Kancil
function kiki(c,x,y,s,P={}){const t=P.t||0,m=P.mata||'buka',to=(P.toleh||0)+Math.sin(t*.8)*.08;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(50,20,70,.18)';c.beginPath();c.ellipse(0,2,64,12,0,0,TAU);c.fill();c.translate(0,-(P.lompat||0));c.rotate(P.condong||0);g0(c);
 const br='#d3925a',kr='#fff1dc';
 bn(c,`M40 -62Q${84+Math.sin(t*7)*6} -92 78 -58Q66 -40 42 -44Z`,br,{t:[60,-62,26]});
 for(const k of[-1,1]){c.lineWidth=30;c.strokeStyle=INK;c.beginPath();c.moveTo(k*20,-40);c.lineTo(k*20,-12);c.stroke();c.lineWidth=21;c.strokeStyle=br;c.stroke();g0(c);bn(c,rr(k*20-15,-15,30,16,7),'#5a3a33',{teduh:0})}
 bn(c,'M0 -140C-46 -136 -58 -76 -48 -42Q0 -18 48 -42C58 -76 46 -136 0 -140Z',br,{t:[0,-80,70]});bn(c,el(0,-68,28,33),kr,{garis:0,t:[0,-70,40]});
 const ta=(p,k)=>{const sx=k*38,sy=-112,[hx,hy]=p||[k*58,-62],q=[lin(sx,hx,.5)+k*9,lin(sy,hy,.5)+9];c.lineWidth=25;c.strokeStyle=INK;c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(...q,hx,hy);c.stroke();c.lineWidth=16;c.strokeStyle=br;c.stroke();g0(c);bn(c,el(hx,hy,12),'#5a3a33',{teduh:0})};ta(P.kiri,-1);ta(P.kanan,1);
 bn(c,'M-42 -134Q0 -106 42 -134L46 -116Q0 -86 -46 -116Z','#ff5d73',{t:[0,-120,50]});bn(c,`M12 -108L${36+Math.sin(t*3)*4} -70L10 -76Z`,'#ff5d73',{teduh:0});
 c.save();c.translate(0,-196);c.rotate((P.angguk||0)+Math.sin(t*1.4)*.025);const gx=to*14;
 for(const k of[-1,1]){c.save();c.translate(k*58,-44);c.rotate(k*(.75+Math.sin(t*2.2+k)*.07));bn(c,'M0 30C-30 10 -26 -46 0 -66C26 -46 30 10 0 30Z',br,{t:[0,-16,50]});bn(c,'M0 18C-16 4 -14 -32 0 -46C14 -32 16 4 0 18Z','#ffb9b0',{garis:0,teduh:0});c.restore()}
 bn(c,'M0 -76C-62 -76 -82 -34 -78 6C-74 50 -40 68 0 68C40 68 74 50 78 6C82 -34 62 -76 0 -76Z',br,{t:[0,-6,92]});c.fillStyle='#b3723f';c.beginPath();c.ellipse(gx*.5,-58,15,20,0,0,TAU);c.fill();
 bn(c,el(gx,36,42,27),kr,{garis:0,t:[gx,30,44]});c.fillStyle='#ff9c8f';c.globalAlpha=.5;for(const k of[-1,1]){c.beginPath();c.ellipse(gx+k*54,26,12,8,0,0,TAU);c.fill()}c.globalAlpha=1;
 const kel=m=='buka'&&((t*.29+.4)%1)<.03;
 for(const k of[-1,1]){const X=gx+k*33,Y=-6;if(m=='gembira'){c.lineWidth=6.5;c.beginPath();c.arc(X,Y+8,14,Math.PI*1.1,Math.PI*1.9);c.stroke()}else if(kel){c.lineWidth=6;c.beginPath();c.arc(X,Y-3,13,.35,Math.PI-.35);c.stroke()}else{c.fillStyle='#fff';c.beginPath();c.ellipse(X,Y,18,22,0,0,TAU);c.fill();c.lineWidth=4;c.stroke();c.fillStyle='#2a161c';c.beginPath();c.ellipse(X+to*5,Y+2,13.5,17,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X+to*5+5,Y-5,5.5,0,TAU);c.arc(X+to*5-5,Y+8,2.8,0,TAU);c.fill();c.lineWidth=4.5;c.beginPath();c.moveTo(X+k*15,Y-13);c.lineTo(X+k*24,Y-19);c.stroke()}
  c.lineWidth=5;c.beginPath();c.moveTo(X-10,Y-32+(m=='sedih'?-k*5:0));c.quadraticCurveTo(X,Y-38,X+10,Y-32+(m=='sedih'?k*5:0));c.stroke()}
 bn(c,`M${gx-13} 18Q${gx} 10 ${gx+13} 18Q${gx+8} 30 ${gx} 31Q${gx-8} 30 ${gx-13} 18Z`,'#3a2026',{teduh:0});c.fillStyle='#fff8';c.beginPath();c.ellipse(gx-4,19,4,2.4,-.3,0,TAU);c.fill();
 const mu=P.mulut||0;c.lineWidth=4.5;if(mu>.07){const o=4+mu*14;bn(c,`M${gx-15} 38Q${gx} 40 ${gx+15} 38Q${gx+12} ${40+o*1.3} ${gx} ${40+o*1.35}Q${gx-12} ${40+o*1.3} ${gx-15} 38Z`,'#8e2340',{teduh:0})}else{c.beginPath();c.moveTo(gx,31);c.lineTo(gx,38);c.moveTo(gx-16,38);c.quadraticCurveTo(gx-8,48,gx,38);c.quadraticCurveTo(gx+8,48,gx+16,38);c.stroke()}
 c.restore();P.peg&&P.peg(c);c.restore()}

function kuman(c,x,y,s,P={}){const t=P.t||0;c.save();c.translate(x,y);c.scale(s*(1+Math.sin(t*6)*.03),s*(1-Math.sin(t*6)*.03));c.rotate((P.condong||0)+Math.sin(t*3)*.05);g0(c);
 for(let i=0;i<9;i++){const a=i/9*TAU+Math.sin(t*2+i)*.1;c.lineWidth=12;c.strokeStyle=INK;c.beginPath();c.moveTo(Math.cos(a)*50,-62+Math.sin(a)*50);c.lineTo(Math.cos(a)*78,-62+Math.sin(a)*74);c.stroke();c.lineWidth=5;c.strokeStyle='#9be04a';c.stroke();g0(c);bn(c,el(Math.cos(a)*80,-62+Math.sin(a)*76,9),'#c6f06a',{teduh:0})}
 bn(c,el(0,-62,60,56),'#8ed43c',{t:[0,-62,64]});for(const[a,b,r]of[[-34,-90,8],[36,-38,9],[20,-102,6]])bn(c,el(a,b,r),'#6fb52a',{garis:0,teduh:0});
 for(const k of[-1,1]){if(P.sedih){c.lineWidth=6;c.beginPath();c.moveTo(k*22-10,-78+k*4);c.lineTo(k*22+10,-70);c.moveTo(k*22-10,-62);c.lineTo(k*22+10,-70);c.stroke()}else{c.fillStyle='#fff';c.beginPath();c.ellipse(k*22,-70,15,17,0,0,TAU);c.fill();c.lineWidth=4;c.stroke();c.fillStyle='#2a161c';c.beginPath();c.arc(k*22+(P.pandang||0)*5,-67,8,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(k*22+3,-71,3,0,TAU);c.fill();c.lineWidth=6;c.beginPath();c.moveTo(k*36,-96);c.lineTo(k*12,-88);c.stroke()}}
 const mu=P.mulut||0;c.lineWidth=5;if(mu>.07)bn(c,el(0,-36,15,5+mu*12),'#5b1f3a',{teduh:0});else{c.beginPath();if(P.sedih)c.arc(0,-24,14,Math.PI*1.2,Math.PI*1.8);else c.arc(0,-46,17,.3,Math.PI-.3);c.stroke()}c.restore()}
function bintang(c,x,y,r,f='#ffd23f',gr=1,a=0){const p=new Path2D();for(let i=0;i<10;i++){const q=a-Math.PI/2+i*Math.PI/5,z=i%2?r*.52:r;p.lineTo(x+Math.cos(q)*z,y+Math.sin(q)*z)}p.closePath();c.fillStyle=f;c.fill(p);if(gr)c.stroke(p)}
function hati(c,x,y,r,f='#ff5d73',gr=1){const p=new Path2D(`M${x} ${y+r}C${x-r*1.7} ${y-r*.1} ${x-r} ${y-r*1.2} ${x} ${y-r*.35}C${x+r} ${y-r*1.2} ${x+r*1.7} ${y-r*.1} ${x} ${y+r}Z`);c.fillStyle=f;c.fill(p);if(gr)c.stroke(p)}
