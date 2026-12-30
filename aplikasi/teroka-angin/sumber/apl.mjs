// Teks, lapisan dan soalan "Misteri Cuaca: Jom Teroka Angin dan Capan Cuaca". Masa datang daripada jadual.json.
import {kilau,segmen} from '../../enjin/lapis.mjs';
export default (J,KP)=>{const B=J.babak,K=J.klip,V=segmen(J),m=Object.fromEntries(J.video.map(q=>[q[0],q[1]])),z=Object.fromEntries(J.video.map(q=>[q[0],q[2]]));
const pil=(t,w,s='')=>`<span class="pil pop" style="background:${w};${s}">${t}</span>`,atas=(t,s=7)=>`<div class="tajuk jatuh" style="top:.16em;font-size:${s}em">${t}</div>`,kt=(i,re)=>K[i].kata.find(q=>re.test(q[0]))[1],di=(s,h)=>`<div style="position:absolute;${s}">${h}</div>`,tgh=(s,h)=>`<div class="tengah" style="${s}">${h}</div>`;
const HJ='#1f9d57',BR='#1f86d8',MR='#d92546',JG='#e06a00',UG='#7a45c4',p0=m.perhati;
const langkah=(n,t,a,top)=>[a,B.x3-.05,`<div class="arahL naik" style="top:${top}em;width:38em"><b>${n}</b><span>${t}</span></div>`,{kekal:1}];
const bahan=(id,t,h,w)=>V(id,'',{sari:{[{pelangi:'s3',kapas:'s4',titis:'s5'}[id]]:t},lapis:[[m[id]+.3,z[id],tgh('top:1.1em',pil(h,w,'font-size:4em'))]]});
return{muka:`<div class="tajuk" style="top:.12em;font-size:10.5em">MISTERI CUACA</div><div class="tengah" style="top:14.2em"><span class="pil" style="font-size:3.1em;background:#1f86d8">Jom Teroka Angin dan Capan Cuaca</span></div><div style="position:absolute;left:2em;bottom:1.6em"><span class="pil" style="font-size:1.9em;background:#d92546">ALAM DAN MANUSIA</span><br><i style="display:block;height:.7em"></i><span class="pil" style="font-size:1.9em;background:#1f9d57">Transisi Tahun 1</span></div><div style="position:absolute;right:2em;bottom:1.6em;text-align:right"><span class="pil" style="font-size:1.9em;background:#e06a00">Dunia di Sekeliling Saya</span><br><i style="display:block;height:.7em"></i><span class="pil" style="font-size:1.9em">#CikguSyazone</span></div>`,
tajuk:'Misteri Cuaca: Jom Teroka Angin dan Capan Cuaca',jenama:'#CikguSyazone',ringkas:'Video animasi 3D interaktif Alam dan Manusia, Transisi Tahun 1, tema Dunia di Sekeliling Saya: teroka angin, eksperimen mini, capan cuaca dan kuiz bergambar.',
moto:['BELAJAR SAMBIL BERMAIN,','DUNIA LEBIH MENARIK!'],
teks:J.teks,klip:Object.fromEntries(J.video.map(([i,a,b])=>[i,+(b-a).toFixed(2)])),
// 30 saat memerhati: [mula, teks, warna]
perhati:[[0,'DAUN BERGERAK',HJ],[6,'RAMBUT DAN PAKAIAN DITIUP ANGIN',UG],[12,'RANTING POKOK BERGOYANG',JG],[18,'ANGIN BERTIUP PERLAHAN',BR],[24,'ANGIN BERTIUP KUAT',MR]],
// empat soalan guru: gelung = latar semasa murid berfikir
tanya:[{t:'Apakah yang kamu perhatikan?',g:'fikir'},{t:'Bagaimanakah kamu tahu ada angin?',g:'fikir'},{t:'Apakah yang kamu rasa apabila angin bertiup perlahan?',g:'lembut'},{t:'Bagaimanakah pula apabila angin bertiup kuat?',g:'kuat'}],
nota:['Angin tidak dapat dilihat tetapi dapat dirasai melalui kulit.','Kita dapat mengesan kehadiran angin menggunakan deria.'],
alat:[['CAP JARI','jari','a1'],['KAPAS','kapas','a2'],['CAP TANGAN','tangan','a3']],
// s = suara soalan, p = suara pilihan, r = pujian dan jawapan, j = jawapan (0 atau 1), bj = latar selepas betul
soalan:[
{s:'q1',v:'p1',r:'r1',h:'Bolehkah kita melihat angin?',p:[['Ya','ya'],['Tidak','tidak']],j:1,bg:'fikir',puji:'Syabas!',u:'Angin tidak dapat dilihat.'},
{s:'q2',v:'p2',r:'r2',h:'Bagaimanakah kita dapat merasai angin?',p:[['Melalui kulit','kulit'],['Melalui mata','mata']],j:0,bg:'fikir',puji:'Hebat!',u:'Kita merasai angin melalui kulit.'},
{s:'q3',v:'p3',r:'r3',h:'Apakah yang boleh bergerak apabila angin bertiup?',p:[['Daun pokok','daun'],['Batu besar','batu']],j:0,bg:'fikir',puji:'Bagus!',u:'Daun pokok bergerak apabila angin bertiup.'}],
seg:[
V('buka','',{sari:{b1:['Hai adik-adik!','Hari ini kita akan menjadi saintis cilik.'],b2:'Jom kita teroka satu misteri alam!',b3:'Bolehkah kita melihat angin?'},lapis:[
 [.4,B.b1-.1,`${kilau(12,3,[5,3,95,40])}<div class="tajuk jatuh" style="top:.14em;font-size:10.5em">MISTERI CUACA</div>${tgh('top:13.6em',pil('Jom Teroka Angin dan Capan Cuaca',BR,'--l:.7s;font-size:3.4em'))}`],
 [K.b1.mula-.1,K.b1.tamat+.3,di('left:2em;top:1.8em',pil('Cikgu Syazone',MR,'font-size:2.7em'))],[kt('b1',/saintis/i)-.1,B.b2,di('right:2em;top:1.8em',pil('SAINTIS CILIK',HJ,'font-size:3em'))],
 [K.b3.tamat+.35,z.buka,`${kilau(8,8,[6,3,94,26])}${atas('Bolehkah kita melihat angin?',5.8)}`]]}),
V('luar','',{sari:{l1:'Aktiviti 1. Jom teroka!',l2:['Berdiri diam selama 30 saat.','Perhatikan keadaan di sekeliling kamu.']},lapis:[[K.l1.mula-.2,B.l2-.05,`${kilau(8,5,[8,3,92,30])}<div class="tajuk jatuh" style="top:.14em;font-size:8.4em">JOM TEROKA!</div>${di('left:2em;top:1.8em',pil('Aktiviti 1',MR,'font-size:2.7em'))}`],[B.l2+.15,z.luar,tgh('top:1.3em',pil('Berdiri diam selama 30 saat',MR,'font-size:4em')),{kekal:1}]]}),
V('perhati','',{}),
...[['Apakah yang kamu perhatikan?','Daun dan ranting pokok bergerak!'],['Bagaimanakah kamu tahu ada angin?',['Angin menyentuh kulit saya.','Baju saya pun bergerak!']],['Apakah yang kamu rasa apabila angin bertiup perlahan?','Lembut dan nyaman.'],['Bagaimanakah pula apabila angin bertiup kuat?','Wah, kuatnya! Tudung saya berkibar!']].flatMap(([t,j],i)=>[V('T'+(i+1),'',{sari:{['t'+(i+1)]:t}}),V('J'+(i+1),'',{sari:{['j'+(i+1)]:j}})]),
V('eks','',{sari:{x1:'Eksperimen mini! Rasa tiupan angin.',x2:'Basahkan satu jari, kemudian angkat tangan ke udara.',x3:['Angin tidak dapat dilihat,','tetapi kita boleh merasai tiupannya pada kulit.'],x4:'Jari yang basah terasa lebih sejuk!',x5:['Angin juga boleh menyebabkan','objek di sekeliling kita bergerak.']},lapis:[
 [K.x1.mula-.2,B.x2-.05,`${kilau(8,5,[8,3,92,30])}<div class="tajuk jatuh" style="top:.16em;font-size:7.4em">EKSPERIMEN MINI</div>${tgh('top:9.6em',pil('Rasa tiupan angin',BR,'--l:.4s;font-size:3.2em'))}`],
 langkah(1,'Basahkan satu jari.',kt('x2',/basahkan/i)-.2,2),langkah(2,'Angkat tangan ke udara.',kt('x2',/angkat/i)-.1,11),
 [kt('x3',/tidak/i)-.1,B.x4-.05,di('right:2.4em;top:2em',pil('TIDAK DAPAT DILIHAT',UG,'font-size:2.9em'))],[kt('x3',/merasai/i)-.1,B.x4-.05,di('right:2.4em;top:8em',pil('DAPAT DIRASAI MELALUI KULIT',HJ,'font-size:2.9em'))],
 [K.x4.mula-.1,B.x5-.05,tgh('top:1.4em',pil('Jari basah terasa lebih sejuk',BR,'font-size:3.6em'))],
 [kt('x5',/bergerak/i)-.2,z.eks,`${di('left:9em;top:1.8em',pil('DAUN BERGERAK',HJ,'font-size:3.2em'))}${di('right:9em;top:1.8em',pil('REBEN BERGERAK',MR,'--l:.5s;font-size:3.2em'))}`,{kekal:1}]]}),
V('seni','',{sari:{s1:['Aktiviti 2. Capan cuaca!','Jom hasilkan gambar cuaca.']},lapis:[[K.s1.mula-.2,z.seni,`${kilau(8,7,[8,3,92,30])}<div class="tajuk jatuh" style="top:.14em;font-size:8.4em">CAPAN CUACA</div>${di('left:2em;top:1.8em',pil('Aktiviti 2',MR,'font-size:2.7em'))}`]]}),
bahan('pelangi','Cap jari menghasilkan pelangi berwarna-warni.','CAP JARI &nbsp;➜&nbsp; PELANGI',MR),bahan('kapas','Kapas menghasilkan awan.','KAPAS &nbsp;➜&nbsp; AWAN',BR),bahan('titis','Cap tangan menghasilkan titisan hujan.','CAP TANGAN &nbsp;➜&nbsp; TITISAN HUJAN','#2a5fc4'),
V('cantum','',{sari:{s6:'Wah! Cantiknya gambar cuaca kita!'},lapis:[[B.s6+2.2,z.cantum,kilau(12,4,[18,10,82,70])]]}),
V('galeri','',{sari:{g1:['Inilah galeri mini kita.','Ceritakan hasil karya kamu!']},lapis:[[m.galeri+.3,z.galeri,`${kilau(8,9,[6,3,94,28])}<div class="tajuk jatuh" style="top:.12em;font-size:6.4em">GALERI MINI</div>`,{kekal:1}]]}),
V('kuizV','',{sari:{k1:'Masa untuk kuiz! Pilih gambar yang betul.'},lapis:[[K.k1.mula-.2,z.kuizV,`${kilau(8,9,[6,3,94,28])}<div class="tajuk jatuh" style="top:.14em;font-size:8.4em">MASA KUIZ!</div>`]]}),
V('tutup','',{sari:{z1:'Tahniah, saintis cilik!',z2:['Hari ini kita telah belajar bahawa angin','tidak dapat dilihat tetapi boleh dirasai melalui kulit.'],z3:['Kita juga telah menghasilkan','karya seni cuaca yang kreatif!']},lapis:[
 [K.z1.mula-.2,B.z2-.05,atas('TAHNIAH, SAINTIS CILIK!',6.6)],[kt('z2',/tidak/i)-.1,B.z3-.05,di('left:2.4em;top:1.8em',pil('TIDAK DAPAT DILIHAT',UG,'font-size:3em'))],[kt('z2',/dirasai/i)-.1,B.z3-.05,di('right:2.4em;top:1.8em',pil('DAPAT DIRASAI MELALUI KULIT',HJ,'font-size:3em'))],
 [K.z4.mula-.15,z.tutup+9,`${kilau(14,5,[3,3,97,40])}<div class="tajuk pop" style="top:.16em;font-size:6.6em;line-height:1.08">BELAJAR SAMBIL BERMAIN,<br>DUNIA LEBIH MENARIK!</div>`,{kekal:1}],
 [K.z4.tamat+.4,z.tutup+9,`<div class="tengah" style="bottom:1.6em">${pil('CIKGU SYAZONE',MR,'font-size:2.5em')} ${pil('#CikguSyazone','#5b3fb8','--l:.3s;font-size:2.5em;margin-left:.5em')}</div>`,{kekal:1}]]})]}};
