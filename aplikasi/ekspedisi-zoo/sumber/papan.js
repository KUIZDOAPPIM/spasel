/* Dikongsi oleh aplikasi interaktif dan versi MP4: gambar potongan haiwan, nama, lencana nombor dan persamaan jumlah. */
(g=>{const G=g.GAMBAR,SUSUN=['si','zi','ga','mo','it','an','ze'],NAMA={si:'SINGA',zi:'ZIRAFAH',ga:'GAJAH',mo:'MONYET',it:'ITIK PUTIH',an:'ANAK ITIK KUNING',ze:'ZEBRA'},BIL={si:3,zi:3,ga:4,mo:5,it:5,an:6,ze:6},ANG=['SIFAR','SATU','DUA','TIGA','EMPAT','LIMA','ENAM'],WN=['#5b6472','#e8343c','#2374e1','#1f9d57','#e0700f','#8a45c4','#d92f86'],WK={si:'#e8343c',zi:'#e0700f',ga:'#2374e1',mo:'#8a45c4',it:'#1f9d57',an:'#d92f86',ze:'#0f8a9d'};
// gambar dimuatkan ke dalam kotak W x H (em); nisbah asal dikekalkan
const gb=(n,W,H,k='')=>{const[u,w,h]=G[n],s=Math.min(W/w,H/h);return`<img class="gb ${k}" src="${u}" alt="" draggable="false" style="width:${(w*s).toFixed(2)}em;height:${(h*s).toFixed(2)}em">`};
const TAPAK='<svg viewBox="0 0 24 24"><ellipse cx="12" cy="16.200" rx="5.200" ry="4.500"/><ellipse cx="4.600" cy="10.400" rx="2.200" ry="2.900" transform="rotate(-20 4.600 10.400)"/><ellipse cx="9.300" cy="6" rx="2.200" ry="3"/><ellipse cx="14.700" cy="6" rx="2.200" ry="3"/><ellipse cx="19.400" cy="10.400" rx="2.200" ry="2.900" transform="rotate(20 19.400 10.400)"/></svg>';
// lencana nombor di atas haiwan (kedudukan dalam peratus pentas)
const lencana=(T,n,k='')=>`<i class="lnc ${k}" style="left:${T[3]}%;top:${T[4]}%;background:${WN[n]}">${n}</i>`;
// persamaan jumlah: n jubin sudah kelihatan; jumlah berjalan ditunjukkan di hujung
const jumlah=(n,akhir=0)=>{let j=0;SUSUN.forEach((k,i)=>{if(i<n)j+=BIL[k]});return`<div class="jml">${SUSUN.map((k,i)=>`${i?`<u class="${i<n?'':'sorok'}">+</u>`:''}<span class="${i<n?'':'sorok'} ${i===n-1&&!akhir?'pop':''}" style="--w:${WK[k]}">${gb(k,6.6,5.2)}<b>${BIL[k]}</b></span>`).join('')}<u class="${n?'':'sorok'}">=</u><span class="hsl ${n?'':'sorok'} ${akhir?'pop':''}"><b>${j}</b></span></div>`};
const tirai=(k,w='#1d8a3f')=>`<div class="tirai ${k}" style="--w:${w}"><i>${TAPAK}</i></div>`;
g.PAPAN={gb,SUSUN,NAMA,BIL,ANG,WN,WK,TAPAK,lencana,jumlah,tirai}})(globalThis);
