// Semua lukisan: watak, raksasa, bangunan, ikon. Koordinat watak: (x,y) ialah tapak kaki.
const INK='#2b1747';
function garis(c,w=3){c.strokeStyle=INK;c.lineWidth=w;c.lineJoin='round';c.lineCap='round'}
function isi(c,f,s=1){c.fillStyle=f;c.fill();if(s)c.stroke()}
function kotak(c,x,y,w,h,r,f,s=1){c.beginPath();c.roundRect(x,y,w,h,r);isi(c,f,s)}
function bulat(c,x,y,rx,ry,f,s=1,a=0){c.beginPath();c.ellipse(x,y,rx,ry,a,0,7);isi(c,f,s)}
function laluan(c,d,f,s=1){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s)c.stroke(p)}

// o: {p:'L'|'P', arah:0 depan 1 belakang 2 kiri 3 kanan, t:langkah, baju, kain, tudung, rambut, kulit, beg, dewasa, pose:'angkat'|'dada'|'panah', misai}
function orang(c,x,y,s,o={}){
 const {arah=0,t=0,baju='#fff',kain='#2f5fd0',tudung='',rambut='#3a2418',kulit='#f6c79b',beg='',dewasa=0,pose='',p='L'}=o;
 const side=arah>1?(arah==2?-1:1):0,h=dewasa?16:0,gr=Math.sin(t)*5,bob=Math.abs(Math.sin(t))*-2;
 c.save();c.translate(x,y);c.scale(s,s);
 c.fillStyle='rgba(30,15,60,.22)';c.beginPath();c.ellipse(0,0,22,7,0,0,7);c.fill();garis(c,3);
 // kaki
 const kl=p=='P'?kain:kain;
 for(const k of[-1,1]){const d=side?gr*k:0,u=side?0:Math.max(0,gr*k)*.8;
  kotak(c,-6+k*(side?1:7)+d,-18-u,12,16,4,kl);kotak(c,-7+k*(side?1:7)+d+side*2,-6-u,14,7,3.5,'#3b2a5c')}
 c.translate(0,bob);
 if(beg&&arah!=1){if(side)kotak(c,side>0?-27:11,-46,16,28,7,beg);else{kotak(c,-22,-45,44,25,9,beg)}}
 // badan
 const b=-44-h;
 if(p=='P')laluan(c,`M-12 ${b}Q-19 ${b+10} -20 -12Q0 -6 20 -12Q19 ${b+10} 12 ${b}Z`,baju);
 else kotak(c,-16,b,32,32+h,10,baju);
 if(o.tali&&arah!=1){c.beginPath();c.moveTo(0,b+4);c.lineTo(-4,b+18);c.lineTo(0,b+23);c.lineTo(4,b+18);c.closePath();isi(c,o.tali)}
 if(beg&&arah==0){c.lineWidth=5;c.strokeStyle=beg;c.beginPath();c.moveTo(-10,b+3);c.lineTo(-12,-20);c.moveTo(10,b+3);c.lineTo(12,-20);c.stroke();garis(c,3)}
 // tangan
 const tangan=(x1,y1,x2,y2)=>{c.lineWidth=12;c.strokeStyle=INK;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.lineWidth=7;c.strokeStyle=baju;c.stroke();garis(c,3);bulat(c,x2,y2,5.5,5.5,kulit)};
 const bahu=b+9;
 if(pose=='angkat'){tangan(-15,bahu,-22,-20);tangan(15,bahu,36,b-17)}
 else if(pose=='dada'){tangan(-15,bahu,-22,-20)}
 else if(pose=='panah'){tangan(-14,bahu,-6,b-4);tangan(14,bahu,8,b-6)}
 else if(side){if(arah)tangan(0,bahu,-gr*1.3,-20)}
 else{tangan(-16,bahu,-21,-21+gr*.6);tangan(16,bahu,21,-21-gr*.6)}
 if(beg&&arah==1){kotak(c,-17,b+1,34,33,10,beg);kotak(c,-10,b+16,20,13,5,'#fff6')}
 // kepala
 const k=b-19;c.save();c.translate(0,k);
 if(tudung){
  laluan(c,'M0 -28C-34 -28 -33 8 -27 22Q0 36 27 22C33 8 34 -28 0 -28Z',tudung);
  if(arah!=1){const d=side*7;bulat(c,d,-1,side?17:19,18,kulit)}
  else{c.globalAlpha=.25;c.beginPath();c.moveTo(0,-20);c.lineTo(0,26);c.stroke();c.globalAlpha=1}
 }else{
  if(p=='P'&&arah!=1)laluan(c,'M-25 -6C-30 20 -24 24 -18 22L18 22C24 24 30 20 25 -6Z',rambut);
  if(!side){bulat(c,-24,2,5,6,kulit);bulat(c,24,2,5,6,kulit)}
  bulat(c,0,0,24,22,kulit);
  if(arah==1)laluan(c,'M-25 2C-30 -32 30 -32 25 2Q20 18 0 17Q-20 18 -25 2Z',rambut);
  else if(side)laluan(c,side>0?'M14 -19C26 -8 12 -10 4 -8Q-2 2 -6 12Q-22 16 -25 0C-28 -30 8 -34 14 -19Z':'M-14 -19C-26 -8 -12 -10 -4 -8Q2 2 6 12Q22 16 25 0C28 -30 -8 -34 -14 -19Z',rambut);
  else laluan(c,'M-25 -1C-30 -34 28 -36 25 -1Q20 -6 17 -13Q12 -7 5 -12Q-2 -6 -8 -12Q-16 -8 -25 -1Z',rambut);
  if(side)bulat(c,-side*3,3,4,5,kulit);
  if(o.songkok&&arah<4)laluan(c,'M-22 -12L-18 -33Q0 -38 18 -33L22 -12Q0 -18 -22 -12Z','#241338');
 }
 if(arah!=1){const d=side*9,e=side?6:9;c.fillStyle=INK;
  const kelip=o.kelip?.15:1;
  for(const q of[-1,1]){c.beginPath();c.ellipse(d+q*e,1,3.4,4.8*kelip,0,0,7);c.fill()}
  c.fillStyle='#fff';if(kelip==1)for(const q of[-1,1]){c.beginPath();c.arc(d+q*e+1.2,-1,1.4,0,7);c.fill()}
  c.fillStyle='rgba(255,92,110,.45)';for(const q of[-1,1]){c.beginPath();c.ellipse(d+q*(e+5),7,3.6,2.4,0,0,7);c.fill()}
  c.lineWidth=2;c.beginPath();
  if(o.cakap){c.ellipse(d,9,4,2+3*Math.abs(Math.sin(o.cakap)),0,0,7);c.fillStyle='#a8233f';c.fill();c.stroke()}
  else{c.arc(d,6,5,.25,2.9);c.stroke()}
  if(o.misai){c.lineWidth=3.5;c.strokeStyle='#8a8296';c.beginPath();c.moveTo(-8,6);c.quadraticCurveTo(0,2,8,6);c.stroke()}
  if(o.kaca){c.lineWidth=2;c.strokeStyle=INK;for(const q of[-1,1]){c.beginPath();c.arc(d+q*9,1,7,0,7);c.stroke()}c.beginPath();c.moveTo(d-2,1);c.lineTo(d+2,1);c.stroke()}}
 c.restore();garis(c,3);
 if(pose=='dada')tangan(15,bahu,1,b+15);
 c.restore();
}

