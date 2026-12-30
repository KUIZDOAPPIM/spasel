import {readFileSync} from 'fs';import {kilau,segmen} from '../../enjin/lapis.mjs';
export default (J,KP)=>{const B=J.babak,K=J.klip,V=segmen(J),z=Object.fromEntries(J.video.map(q=>[q[0],q[2]])),BC=JSON.parse(readFileSync(new URL('./baca.json',import.meta.url)));
const KATA=['telur','mentega','gula','esen vanila','tepung gandum','belon','topeng','kek','troli','kaunter'];
const AYAT=['Encik Jamil membawa anak-anaknya ke Kedai Kek Aneka.','Mereka hendak membeli bahan untuk membuat kek.','Hana dan kakaknya mencari telur, mentega, gula, esen vanila dan tepung gandum.','Mereka juga membeli belon dan topeng.','Kesemua barang itu dimasukkan ke dalam troli.','Kemudian, mereka ke kaunter untuk membuat bayaran.'];
const pil=(t,w,s='')=>`<span class="pil pop" style="background:${w};${s}">${t}</span>`,atas=(t,s=7)=>`<div class="tajuk jatuh" style="top:.16em;font-size:${s}em">${t}</div>`;
const mula=(i,w)=>K[i].kata.find(q=>q[0].toLowerCase()===w)[1];
// kad gambar muncul apabila perkataannya disebut di dalam cerita: [perkataan pertama, nombor gambar]
const kad=(i,L,akhir)=>L.map(([w,n],k)=>[mula(i,w)-.1,akhir,`<div class="kadG pop n${L.length} k${k}n${L.length}" style="--k:${k};--n:${L.length}"><img src="media/gambar/o${n}.jpg" alt=""><b>${KATA[n-1]}</b></div>`,{kekal:1}]);
const cerita=(i,L)=>V('a'+i,i===1?'Babak 3: Jom membaca cerita!':'',{lapis:kad('a'+i,L,z['a'+i])});
return{muka:`<div class="tajuk" style="top:.14em;font-size:8.6em">MEMBELI BAHAN KEK</div><div style="position:absolute;left:0;right:0;top:11em;text-align:center"><span class="pil" style="font-size:2.5em;background:#d92546">BAHASA MELAYU TAHUN 2</span></div><div style="position:absolute;left:2em;bottom:1.6em"><span class="pil" style="font-size:1.9em;background:#1f9d57">Kemahiran Membaca</span></div><div style="position:absolute;right:2em;bottom:1.6em"><span class="pil" style="font-size:1.9em">#CikguSyazone</span></div>`,
tajuk:'Membeli Bahan Kek: BM Tahun 2',jenama:'#CikguSyazone',ringkas:'Aplikasi PdPC interaktif Bahasa Melayu Tahun 2 KSSR, tema Kekeluargaan, kemahiran membaca: membaca perkataan dan ayat dengan sebutan yang betul dan intonasi yang sesuai.',
kata:KATA,ayat:AYAT,baca:{suku:BC.suku,sukuKata:BC.sukuKata,a:BC.a,d:BC.d,p:BC.p},teks:BC.teks,klip:Object.fromEntries(J.video.map(([i,a,b])=>[i,+(b-a).toFixed(2)])),
// s = suara soalan, j = jawapan (0-2), bg = latar, bj = latar selepas betul, sj = suara jawapan
soalan:[
{s:'q1',h:'Apakah nama objek ini?',p:['Gula','Telur','Mentega'],j:1,bg:'o1',bj:'o1',sj:'n1'},
{s:'q2',h:'Apakah objek yang digunakan untuk membawa barang?',p:['Troli','Kek','Belon'],j:0,bg:'fikir',bj:'o9',sj:'n9'},
{s:'q3',h:'Di manakah keluarga membuat bayaran?',p:['Rak kek','Kaunter','Pintu'],j:1,bg:'fikir',bj:'o10',sj:'n10'},
{s:'q4',h:'Apakah bahan untuk membuat kek?',p:['Tepung gandum','Topeng','Belon'],j:0,bg:'fikir',bj:'o5',sj:'n5'},
{s:'q5',h:'Apakah yang dibeli oleh keluarga selain bahan membuat kek?',p:['Kasut dan baju','Belon dan topeng','Buku dan pensel'],j:1,bg:'fikir',bj:'a4',sj:'j5'}],
seg:[
V('buka','Babak 1: Jom ke kedai kek!',{sari:{b1:['Encik Jamil: Hari ini kita akan pergi ke Kedai Kek Aneka','untuk membeli bahan membuat kek!'],b2:'Hana: Wah! Seronoknya! Saya suka makan kek!'},lapis:[[.2,B.b1+.95,`<div style="position:absolute;left:2em;top:1.8em">${pil('Jom ke kedai kek!','#d92546','font-size:2.7em')}</div>`],[B.b3+.3,z.buka,`${kilau(10,3,[5,3,95,40])}<div class="tajuk jatuh" style="top:.16em;font-size:8.6em">MEMBELI BAHAN KEK</div><div class="tengah" style="top:11.4em">${pil('BAHASA MELAYU TAHUN 2','#d92546','--l:.9s;font-size:2.9em')}</div>`]]}),
V('kenal','Babak 2: Kenali perkataan',{sari:{k1:'Selamat datang ke Kedai Kek Aneka!',k2:'Mari kenali perkataan.'},lapis:[[B.k2+.2,z.kenal,`${kilau(8,5,[8,3,92,30])}${atas('Kenali perkataan')}`]]}),
V('masuk','',{sari:{r1:'Jom membaca cerita!'},lapis:[[K.r1.mula-.2,z.masuk,atas('Jom membaca cerita!')]]}),
cerita(1,[]),cerita(2,[['kek',8]]),cerita(3,[['telur',1],['mentega',2],['gula',3],['esen',4],['tepung',5]]),cerita(4,[['belon',6],['topeng',7]]),cerita(5,[['troli',9]]),cerita(6,[['kaunter',10]]),
V('latih','Babak 4: Latihan membaca',{sari:{l0:'Jom kita membaca bersama-sama!'},lapis:[[K.l0.mula-.2,z.latih,atas('Latihan membaca')]]}),
V('teka','Babak 5: Teka perkataan',{sari:{t1:'Jom main teka perkataan!'},lapis:[[K.t1.mula-.2,z.teka,`${kilau(8,7,[6,3,94,28])}${atas('TEKA PERKATAAN')}`]]}),
V('cabar','Babak 6: Cabaran pembaca cilik',{sari:{c1:'Cabaran pembaca cilik! Baca dengan kuat dan jelas.'},lapis:[[K.c1.mula-.2,z.cabar,`${kilau(8,9,[6,3,94,28])}${atas('CABARAN PEMBACA CILIK',6.4)}`]]}),
V('tutup','Babak 7: Penutup',{sari:{z1:['Syabas! Kamu telah berjaya belajar membaca','perkataan dan ayat dengan sebutan yang betul.'],z2:'Teruskan membaca setiap hari!'},lapis:[[B.z2+.3,B.z3-.1,atas('Teruskan membaca<br>setiap hari!',5.6)],[K.z3.mula-.15,z.tutup+9,`${kilau(12,5,[3,3,97,34])}<div class="tajuk pop" style="top:.14em;font-size:7.4em">TAHNIAH, PEMBACA CILIK!</div><div class="tengah" style="top:9.7em">${pil('BAHASA MELAYU TAHUN 2','#1f9d57','--l:.5s;font-size:2.7em')}</div>`,{kekal:1}],[K.z3.tamat+.4,z.tutup+9,`<div class="tengah jenamaT" style="bottom:2em">${pil('CIKGU SYAZONE','#d92546','font-size:2.6em')} ${pil('#CikguSyazone','#5b3fb8','--l:.3s;font-size:2.6em')}</div>`,{kekal:1}]]})]}};
