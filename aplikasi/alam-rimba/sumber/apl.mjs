// Teks, lapisan dan soalan "Misteri Alam Rimba". Masa datang daripada jadual.json.
import {kilau,segmen} from '../../enjin/lapis.mjs';
export default J=>{const B=J.babak,K=J.klip,V=segmen(J),m=Object.fromEntries(J.video.map(q=>[q[0],q[1]])),z=Object.fromEntries(J.video.map(q=>[q[0],q[2]]));
const pil=(t,w,s='')=>`<span class="pil pop" style="background:${w};${s}">${t}</span>`,kt=(i,re)=>K[i].kata.find(q=>re.test(q[0]))[1],di=(s,h)=>`<div style="position:absolute;${s}">${h}</div>`,tgh=(s,h)=>`<div class="tengah" style="${s}">${h}</div>`,tajuk=(t,s,top='.14em')=>`<div class="tajuk jatuh" style="top:${top};font-size:${s}em">${t}</div>`;
const HJ='#1f8a4c',BR='#1f78c8',MR='#d92546',JG='#d95f00',UG='#7a45c4';
// tetingkap tanpa muzik untuk bunyi haiwan sebenar: [mula, tamat] mutlak
const dgr=(id,L)=>({cakap:[...Object.values(K).filter(k=>k.mula>=m[id]&&k.mula<z[id]).map(k=>[k.mula,k.tamat]),...L].map(q=>q.map(x=>+(x-m[id]).toFixed(3))).sort((a,b)=>a[0]-b[0])});
const kaki=(n,id,nama,sari,w)=>V('K'+n,'',{sari:{['a'+n]:sari},lapis:[[m['K'+n]+.2,kt('a'+n,new RegExp('^'+id,'i'))-.35,`${kilau(6,n,[20,14,80,80])}${tajuk('SIAPAKAH PEMILIKNYA?',5.6)}`],[kt('a'+n,new RegExp('^'+id,'i')),z['K'+n],di('left:2em;top:1.8em',pil(nama,w,'font-size:4.4em')),{kekal:1}]]});
const langkah=(n,t,x='',o={})=>V('L'+n,'',{sari:{['g'+n]:null},...o,lapis:[[m['L'+n]+.25,z['L'+n],`<div class="arahL naik"><b>${n}</b><span>${t}</span></div>`,{kekal:1}],...(x?[[m['L'+n]+1.2,z['L'+n],x,{kekal:1}]]:[])]});
const nama3={beruang:'Beruang',kambing:'Kambing',ayam:'Ayam',itik:'Itik',kuda:'Kuda',kucing:'Kucing',arnab:'Arnab',burung:'Burung'};
return{muka:`<div class="tajuk" style="top:.12em;font-size:9em">MISTERI ALAM RIMBA</div><div class="tengah" style="top:10.6em"><span class="pil" style="font-size:3em;background:${HJ}">Tapak Kakiku &nbsp;•&nbsp; Kok, Kok, Kok</span></div><div style="position:absolute;left:2em;bottom:1.6em"><span class="pil" style="font-size:1.9em;background:${MR}">ALAM DAN MANUSIA</span><br><i style="display:block;height:.7em"></i><span class="pil" style="font-size:1.9em;background:${BR}">Transisi Tahun Satu</span></div><div style="position:absolute;right:2em;bottom:1.6em;text-align:right"><span class="pil" style="font-size:1.9em;background:${JG}">Dunia di Sekeliling Saya</span><br><i style="display:block;height:.7em"></i><span class="pil" style="font-size:1.9em">Cikgu Syazone</span></div>`,
tajuk:'Misteri Alam Rimba',jenama:'Cikgu Syazone',ringkas:'Video animasi 3D interaktif Alam dan Manusia, Transisi Tahun Satu, tema Dunia di Sekeliling Saya: teka tapak kaki haiwan, tiru pergerakan, eksperimen bunyi ayam dan kuiz bergambar.',
moto:'BELAJAR • BERMAIN • MENEROKA',teks:J.teks,klip:Object.fromEntries(J.video.map(([i,a,b])=>[i,+(b-a).toFixed(2)])),
// permainan teka tapak kaki: t = pemilik, p = pilihan
teka:[['itik',['kuda','itik','kucing']],['beruang',['beruang','arnab','ayam']],['kuda',['kambing','itik','kuda']],['ayam',['beruang','ayam','itik']],['kambing',['kuda','arnab','kambing']]].map(([t,p])=>({t,p:p.map(q=>[nama3[q],q]),j:p.indexOf(t),n:nama3[t]})),
haiwan:['beruang','kambing','ayam','itik','kuda'].map(q=>[q,nama3[q]]),
tiru:[['Jalan seperti ayam','r1'],['Jalan seperti itik','r2'],['Lompat seperti arnab','r3'],['Kepakkan tangan seperti burung','r4']],
bunyi:[['Ayam jantan','jantan','jantan','berkokok'],['Ayam betina','ayam','ayam','kok-kok'],['Anak ayam','anak','anak','ciap-ciap']],
langkah:['Tebuk dasar cawan kertas. Masukkan benang.','Ikat hujung benang pada klip kertas.','Lembapkan span nipis.','Kepitkan span pada benang.','Sentapkan span ke bawah.'],
nota:'Ulangi dengan pelbagai jenis benang, saiz cawan dan cara sentapan.',
// s = suara soalan, v = suara pilihan, r = pujian dan jawapan, j = jawapan
soalan:[
{s:'q1',v:'p1',r:'s1',h:'Apakah yang membantu kita mengenali haiwan melalui kesan di tanah?',p:[['Tapak kaki','tapak_kambing'],['Daun','daun'],['Bunga','bunga']],j:0,puji:'HEBAT!',u:'Tapak kaki membantu kita mengenali haiwan.'},
{s:'q2',v:'p2',r:'s2',h:'Haiwan manakah yang mempunyai tapak kaki berselaput?',p:[['Itik','itik'],['Kucing','kucing'],['Kuda','kuda']],j:0,puji:'SYABAS!',u:'Itik mempunyai tapak kaki berselaput.'},
{s:'q3',v:'p3',r:'s3',h:'Apakah bunyi ayam jantan?',p:[['Mengiau','kucing'],['Berkokok','jantan'],['Menggonggong','anjing']],j:1,puji:'BAGUS!',u:'Ayam jantan berkokok.'},
{s:'q4',v:'p4',r:'s4',h:'Apakah bahan yang digunakan untuk menghasilkan bunyi ayam?',p:[['Cawan kertas dan benang','cawan'],['Batu dan daun','batu'],['Pensel dan buku','buku']],j:0,puji:'TAHNIAH!',u:'Cawan kertas dan benang.'}],
seg:[
V('buka','',{...dgr('buka',[[B.b1-2.75,B.b1-.7]]),sari:{b1:['Hai adik-adik!','Selamat datang ke Misteri Alam Rimba!'],b2:'Hari ini kita akan menjadi penyiasat cilik.',b3:['Kita akan mencari siapakah','pemilik tapak kaki misteri ini!'],b4:'Eh, tapak kaki siapakah ini?'},lapis:[
 [.4,B.b1-.1,`${kilau(12,3,[5,3,95,40])}${tajuk('MISTERI ALAM RIMBA',9,'.12em')}`],[K.b1.mula-.1,B.b2-.05,di('left:2em;top:1.8em',pil('Cikgu Syazone',MR,'font-size:2.7em'))],
 [kt('b2',/penyiasat/i)-.1,B.b3,`${tgh('top:1.1em',pil('PENYIASAT CILIK',UG,'font-size:4em'))}`],
 [B.b4+.2,K.b4.tamat+.05,di('left:2em;top:1.8em',pil('Danish',HJ,'font-size:2.7em'))+di('right:2em;top:1.8em',pil('Alya','#c23a76','--l:.2s;font-size:2.7em'))]]}),
V('tapak','',{sari:{t1:null,t2:['Adik-adik, setiap haiwan mempunyai','bentuk tapak kaki yang berbeza!']},lapis:[[K.t1.mula-.2,B.t2-.05,`${kilau(8,5,[8,3,92,30])}${tajuk('TAPAK KAKIKU',8.4,'5.25em')}${di('left:2em;top:1.8em',pil('Aktiviti 1',MR,'font-size:2.7em'))}`]]}),
kaki(1,'beruang','BERUANG',['Ini tapak kaki beruang.','Ada lima jari dan cakar yang tajam.'],'#8a5228'),kaki(2,'kambing','KAMBING',['Ini tapak kaki kambing.','Kukunya terbelah dua.'],HJ),kaki(3,'ayam','AYAM',['Ini tapak kaki ayam.','Ayam ialah sejenis burung.','Jarinya kurus dan panjang.'],MR),kaki(4,'itik','ITIK',['Ini tapak kaki itik.','Jarinya berselaput.'],JG),kaki(5,'kuda','KUDA',['Ini tapak kaki kuda.','Kukunya bulat dan tidak terbelah.'],UG),
V('kenal','',{sari:{t3:'Tapak kaki membantu kita mengenali haiwan.'}}),
V('tekaV','',{sari:{t4:null},lapis:[[K.t4.mula-.25,z.tekaV,`${kilau(10,9,[6,3,94,30])}${tajuk('TEKA TAPAK KAKI!',8)}`]]}),
V('haiwan','',{sari:{h0:'Jom tiru pergerakan haiwan!',h1:'Ayam berjalan terkedek-kedek.',h2:'Itik berjalan sambil menghayunkan badan.',h3:'Kucing berjalan perlahan.',h4:'Kuda berlari dan melompat.',h5:'Burung mengepakkan sayap.'},lapis:[['h1','AYAM',MR],['h2','ITIK',JG],['h3','KUCING','#c23a76'],['h4','KUDA',UG],['h5','BURUNG',BR]].map(([k,n,w],i)=>[B[k]+.15,i<4?B['h'+(i+2)]-.05:z.haiwan,di('left:2em;top:1.6em',pil(n,w,'font-size:4em'))])}),
V('bangun','',{sari:{m1:['Sekarang, semua murid bangun!','Mari kita tiru pergerakan haiwan!']},lapis:[[kt('m1',/bangun/i)-.2,z.bangun,tajuk('SEMUA MURID BANGUN!',7)]]}),
V('ladang','',{...dgr('ladang',[[B.f0+.3,B.f0+2.3],[B.f1+.05,B.f1+1.9],[K.f2.tamat+.1,B.f3],[K.f3.tamat,B.f4],[K.f4.tamat,z.ladang]]),sari:{f0:null,f1:['Adik-adik, siapakah yang','berbunyi kok, kok, kok?'],f2:'Ayam jantan berkokok.',f3:'Anak ayam berbunyi ciap-ciap.',f4:'Ayam betina berbunyi kok-kok.'},lapis:[
 [K.f0.mula-.3,B.f1-.05,`${kilau(8,7,[8,3,92,30])}${tajuk('KOK, KOK, KOK!',8.4)}${di('left:2em;top:1.8em',pil('Aktiviti 2',MR,'font-size:2.7em'))}`],
 ...[['f2','AYAM JANTAN',MR,B.f3],['f3','ANAK AYAM',JG,B.f4],['f4','AYAM BETINA','#8a5228',z.ladang]].map(([k,n,w,e])=>[K[k].mula-.1,e-.05,di('left:2em;top:1.6em',pil(n,w,'font-size:3.6em'))])]}),
V('bahan','',{sari:{e1:'Jom hasilkan bunyi ayam!',e2:['Kita perlukan cawan kertas, benang kait,','klip kertas dan span nipis.']},lapis:[[m.bahan+.4,B.e2-.05,`${kilau(8,4,[8,3,92,30])}${tajuk('JOM HASILKAN BUNYI AYAM!',6.2)}`]]}),
langkah(1,'Tebuk dasar cawan kertas.<br>Masukkan benang.',di('right:2em;top:1.8em',pil('Minta bantuan guru',MR,'font-size:2.7em'))),langkah(2,'Ikat hujung benang<br>pada klip kertas.'),langkah(3,'Lembapkan<br>span nipis.'),langkah(4,'Kepitkan span<br>pada benang.'),langkah(5,'Sentapkan span<br>ke bawah.','',dgr('L5',[[K.g5.tamat,z.L5-.4]])),
V('cubaV','',{...dgr('cubaV',[[m.cubaV+.2,K.e3.mula]]),sari:{e3:'Wah, bunyinya seperti ayam!',e4:['Ulangi dengan pelbagai jenis benang,','saiz cawan dan cara sentapan.']}}),
V('kuizV','',{sari:{k1:['Cabaran saintis cilik!','Jom jawab kuiz.']},lapis:[[K.k1.mula-.2,z.kuizV,`${kilau(8,9,[6,3,94,28])}${tajuk('CABARAN SAINTIS CILIK!',6.8)}`]]}),
V('tutup','',{sari:{z1:'Wah! Hebatlah adik-adik hari ini!',z2:['Hari ini kita sudah belajar','mengenali tapak kaki haiwan,','meniru pergerakan haiwan dan menghasilkan','bunyi ayam menggunakan cawan kertas.'],z3:null},lapis:[
 [kt('z2',/^mengenali/i)-.2,kt('z2',/^meniru/i)-.3,di('left:2em;top:1.6em',pil('Kenal tapak kaki',HJ,'font-size:3.3em'))],[kt('z2',/^meniru/i)-.2,kt('z2',/^menghasilkan/i)-.3,di('left:2em;top:1.6em',pil('Tiru pergerakan haiwan',BR,'font-size:3.3em'))],[kt('z2',/^menghasilkan/i)-.2,B.z3-.1,di('left:2em;top:1.6em',pil('Hasilkan bunyi ayam',JG,'font-size:3.3em'))],
 [K.z3.mula-.15,B.z4-.05,`${kilau(10,5,[4,3,96,34])}${tajuk('TAHNIAH, PENYIASAT CILIK!',6.2)}`],
 [B.z4+.35,z.tutup+9,`${kilau(16,5,[3,3,97,46])}<div class="tajuk pop" style="top:.12em;font-size:9em">MISTERI ALAM RIMBA</div><div class="tengah" style="top:10.4em">${pil('BELAJAR • BERMAIN • MENEROKA',MR,'--l:.7s;font-size:4.2em')}</div>`,{kekal:1}]]})]}};