// Raksasa Kalut: lembut, comel, sedikit comot
function raksasa(c,x,y,s,o={}){
 const t=o.t||0,g=o.kawan?1:0;c.save();c.translate(x,y);c.scale(s,s*(1+.025*Math.sin(t*3)));
 c.fillStyle='rgba(30,15,60,.25)';c.beginPath();c.ellipse(0,0,62,13,0,0,7);c.fill();garis(c,4);
 const w=g?'#ffb02e':'#8f5cff',w2=g?'#ffe0a1':'#c7adff';
 laluan(c,'M-34 -104Q-54 -134 -40 -146Q-26 -132 -14 -116Z','#ffe08a');laluan(c,'M34 -104Q54 -134 40 -146Q26 -132 14 -116Z','#ffe08a');
 const a=Math.sin(t*(o.marah?9:3))*(o.marah?10:5);
 for(const q of[-1,1]){c.save();c.scale(q,1);laluan(c,`M50 -62Q84 ${-74-a*2} 88 ${-98-a*2}Q104 ${-100-a*2} 100 ${-82-a*2}Q92 ${-46-a} 52 -36Z`,w);c.restore()}
 for(const q of[-1,1])bulat(c,q*26,-6,22,11,w);
 laluan(c,'M-58 -20Q-70 -60 -54 -92L-44 -88L-40 -108L-26 -102L-14 -118L0 -106L14 -118L26 -102L40 -108L44 -88L54 -92Q70 -60 58 -20L46 -24L36 -10L22 -20L0 -8L-22 -20L-36 -10L-46 -24Z',w);
 bulat(c,0,-40,32,24,w2,0);
 for(const q of[-1,1]){bulat(c,q*20,-76,15,o.sakit?4:17,'#fff');c.fillStyle=INK;c.beginPath();c.arc(q*17,-73,o.sakit?0:7,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(q*17+2.5,-76,o.sakit?0:2.5,0,7);c.fill()}
 if(!g){c.lineWidth=5;c.beginPath();c.moveTo(-34,-98);c.lineTo(-10,-90);c.moveTo(34,-98);c.lineTo(10,-90);c.stroke();c.lineWidth=4}
 if(o.sakit){c.beginPath();c.ellipse(0,-46,8,6,0,0,7);isi(c,'#a8233f')}
 else{laluan(c,g?'M-22 -52Q0 -24 22 -52Z':'M-26 -50Q0 -36 26 -50Q22 -24 0 -24Q-22 -24 -26 -50Z','#a8233f');if(!g){laluan(c,'M-16 -46L-11 -36L-6 -43Z','#fff');laluan(c,'M16 -46L11 -36L6 -43Z','#fff')}}
 if(!g){c.save();c.translate(-60,-118+a*.5);c.rotate(-.4);kotak(c,-10,-12,20,24,2,'#fff');c.restore();c.save();c.translate(64,-126-a*.5);c.rotate(.5);kotak(c,-9,-11,18,22,2,'#8be0ff');c.restore()}
 c.restore();
}

function pokok(c,x,y,s,v=0){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(30,15,60,.2)';c.beginPath();c.ellipse(0,0,34,10,0,0,7);c.fill();garis(c,3.5);
 const g=['#2fb457','#45c24c','#1fa36b'][v%3],g2=['#5ad97a','#79e070','#48c98f'][v%3];
 laluan(c,'M-8 -34L-10 0Q0 5 10 0L8 -34Z','#a8683a');
 if(v==2){laluan(c,'M0 -118L34 -66L20 -68L42 -26Q0 -14 -42 -26L-20 -68L-34 -66Z',g);c.fillStyle=g2;c.beginPath();c.moveTo(-2,-108);c.lineTo(-24,-72);c.lineTo(-8,-74);c.fill()}
 else{laluan(c,'M-30 -30C-58 -34 -54 -70 -34 -72C-32 -104 22 -110 30 -80C58 -78 58 -36 32 -30Q0 -22 -30 -30Z',g);c.fillStyle=g2;c.beginPath();c.ellipse(-12,-80,15,9,-.4,0,7);c.fill();c.beginPath();c.ellipse(16,-62,9,5,-.3,0,7);c.fill()}
 c.restore()}
function bungaRaya(c,x,y,s,r=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(r);garis(c,2.6);
 for(let i=0;i<5;i++){c.save();c.rotate(i*Math.PI*.4);laluan(c,'M0 0C-16 -8 -15 -27 0 -27C15 -27 16 -8 0 0Z','#ff3048');c.restore()}
 bulat(c,0,0,5,5,'#a3082c',0);c.strokeStyle='#ffd23f';c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(11,-13);c.stroke();c.fillStyle='#ffd23f';for(const[a,b]of[[12,-15],[15,-11],[9,-17]]){c.beginPath();c.arc(a,b,2.6,0,7);c.fill()}c.restore()}
function semak(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);garis(c,3);laluan(c,'M-30 0C-42 -16 -26 -30 -16 -26C-10 -42 14 -42 18 -26C34 -30 40 -12 30 0Q0 7 -30 0Z','#35b64c');bungaRaya(c,-12,-16,.34);bungaRaya(c,12,-14,.34,.6);bungaRaya(c,1,-27,.3,1);c.restore()}
function bintang(c,x,y,r,f='#ffd23f',s=1,a=0){c.beginPath();for(let i=0;i<10;i++){const q=a-Math.PI/2+i*Math.PI/5,z=i%2?r*.5:r;c.lineTo(x+Math.cos(q)*z,y+Math.sin(q)*z)}c.closePath();isi(c,f,s)}

