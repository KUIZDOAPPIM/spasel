// Dunia: peta 1400x1800, grid 40 untuk laluan
const LB=1400,TG=1800,G=40,GX=35,GY=45;
const NPC=[
 {i:0,x:262,y:712,nama:'Cikgu Bilik Guru',zon:[120,480,290,200],o:{p:'P',dewasa:1,baju:'#ff7a59',kain:'#ff7a59',tudung:'#ffe8a8'}},
 {i:1,x:1138,y:712,nama:'Cikgu Kelas',zon:[1000,480,290,200],o:{p:'L',dewasa:1,baju:'#7c5cff',kain:'#33235e',kaca:1,rambut:'#241338'}},
 {i:2,x:700,y:985,nama:'Ketua Pengawas',zon:[560,760,280,170],o:{p:'P',baju:'#2f5fd0',kain:'#2f5fd0',tudung:'#fff',kulit:'#eeb585'}},
 {i:3,x:262,y:1232,nama:'Penjaga Jam',zon:[190,900,150,290],o:{p:'L',dewasa:1,baju:'#ff9f1c',kain:'#6b4226',misai:1,rambut:'#b9b2c4',kulit:'#dba577'}},
 {i:4,x:1138,y:1232,nama:'Jurulatih',zon:[960,1000,360,190],o:{p:'P',dewasa:1,baju:'#18b36b',kain:'#14532d',tudung:'#1f9bf0'}},
 {i:5,x:772,y:1506,nama:'Pak Cik Perahu',zon:[560,1480,300,160],o:{p:'L',dewasa:1,baju:'#1f9bf0',kain:'#8a4b2a',misai:1,songkok:0,rambut:'#5b5364',kulit:'#c98d5e'}},
 {i:6,x:700,y:512,nama:'Guru Besar',zon:[490,260,420,190],o:GB}];
const POKOK=[[70,470,1],[80,640,0],[60,820,2],[90,980,0],[60,1130,1],[80,1290,2],[70,1420,0],[1330,470,0],[1325,640,2],[1340,830,1],[1330,950,0],[1345,1310,1],[1320,1430,2],[440,400,2],[960,400,1],[470,560,0],[930,560,2],[470,800,1],[955,800,0],[300,880,0],[420,920,2],[1060,880,1],[1180,890,2],[400,1340,1],[250,1390,0],[980,1390,2],[1130,1370,0],[520,1440,1],[900,1430,1]];
const SEMAK=[[380,690],[1010,690],[590,540],[810,540],[570,1100],[840,1100],[150,1150],[1290,1290],[380,1180],[590,1380],[815,1375]];
const BINTANG=[[140,760],[1280,760],[400,620],[1000,620],[160,1330],[700,660],[1250,1350],[480,1000],[920,1000],[440,1290],[960,1290],[640,1440]];
const sekat=Array.from({length:GY},()=>new Uint8Array(GX));
{const t=(x,y,w,h)=>{for(let j=y/G|0;j<(y+h)/G;j++)for(let i=x/G|0;i<(x+w)/G;i++)if(sekat[j]&&i>=0&&i<GX)sekat[j][i]=1};
 t(0,0,LB,300);t(0,1540,LB,260);t(0,0,39,TG);t(LB-39,0,39,TG);t(490,280,420,170);t(125,520,275,150);t(1000,520,275,150);t(570,800,260,120);t(205,1040,115,130);t(965,1020,350,140);
 for(const[x,y]of POKOK)t(x-8,y-12,16,10);for(const[x,y]of SEMAK)t(x-14,y-12,28,10);for(const n of NPC)t(n.x-2,n.y-6,4,4)}
const bebas=(x,y)=>{const r=sekat[y/G|0];return r&&x>0&&x<LB&&!r[x/G|0]};
function cariJalan(x0,y0,x1,y1){ // BFS 8 arah; jika sasaran bersekat, pilih petak terdekat
 const a=[x0/G|0,y0/G|0],b=[had(x1/G|0,0,GX-1),had(y1/G|0,0,GY-1)],d=new Int32Array(GX*GY).fill(-1),q=[a[1]*GX+a[0]];d[q[0]]=q[0];let trb=q[0],jr=1e9;
 for(let h=0;h<q.length;h++){const n=q[h],x=n%GX,y=n/GX|0,z=(x-b[0])**2+(y-b[1])**2;if(z<jr){jr=z;trb=n}if(!z)break;
  for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+i,Y=y+j,m=Y*GX+X;if(X<0||Y<0||X>=GX||Y>=GY||sekat[Y][X]||d[m]>=0||(i&&j&&(sekat[y][X]||sekat[Y][x])))continue;d[m]=n;q.push(m)}}
 const p=[];for(let n=trb;n!=d[n];n=d[n])p.unshift([(n%GX+.5)*G,((n/GX|0)+.6)*G]);if(!jr&&p.length)p[p.length-1]=[x1,y1];return p}

