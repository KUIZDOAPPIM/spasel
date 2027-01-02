// Alat asas gaya "buku nota pastel": teks, sorotan, kad, watak jawatankuasa.
let M,c;const X0=document.getElementById('k'),S=Math.sin,PI=Math.PI;
const u=(t,a,d=.5)=>lembut((t-a)/d),pop=(t,a,d=.7)=>lantun((t-a)/d),DK='#3a2f4f';
const pj=(x,y,w,h,r,f,o)=>bn(c,rr(x,y,w,h,r),f,{teduh:0,...o}),bl=(x,y,a,f,o)=>bn(c,el(x,y,a),f,{teduh:0,...o}),isi=(p,f)=>{c.fillStyle=f;c.fill(typeof p=='string'?new Path2D(p):p)},gs=(p,f=INK,w=5)=>{c.strokeStyle=f;c.lineWidth=w;c.stroke(typeof p=='string'?new Path2D(p):p);g0(c)};
function skala(x,y,s,f,r=0){if(s<=.002)return;c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()}
const pudar=(a,f)=>{if(a<=.003)return;const q=c.globalAlpha;c.globalAlpha=q*Math.min(1,a);f();c.globalAlpha=q};
const fon=(s,f='B',w)=>f=='S'?`${w||650} ${s}px Serif8`:f=='T'?`700 ${s}px Tulis`:`${w||500} ${s}px Badan`;
function tx(t,x,y,s,f=DK,o={}){c.font=fon(s,o.f,o.w);c.textAlign=o.al||'center';c.textBaseline='middle';if(o.ls)c.letterSpacing=o.ls+'px';if(o.g){c.strokeStyle=o.gf||'#fff';c.lineWidth=o.g;c.strokeText(t,x,y)}c.fillStyle=f;c.fillText(t,x,y);if(o.ls)c.letterSpacing='0px';g0(c)}
const lebar=(t,s,f,w)=>{c.font=fon(s,f,w);return c.measureText(t).width};
function pecah(t,s,W,f,w){const L=[];let q='';for(const k of t.split(' ')){const z=q?q+' '+k:k;if(q&&lebar(z.replace(/\*/g,''),s,f,w)>W){L.push(q);q=k}else q=z}L.push(q);return L}
// teks berbilang baris dengan *kata* disorot seperti pen highlighter. k = kemajuan 0..1
function nota(t,x,y,s,W,k,warna,o={}){const L=pecah(t,s,W,o.f,o.w||500),H=s*1.3,n=t.split(' ').length;let i=0,on=0;c.textAlign='left';c.textBaseline='middle';const sp=lebar(' ',s,o.f,o.w||500);L.forEach((b,r)=>{let X=o.tengah?x-lebar(b.replace(/\*/g,''),s,o.f,o.w||500)/2:x;const Y=y+r*H;for(let q of b.split(' ')){const buka=q[0]=='*',tutup=/\*[.,]?$/.test(q)&&q.length>1;if(buka)on=1;q=q.replace(/\*/g,'');const w=lebar(q,s,o.f,o.w||500),a=had(k*n*1.04-i);if(on&&a>0){c.fillStyle=warna;c.fillRect(X-5,Y-s*.06,(w+(tutup?10:sp+6))*a,s*.56)}c.globalAlpha=lin(o.sayup??.16,1,a);c.font=fon(s,o.f,o.w||500);c.fillStyle=o.w1||DK;c.fillText(q,X,Y);c.globalAlpha=1;X+=w+sp;i++;if(tutup)on=0}});return L.length*H}
function kad(x,y,w,h,r=34,f='#fff',a=.13,d=12){c.save();c.shadowColor=`rgba(70,50,110,${a})`;c.shadowBlur=d*3;c.shadowOffsetY=d;c.fillStyle=f;c.fill(rr(x,y,w,h,r));c.restore()}
const pita=(x,y,w,r,f)=>{c.save();c.translate(x,y);c.rotate(r);c.globalAlpha*=.82;c.fillStyle=f;c.beginPath();const h=40;c.moveTo(-w/2,-h/2);c.lineTo(w/2,-h/2);for(let i=0;i<5;i++){c.lineTo(w/2+(i%2?0:6),-h/2+(i+.5)*h/5)}c.lineTo(w/2,h/2);c.lineTo(-w/2,h/2);for(let i=4;i>=0;i--)c.lineTo(-w/2-(i%2?0:6),-h/2+(i+.5)*h/5);c.fill();c.fillStyle='#ffffff66';for(let i=-3;i<4;i++){c.beginPath();c.arc(i*w/8,0,4,0,TAU);c.fill()}c.restore()};
function kelip(x,y,r,f='#fff',a=1){pudar(a,()=>{isi(`M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z`,f)})}
const tanda=(x,y,r,f='#3fae7c')=>{bl(x,y,r,f);gs(`M${x-r*.42} ${y+r*.04}L${x-r*.1} ${y+r*.36}L${x+r*.46} ${y-r*.3}`,'#fff',r*.24)};
// watak
Object.assign(W,{
 ainaJ:{k:'cerah',rb:'tudung',tw:'#ffffff',baju:'skrub',b1:'#8f79d8',b2:'#7a64c4',lp:'#ffffff',p:1,d:1,kasut:'#fff',steto:'#4a4560',tag:1},
 farmasi:{k:'kuning',rb:'pendek',rw:'#2b2028',baju:'kemeja',b1:'#bfe6d2',b2:'#4a5568',tali:'#2f9e7a',kot:'#ffffff',d:1,cermin:1},
 pendidik:{k:'sawo',rb:'tudung',tw:'#8f79d8',baju:'skrub',b1:'#ffffff',b2:'#6b57b8',lp:'#ffffff',p:1,d:1,kasut:'#fff',tag:1},
 biomed:{k:'sawo',rb:'pendek',rw:'#2b1c1a',baju:'skrub',b1:'#3f8fd0',b2:'#2d4f7c',d:1,misai:1,topi:'#2f6fae'},
 luka:{k:'kuning',rb:'sanggul',rw:'#3a2622',baju:'skrub',b1:'#ef8d93',b2:'#d9707a',p:1,d:1,kasut:'#fff',steto:'#6b4a5f'},
 infeksi:{k:'gelap',rb:'pendek',rw:'#1f1518',baju:'skrub',b1:'#2fa3a8',b2:'#1f8288',d:1,kasut:'#fff',capb:'#7fd0d2'},
 terapi:{k:'gelap',rb:'tocang',rw:'#241a1e',reben:'#f4b93a',baju:'tshirt',b1:'#f7c64f',b2:'#4b4f6b',p:1,d:1,kasut:'#fff'},
 pengurus:{k:'cerah',rb:'tudung',tw:'#c04a8c',baju:'kurung',b1:'#f3b6d6',b2:'#8f3468',p:1,d:1,tag:1,cermin:1},
 wad:{k:'sawo',rb:'pendek',rw:'#33211c',baju:'skrub',b1:'#6b7fe0',b2:'#5265c8',d:1,kasut:'#fff',steto:'#3a3f66'},
 pesakit:{k:'sawo',rb:'pendek',rw:'#7d737c',baju:'skrub',b1:'#cfe3f5',b2:'#cfe3f5',d:1,kasut:'#fff'},
 ema:{k:'sawo',rb:'tudung',tw:'#ff9f6b',baju:'kurung',b1:'#ffd9a8',b2:'#d9683a',apron:'#ffffff',p:1,d:1}});