// Bangunan: atap berwarna, tingkap, pintu, papan nama
function bangunan(c,x,y,w,h,o){c.save();c.translate(x-w/2,y);garis(c,4);
 c.fillStyle='rgba(30,15,60,.18)';c.fillRect(8,-6,w,18);
 kotak(c,0,-h,w,h,6,o.dinding||'#fff3d6');c.fillStyle='rgba(90,40,120,.12)';c.fillRect(2,-h+2,w-4,20);
 const a=o.atap;laluan(c,`M-16 ${-h+10}L14 ${-h-62}L${w-14} ${-h-62}L${w+16} ${-h+10}Z`,a);
 c.save();c.globalAlpha=.18;c.fillStyle=INK;for(let i=0;i<3;i++)c.fillRect(2-i*-5,-h-44+i*18,w-4,3);c.restore();
 const d=o.pintu??w/2;kotak(c,d-20,-56,40,56,[10,10,0,0],'#8a4b2a');c.fillStyle='#ffd23f';c.beginPath();c.arc(d+11,-26,3.5,0,7);c.fill();
 for(let q=28;q<w-50;q+=58)if(Math.abs(q+20-d)>44){kotak(c,q,-62,40,32,5,'#8be0ff');c.beginPath();c.moveTo(q+20,-62);c.lineTo(q+20,-30);c.stroke();c.fillStyle='#fff9';c.fillRect(q+5,-57,7,14)}
 c.font='600 19px Fredoka,sans-serif';const z=c.measureText(o.nama).width+30;kotak(c,w/2-z/2,-h-40,z,32,16,'#fff');c.fillStyle=INK;c.textAlign='center';c.textBaseline='middle';c.fillText(o.nama,w/2,-h-23);
 c.restore()}