let tanah=null;
function lukisTanah(){const z=1.5,k=document.createElement('canvas');k.width=LB*z;k.height=TG*z;const c=k.getContext('2d');c.scale(z,z);let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;
 const g=c.createLinearGradient(0,0,0,260);g.addColorStop(0,'#5cc8ff');g.addColorStop(1,'#d4f4ff');c.fillStyle=g;c.fillRect(0,0,LB,300);garis(c,4);
 for(const[x,y]of[[180,70],[620,50],[1120,85]]){c.fillStyle='#fff';c.beginPath();c.arc(x,y,26,0,7);c.arc(x+32,y-10,32,0,7);c.arc(x+68,y,24,0,7);c.fill();c.fillRect(x,y,68,25)}
 laluan(c,'M-20 290L120 150Q170 110 230 170L330 250L470 100Q520 60 570 120L700 250L860 110Q920 60 980 130L1090 240L1220 120Q1270 80 1320 140L1430 260V320H-20Z','#7a8cf0');
 laluan(c,'M-20 300Q120 190 280 250Q460 180 640 250Q820 190 980 250Q1180 180 1430 250V330H-20Z','#3fb86b');
 c.fillStyle='#86dd5b';c.fillRect(0,292,LB,TG);c.strokeStyle='#5dbd45';c.lineWidth=4;c.beginPath();c.moveTo(0,292);c.lineTo(LB,292);c.stroke();
 for(let i=0;i<120;i++){c.fillStyle=i%2?'#97e86d':'#79d150';c.beginPath();c.ellipse(R()*LB,310+R()*1200,20+R()*50,10+R()*18,0,0,7);c.fill()}
 // laluan
 const jl=(w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';const p=new Path2D('M700 450V720M262 700Q262 745 320 745H1080Q1138 745 1138 700M480 745V1240M920 745V1240M262 1210V1260H1138V1210M700 1000V1560');c.stroke(p);c.beginPath();c.ellipse(700,900,205,150,0,0,7);c.fillStyle=f;c.fill();c.lineWidth=w-70;c.stroke()};
 jl(86,'#e0a95f');jl(74,'#ffe3a8');
 for(let i=0;i<170;i++){const x=R()*LB,y=460+R()*1080;c.fillStyle=['#fff','#ffd23f','#ff8fb3','#4fae3b'][i%4];const q=c.getImageData(x*z|0,y*z|0,1,1).data;if(q[0]>200)continue;if(i%4==3){c.fillRect(x,y,3,9);c.fillRect(x+5,y+2,3,7)}else{for(let k=0;k<5;k++){c.beginPath();c.arc(x+Math.cos(k*1.26)*4,y+Math.sin(k*1.26)*4,3,0,7);c.fill()}c.fillStyle='#ff9f1c';c.beginPath();c.arc(x,y,2.4,0,7);c.fill()}}
 // padang
 kotak(c,960,985,360,190,16,'#5fc945');for(let i=0;i<6;i+=2){c.fillStyle='#71d957';c.fillRect(964+i*59,989,59,182)}c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(976,1001,328,158);
 // sungai
 c.fillStyle='#ffe3a8';c.beginPath();c.moveTo(0,1545);for(let x=0;x<=LB;x+=50)c.lineTo(x,1548+Math.sin(x/120)*10);c.lineTo(LB,TG);c.lineTo(0,TG);c.fill();
 c.fillStyle='#37b7f0';c.beginPath();c.moveTo(0,1572);for(let x=0;x<=LB;x+=50)c.lineTo(x,1574+Math.sin(x/120+1)*9);c.lineTo(LB,TG);c.lineTo(0,TG);c.fill();
 tanah=k}

const DU={jalan:[],sasar:null,arah:0,t:0,kx:0,ky:0,kunci:{},partikel:[]};
function pergi(i){const n=NPC[i];DU.sasar=n;DU.jalan=cariJalan(S.x,S.y,n.x,n.y+44)}
const seterus=()=>{for(let i=0;i<6;i++)if(!S.misi[KD.misi[i].id])return i;return 6};
function jumpa(n){DU.jalan=[];DU.sasar=null;DU.arah=n.y<S.y?1:0;simpan();mulaMisi(n.i)}
function kemasDunia(dt){if(babak||dlg||!$('tajuk').hidden||!$('helai').hidden||!$('misi').hidden)return;const K=DU.kunci;let vx=(K.ArrowRight||K.d?1:0)-(K.ArrowLeft||K.a?1:0),vy=(K.ArrowDown||K.s?1:0)-(K.ArrowUp||K.w?1:0),v=DU.sasar?330:270;
 if(vx||vy){DU.jalan=[];DU.sasar=null;const l=Math.hypot(vx,vy);vx*=v*dt/l;vy*=v*dt/l}
 else if(DU.jalan.length){const[x,y]=DU.jalan[0],dx=x-S.x,dy=y-S.y,l=Math.hypot(dx,dy),s=v*dt;if(l<=s){S.x=x;S.y=y;DU.jalan.shift();if(!DU.jalan.length){DU.t=0;if(DU.sasar)return jumpa(DU.sasar)}return}vx=dx/l*s;vy=dy/l*s}
 else if(DU.sasar)return jumpa(DU.sasar);
 if(vx||vy){if(DU.jalan.length){S.x+=vx;S.y+=vy}else{if(bebas(S.x+vx,S.y))S.x+=vx;if(bebas(S.x,S.y+vy))S.y+=vy}DU.t+=dt*11;DU.arah=Math.abs(vx)>Math.abs(vy)*1.1?(vx<0?2:3):(vy<0?1:0)}else DU.t=0;
 BINTANG.forEach(([x,y],i)=>{if(!S.kutip.includes(i)&&Math.hypot(x-S.x,y-S.y)<42){S.kutip.push(i);tambahXP(10);sfx.kutip();jalur('+10 XP','ok');simpan()}})}
function lukisDunia(t){const[c,w,h]=siapKanvas($('dunia')),z=had(Math.min(w/430,h/620),.62,2);
 const cx=w/z>=LB?LB/2:had(S.x,w/z/2,LB-w/z/2),cy=h/z>=TG?TG/2:had(S.y-30,h/z/2,TG-h/z/2);DU.kx=cx;DU.ky=cy;DU.z=z;DU.w=w;DU.h=h;
 c.save();c.translate(w/2,h/2);c.scale(z,z);c.translate(-cx,-cy);if(!tanah)lukisTanah();c.drawImage(tanah,0,0,LB,TG);
 const L=cx-w/z/2-130,R=cx+w/z/2+130,T=cy-h/z/2-20,B=cy+h/z/2+260;
 c.strokeStyle='#a8e6ff';c.lineWidth=5;c.lineCap='round';for(let i=0;i<26;i++){const x=(i*173+t*22)%(LB+80)-40,y=1600+(i*67)%190;c.beginPath();c.arc(x,y,16,3.6,5.8);c.stroke()}
 const ob=[];const o=(y,x,f)=>{if(x>L&&x<R&&y>T&&y<B)ob.push([y,f])};
 o(450,700,()=>bangunan(c,700,450,410,150,{atap:'#ff5d73',nama:'Sekolah Kita'}));
 ob.push([670,()=>bangunan(c,262,670,270,104,{atap:'#ff9f1c',nama:'Bilik Guru',dinding:'#ffeec2'})],[670,()=>bangunan(c,1138,670,270,104,{atap:'#7c5cff',nama:'Kelas',dinding:'#efe6ff'})]);
 ob.push([900,()=>{garis(c,4);kotak(c,570,850,260,66,12,'#b5723d');kotak(c,570,826,260,62,12,'#e39a55');c.font='600 20px Fredoka,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText('Pentas Ikrar',700,903);for(let i=0;i<5;i++)kristal(c,606+i*47,872,.95,!!S.misi.ikrar,t)}]);
 ob.push([1172,()=>menara(c,262,1172,S.misi.jadual?t*.3:2.2)],[1060,()=>{for(const x of[1040,1138,1236]){garis(c,5);c.beginPath();c.moveTo(x-20,1086);c.lineTo(x,1036);c.lineTo(x+20,1086);c.stroke();sasaran(c,x,1042,30)}}]);
 ob.push([1480,()=>{garis(c,4);for(let y=1530;y<1650;y+=20)kotak(c,665,y,70,18,4,'#c98548');for(const[a,b]of[[665,1560],[735,1560],[665,1640],[735,1640]])kotak(c,a-6,b-22,12,30,5,'#8a4b2a');c.save();c.translate(790,1672+Math.sin(t*2)*3);laluan(c,'M-52 -18Q0 -6 52 -18Q40 16 0 16Q-40 16 -52 -18Z','#ff7a59');c.restore()}]);
 POKOK.forEach(([x,y,v],i)=>o(y,x,()=>pokok(c,x,y,1+(i%3)*.12,v)));SEMAK.forEach(([x,y])=>o(y,x,()=>semak(c,x,y,1)));
 BINTANG.forEach(([x,y],i)=>S.kutip.includes(i)||o(y,x,()=>{c.fillStyle='rgba(30,15,60,.2)';c.beginPath();c.ellipse(x,y,11,4,0,0,7);c.fill();garis(c,3);c.save();c.translate(x,y-22+Math.sin(t*3+i)*4);c.scale(Math.cos(t*2+i)*.35+.65,1);bintang(c,0,0,15);c.restore()}));
 if(S.misi.peraturan)o(700,1230,()=>raksasa(c,1240,722,.42,{kawan:1,t}));
 const nx=seterus();
 for(const n of NPC)o(n.y,n.x,()=>{orang(c,n.x,n.y,1,{...n.o,kelip:Math.sin(t*1.3+n.i*2)>.985});const sd=n.i<6?S.misi[KD.misi[n.i].id]:S.rasa>=0,a=n.y-(n.o.dewasa?124:108)+Math.sin(t*4)*4;garis(c,3.5);
  if(sd)bintang(c,n.x,a,15);else if(n.i<6||nx==6){const b=n.i==nx?1.25:1;c.save();c.translate(n.x,a);c.scale(b,b);laluan(c,'M-16 -20H16Q20 -20 20 -14V8Q20 14 14 14H6L0 23L-6 14H-14Q-20 14 -20 8V-14Q-20 -20 -16 -20Z',n.i==nx?'#ff3048':'#fff');c.fillStyle=n.i==nx?'#fff':INK;c.beginPath();c.roundRect(-3,-14,6,14,3);c.fill();c.beginPath();c.arc(0,6,3.4,0,7);c.fill();c.restore()}});
 ob.push([S.y,()=>orang(c,S.x,S.y,1,{...wira(),arah:DU.arah,t:DU.t,kelip:Math.sin(t*1.7)>.985})]);
 ob.sort((a,b)=>a[0]-b[0]);for(const q of ob)q[1]();
 if(DU.jalan.length){const[x,y]=DU.jalan[DU.jalan.length-1];c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.ellipse(x,y,16+Math.sin(t*8)*4,8+Math.sin(t*8)*2,0,0,7);c.stroke()}
 c.restore();hujanKonfeti(c,w,h)}
let lalu=0;function hujanKonfeti(c,w,h,dt=.016){if(!hujan.length)return;for(const p of hujan){p.y+=p.v*dt;p.a+=dt*4;c.save();c.translate(p.x*w,p.y*h);c.rotate(p.a);c.fillStyle=p.f;c.fillRect(-6,-4,12,8);c.restore()}hujan=hujan.filter(p=>p.y<1.05)}
function gelung(m){const t=m/1000,dt=Math.min(.05,t-lalu);lalu=t;if(babak){const[c,w,h]=siapKanvas(babak.k);if(w&&h)babak.f(c,w,h,t,dt)}else if($('tajuk').hidden&&$('helai').hidden){kemasDunia(dt);if(!babak)lukisDunia(t)}requestAnimationFrame(gelung)}
$('dunia').addEventListener('pointerdown',e=>{if(dlg)return;const x=(e.clientX-DU.w/2)/DU.z+DU.kx,y=(e.clientY-DU.h/2)/DU.z+DU.ky;
 const n=NPC.find(n=>Math.hypot(x-n.x,(y-n.y+45)*.8)<52)||NPC.find(n=>x>n.zon[0]&&x<n.zon[0]+n.zon[2]&&y>n.zon[1]&&y<n.zon[1]+n.zon[3]);sfx.klik();if(n)pergi(n.i);else{DU.sasar=null;DU.jalan=cariJalan(S.x,S.y,x,y)}});
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;DU.kunci[e.key.length==1?e.key.toLowerCase():e.key]=1;if((e.key==' '||e.key=='Enter')&&$('misi').hidden&&$('helai').hidden&&$('tajuk').hidden&&!dlg&&e.target==document.body){const n=NPC.find(n=>Math.hypot(n.x-S.x,n.y-S.y)<95);if(n)jumpa(n)}});
addEventListener('keyup',e=>{delete DU.kunci[e.key.length==1?e.key.toLowerCase():e.key]});addEventListener('blur',()=>DU.kunci={});