const PN=[
 {w:'farmasi',en:'Pharmacists',ms:'ahli farmasi',k:'UBAT',h:'P',rk:'Pharmacists',bg:'#dcf3e8',bg2:'#b9e4d0',ak:'#1f8a68',sr:'#a9ecc9',mt:['Menilai *keselamatan dan kesesuaian* produk ubat-ubatan','Memastikan produk memenuhi *keperluan penggunaan klinikal*','Memberi penerangan tentang *penyimpanan dan pengendalian* produk']},
 {w:'pendidik',en:'Nurse Educators',ms:'jururawat pendidik',k:'LATIHAN',h:'E',rk:'Educators',bg:'#e8e1fb',bg2:'#cfc2f3',ak:'#6a4cc0',sr:'#d3c4ff',mt:['Memberikan *latihan kepada kakitangan* mengenai cara penggunaan produk yang betul','Memastikan pengguna *memahami fungsi dan langkah keselamatan* peralatan']},
 {w:'biomed',en:'Biomedical Staff',ms:'kakitangan biomedikal',k:'TEKNIKAL',h:'B',rk:'Biomedical',bg:'#dbebfb',bg2:'#b7d6f4',ak:'#256fb3',sr:'#b0dbff',mt:['Menilai *fungsi, prestasi dan keselamatan teknikal* peralatan','Memastikan peralatan *berfungsi dengan baik*','Menilai keperluan *penyelenggaraan dan pembaikan* peralatan']},
 {w:'luka',en:'Wound Care Team Members',ms:'pasukan penjagaan luka',k:'LUKA',h:'W',rk:'Wound Care',bg:'#fde2de',bg2:'#f9c5c0',ak:'#c44a57',sr:'#ffc4c0',mt:['Menilai *keberkesanan produk* dalam penjagaan dan rawatan luka','Memastikan produk *sesuai dengan keperluan pesakit*','Memberikan *maklum balas tentang kualiti* produk']},
 {w:'infeksi',en:'Infection Control Nurses',ms:'jururawat kawalan infeksi',k:'INFEKSI',h:'I',rk:'Infection Control',bg:'#d6f1f0',bg2:'#abdfde',ak:'#12767c',sr:'#a2ebe6',mt:['Menilai *risiko jangkitan* yang berkaitan dengan penggunaan peralatan atau produk','Memastikan produk mematuhi amalan *pencegahan dan kawalan infeksi*','Menilai kesesuaian produk dari aspek *kebersihan, disinfeksi dan pensterilan*']},
 {w:'terapi',en:'Occupational / Physical Therapy',ms:'terapi cara kerja / fisioterapi',k:'PERGERAKAN',h:'T',rk:'Therapy',bg:'#fdf0c8',bg2:'#f8dc8e',ak:'#9c6708',sr:'#ffe07a',mt:['Menilai kesesuaian produk berdasarkan *fungsi dan keselamatan pesakit*','Memastikan peralatan membantu *pergerakan dan pemulihan* pesakit','Memberikan pandangan tentang *keselesaan serta ergonomik* penggunaan peralatan']},
 {w:'pengurus',en:'Nurse Managers',ms:'pengurus jururawat',k:'SELARAS',h:'M',rk:'Managers',bg:'#fbdfee',bg2:'#f3bcd9',ak:'#ab3a79',sr:'#ffc1e0',mt:['*Menyelaras proses penilaian* produk dalam jabatan','*Mengumpul maklum balas* daripada kakitangan kejururawatan','Memastikan produk memenuhi *keperluan perkhidmatan dan peruntukan kewangan*']},
 {w:'wad',en:'Nurses from Postsurgical Areas',ms:'jururawat kawasan selepas pembedahan',k:'SELEPAS BEDAH',h:'P',rk:'Postsurgical',bg:'#dee4fc',bg2:'#bcc7f5',ak:'#4355b8',sr:'#c0ccff',mt:['Menilai kesesuaian produk berdasarkan keperluan *penjagaan pesakit selepas pembedahan*','Memberikan maklum balas tentang *keberkesanan produk* dalam penjagaan pesakit','*Mengenal pasti sebarang masalah* yang mungkin berlaku selepas penggunaan produk']}];
// potret bulat (kepala dan bahu)
function muka(n,x,y,r,f,P={}){c.save();const p=el(x,y,r);isi(p,f);c.clip(p);const s=r/112;orang(c,n,x,y+288*s,s,{t:0,mata:'gembira',tiadaBayang:1,...P});c.restore()}