function menara(c,x,y,j){c.save();c.translate(x,y);garis(c,4);c.fillStyle='rgba(30,15,60,.18)';c.fillRect(-46,-6,104,18);
 kotak(c,-46,-170,92,170,6,'#ffe3b0');kotak(c,-54,-176,108,14,5,'#ff9f1c');laluan(c,'M-54 -176L0 -248L54 -176Z','#ff5d73');bulat(c,0,-118,34,34,'#fff');
 c.lineWidth=5;c.beginPath();c.moveTo(0,-118);c.lineTo(Math.sin(j)*17,-118-Math.cos(j)*17);c.moveTo(0,-118);c.lineTo(Math.sin(j*12)*25,-118-Math.cos(j*12)*25);c.stroke();c.lineWidth=4;
 kotak(c,-18,-50,36,50,[18,18,0,0],'#8a4b2a');c.restore()}
function sasaran(c,x,y,r){garis(c,3.5);['#fff','#1f9bf0','#ff3048','#ffd23f'].forEach((f,i)=>bulat(c,x,y,r*(1-i*.25),r*(1-i*.25),f))}
function kristal(c,x,y,s,on,t=0){c.save();c.translate(x,y+(on?Math.sin(t*2+x)*3:0));c.scale(s,s);if(on){c.fillStyle='rgba(255,79,139,.28)';c.beginPath();c.arc(0,-22,34,0,7);c.fill()}garis(c,3);laluan(c,'M0 -50L17 -30L10 0L-10 0L-17 -30Z',on?'#ff4f8b':'#a79fb8');laluan(c,'M0 -50L-5 -28L-10 0L-17 -30Z',on?'#ffb3d1':'#c9c3d6');c.restore()}

