/* Dikongsi oleh aplikasi interaktif dan versi MP4: gambar potongan haiwan dan makanan, nama dan warna. */
(g=>{const G=g.GAMBAR,HW=['ze','ha','ga','ar','ku','bu'],NM={ze:'Zebra',ha:'Harimau',ga:'Gajah',ar:'Arnab',ku:'Kura-kura',bu:'Burung'},WC={ze:'#3b3f52',ha:'#c9590a',ga:'#4a6fa5',ar:'#c2417e',ku:'#1d8a3f',bu:'#1f6fd0'},SK={ze:['ZE','BRA'],ha:['HA','RI','MAU'],ga:['GA','JAH'],ar:['AR','NAB'],ku:['KU','RA','KU','RA'],bu:['BU','RUNG']};
// gambar dimuatkan ke dalam kotak W x H (em); nisbah asal dikekalkan
const gb=(n,W,H,k='')=>{const[u,w,h]=G[n],s=Math.min(W/w,H/h);return`<img class="gb ${k}" src="${u}" alt="" draggable="false" style="width:${(w*s).toFixed(2)}em;height:${(h*s).toFixed(2)}em">`};
const TK={ze:'tze',ha:'tha',ga:'tga',ar:'ar',ku:'tku',bu:'bu'};   // pandangan sisi untuk bayang-bayang
const FD={ze:['rumput','Rumput'],ha:['daging','Daging'],ga:['buah','Daun dan buah-buahan'],ar:['sayur','Rumput dan sayur-sayuran'],ku:['tumbuh','Tumbuhan atau makanan lain mengikut jenisnya'],bu:['biji','Biji benih atau buah-buahan']};
g.PAPAN={gb,HW,NM,WC,SK,TK,FD}})(globalThis);
