/* Dikongsi oleh aplikasi interaktif, babak 3D dan versi MP4: haiwan, makanan, habitat, kad cerita dan lencana. */
(g=>{const T=g.TERAS;Object.assign(T.tema,{w:'#1f7a3c',ikon:T.IKON.bintang});
const HW=[['si','SINGA','#d9821b','daging',['padang']],['ga','GAJAH','#4a78a8','rumput dan daun',['hutan','padang']],['zi','ZIRAFAH','#c77a12','daun pokok',['padang']],['mo','MONYET','#8a5230','buah-buahan',['hutan']],['bu','BUAYA','#2f8a3a','ikan',['sungai']]],
MK={si:'DAGING',ga:'RUMPUT',zi:'DAUN POKOK',mo:'BUAH-BUAHAN',bu:'IKAN'},HB=[['hutan','HUTAN','#1f7a3c'],['sungai','SUNGAI','#1d74b8'],['padang','PADANG RUMPUT','#b0780f']],
CR=['Singa tidur di bawah pokok.','Tikus mengganggu singa.','Singa terperangkap dalam jaring.','Tikus menyelamatkan singa.'],
HT=[['#ff5a8a','merah jambu'],['#e8343c','merah'],['#8a4fe0','ungu'],['#ff8a1f','jingga']],
hati=(c,x,y,s)=>{c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.5,y-s*.05,x-s*.85,y-s*1.05,x,y-s*.35);c.bezierCurveTo(x+s*.85,y-s*1.05,x+s*1.5,y-s*.05,x,y+s*.9);c.closePath()};
// teks melengkung: a0 sudut tengah, atas=1 mengikut lengkung atas
const lengkung=(c,t,r,atas,px,mx,fnt='800')=>{c.font=`${fnt} ${px}px Baloo`;let L=[...t].map(q=>c.measureText(q).width+px*.05),w=L.reduce((a,b)=>a+b,0),k=w/r;if(k>mx){px*=mx/k;c.font=`${fnt} ${px}px Baloo`;L=[...t].map(q=>c.measureText(q).width+px*.05);w=L.reduce((a,b)=>a+b,0);k=w/r}let a=-k/2;c.textAlign='center';c.textBaseline='middle';[...t].forEach((q,i)=>{const e=a+L[i]/r/2;a+=L[i]/r;c.save();if(atas){c.rotate(e);c.translate(0,-r)}else{c.rotate(-e);c.translate(0,r)}c.fillText(q,0,px*.06);c.restore()});return px};
/* o: im = [singa, zirafah, gajah] atau satu haiwan; nama; warna hati */
const lukisLencana=(c,w,o={})=>{const u=w/1024,im=o.im||[];c.clearRect(0,0,w,w);c.save();c.translate(w/2,w/2);c.scale(u,u);
 const g0=c.createRadialGradient(0,-120,60,0,0,512);g0.addColorStop(0,'#3fbf5c');g0.addColorStop(1,'#17803a');c.fillStyle=g0;c.beginPath();c.arc(0,0,510,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=12;c.beginPath();c.arc(0,0,484,0,7);c.stroke();
 c.fillStyle='#fffef6';c.beginPath();c.arc(0,0,338,0,7);c.fill();c.save();c.beginPath();c.arc(0,0,338,0,7);c.clip();c.fillStyle='#d8f2ff';c.fillRect(-400,-400,800,560);c.fillStyle='#8fd35f';c.beginPath();c.ellipse(0,330,520,210,0,0,7);c.fill();c.fillStyle='#74bf49';c.beginPath();c.ellipse(-160,390,420,190,0,0,7);c.fill();
 const D=(m,x,y,h)=>{if(!m)return;const q=m.naturalWidth/m.naturalHeight;let H=h,W=h*q;if(W>h*1.12){W=h*1.12;H=W/q}c.drawImage(m,x-W/2,y-H/2,W,H)};
 if(im.length>1){D(im[1],0,-158,300);D(im[0],-150,40,300);D(im[2],158,44,290)}else D(im[0],0,-60,390);c.restore();
 c.strokeStyle='#ffd34a';c.lineWidth=16;c.beginPath();c.arc(0,0,340,0,7);c.stroke();
 const wr=o.warna||HT[0][0];c.shadowColor='rgba(60,10,30,.35)';c.shadowBlur=18;c.shadowOffsetY=8;hati(c,0,236,96);c.fillStyle='#fff';c.fill();c.shadowColor='transparent';hati(c,0,236,80);c.fillStyle=wr;c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-34,206,17,12,-.6,0,7);c.fill();if(im.length<2)for(const[x,y,s]of[[-272,60,28],[272,60,28],[-222,176,24],[222,176,24]]){hati(c,x,y,s);c.fillStyle=wr;c.fill()}
 c.fillStyle='#fff';lengkung(c,'SAYA SAYANG HAIWAN LIAR',410,1,92,2.86*1.22);c.fillStyle='#fff';if(o.nama)lengkung(c,o.nama.toLocaleUpperCase('ms'),412,0,84,1.75);else lengkung(c,'SAHABAT ALAM',412,0,78,1.75);
 c.fillStyle='#ffe24a';for(const s of[-1,1]){c.save();c.rotate(s*(o.nama===''||!o.nama?1.98:1.98));c.translate(0,-411);c.beginPath();for(let i=0;i<10;i++){const r=i%2?13:30,a=i*Math.PI/5-Math.PI/2;c.lineTo(r*Math.cos(a),r*Math.sin(a))}c.closePath();c.fill();c.restore()}
 c.restore()};
g.PAPAN={HW,MK,HB,CR,HT,lukisLencana,lengkung}})(globalThis);