// Ikon SVG untuk DOM
const IK={
 berus:'<path class="g" style="--c:#8be0ff" d="M10 40l30-30 8 8-30 30q-6 4-10 0t2-8z"/><path class="g" style="--c:#fff" d="M34 8l8-6 16 16-6 8z"/>',
 sarapan:'<path class="g" style="--c:#ffd23f" d="M8 26h48q0 26-24 26T8 26z"/><path class="g" style="--c:#fff" d="M12 26q4-12 20-12t20 12z"/><path d="M24 9q-4-4 0-7M34 8q-4-4 0-7"/>',
 belajar:'<rect class="g" style="--c:#18b36b" x="6" y="8" width="52" height="36" rx="4"/><path d="M16 20h14M16 30h24M20 44l-5 12M44 44l5 12" stroke="#fff"/><path d="M20 44l-5 12M44 44l5 12"/>',
 rehat:'<path class="g" style="--c:#ff9f1c" d="M10 24q2-16 22-16t22 16z"/><path class="g" style="--c:#45c24c" d="M8 24h48l-6 8-8-4-8 5-8-5-8 4z"/><path class="g" style="--c:#ff9f1c" d="M10 38h44q0 12-10 12H20q-10 0-10-12z"/>',
 bola:'<circle class="g" style="--c:#fff" cx="32" cy="32" r="24"/><path style="fill:#2b1747" d="M32 22l10 7-4 12H26l-4-12z"/><path d="M32 22V8M42 29l13-4M38 41l8 11M26 41l-8 11M22 29L9 25"/>',
 sapu:'<path d="M44 6L28 34"/><path class="g" style="--c:#ffd23f" d="M20 30l18 10-6 18Q16 58 8 48z"/><path d="M18 42l-3 8M27 46l-3 10"/>',
 makan:'<ellipse class="g" style="--c:#fff" cx="32" cy="36" rx="26" ry="16"/><path class="g" style="--c:#fff7e0" d="M18 36q2-14 14-14t14 14q-14 6-28 0z"/><circle class="g" style="--c:#ff7a59" cx="44" cy="40" r="5"/><path d="M20 44q4 3 9 3" stroke="#18b36b" stroke-width="5"/>',
 katil:'<path class="g" style="--c:#7c5cff" d="M6 34h52v16H6z"/><path class="g" style="--c:#fff" d="M10 24h16v10H10z"/><path d="M6 18v40M58 34v24"/><path class="g" style="--c:#ffd23f" d="M48 4a12 12 0 1 0 10 16A10 10 0 0 1 48 4z"/>',
 buku:'<path class="g" style="--c:#fff" d="M32 16Q20 8 6 12v38q14-4 26 4 12-8 26-4V12Q44 8 32 16z"/><path d="M32 16v38M13 22q7-1 12 2M13 31q7-1 12 2M39 24q5-3 12-2M39 33q5-3 12-2"/>',
 bunyi:'<path class="g" style="--c:#fff" d="M8 24h12L36 10v44L20 40H8z"/><path d="M44 22q8 10 0 20M50 14q14 18 0 36"/>',
 senyap:'<path class="g" style="--c:#fff" d="M8 24h12L36 10v44L20 40H8z"/><path d="M44 24l14 16M58 24L44 40"/>',
 matahari:'<path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M12 52l6-6"/><circle class="g" style="--c:#ffd23f" cx="32" cy="32" r="13"/>',
 sekolah:'<path class="g" style="--c:#fff3d6" d="M6 30h52v26H6z"/><path class="g" style="--c:#ff5d73" d="M2 32L32 10l30 22z"/><path class="g" style="--c:#8a4b2a" d="M26 42h12v14H26z"/><path d="M32 10V2h10v6H32"/>',
 petang:'<path class="g" style="--c:#ff9f1c" d="M14 42a18 18 0 0 1 36 0z"/><path d="M4 42h56M14 52h36M32 10v6M10 20l5 5M54 20l-5 5"/>',
 bulan:'<path class="g" style="--c:#ffd23f" d="M38 6a26 26 0 1 0 20 36A22 22 0 0 1 38 6z"/><path class="g" style="--c:#fff" d="M48 12l2 5 5 1-4 4 1 5-4-3-5 3 1-5-4-4 6-1z"/>'
};
const BENTUK=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,b=a+Math.PI/5,p=q=>(32+26*Math.cos(q)).toFixed(1)+' '+(32+26*Math.sin(q)).toFixed(1);return(i?'':'M'+p(a))+'A9.5 9.5 0 0 1 '+p(b)}).join('')+'Z';
const ikon=n=>`<svg class="ik" viewBox="0 0 64 64" aria-hidden="true">${IK[n]}</svg>`;
function lencanaSVG(i,on){const w=on?KD.misi[i].warna:'#cfc8dc',d=['<path d="M32 46C14 34 18 20 26 20q5 0 6 6 1-6 6-6c8 0 12 14-6 26z" fill="#fff"/>','<path d="M32 17l14 5v10q0 11-14 17-14-6-14-17V22z" fill="#fff"/><path d="M25 32l5 5 9-10" fill="none"/>','<path d="M32 15l10 12-6 21h-8l-6-21z" fill="#fff"/><path d="M22 27h20"/>','<circle cx="32" cy="32" r="15" fill="#fff"/><path d="M32 23v9l7 4" fill="none"/>','<circle cx="32" cy="32" r="15" fill="#fff"/><circle cx="32" cy="32" r="6" fill="#ffd23f"/><path d="M32 32l16-16" fill="none"/>',[0,1,2,3,4].map(k=>`<ellipse cx="32" cy="22" rx="7" ry="9" fill="${on?'#ff3048':'#fff'}" transform="rotate(${k*72} 32 32)"/>`).join('')+'<circle cx="32" cy="32" r="4" fill="#ffd23f"/>'][i];
 return `<svg class="lc${on?' on':''}" viewBox="0 0 64 64" role="img" aria-label="${KD.misi[i].lencana}${on?'':' (belum dapat)'}"><path d="${BENTUK}" fill="${w}"/>${d}</svg>`}
