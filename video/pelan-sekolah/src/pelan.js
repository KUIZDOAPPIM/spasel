// Ukuran diambil terus daripada pelan 2D (koordinat piksel pelan), 20 piksel = 1 unit 3D.
export const S=20,CX=985,CZ=750,X=p=>(p-CX)/S,Z=p=>(p-CZ)/S;
const U='#a3d6f8';
// id: [nama, [x0,y0,x1,y1], warna pelan, penerangan, bangunan, aras]
export const R={
 pos:['Pos Pengawal Keselamatan',[118,262,252,320],'#dddddf','Memantau keluar masuk ke kawasan sekolah','pos',0],
 garaj:['Garaj Kereta',[362,264,618,353],'#e9d8fb','Tempat meletakkan kenderaan','garaj',0],
 pramutiara:['Pramutiara',[94,521,330,722],'#cfcbfa','Kelas prasekolah','pramutiara',0],
 baharu:['Bilik Darjah Baharu',[116,952,300,1180],'#c9a0f7','Ruang tambahan untuk pembelajaran','baharu',0],
 spbt:['Bilik SPBT',[619,264,736,338],'#dcb878','Buku teks pinjaman untuk murid','atas1',0],
 pemulihan:['Bilik Pemulihan',[736,264,909,338],'#56c4f2','Menguasai asas membaca, menulis dan mengira','atas1',0],
 gerakan:['Bilik Gerakan',[619,338,909,412],'#f5b041','Merancang dan memantau program sekolah','atas1',0],
 kantin:['Kantin',[909,264,1122,412],'#fadcba','Tempat murid makan dan berehat','atas1',0],
 dapur:['Dapur',[1122,264,1243,338],'#fadcba','Menyediakan makanan kantin','atas1',0],
 kedai:['Kedai Buku',[1122,338,1243,412],'#fadcba','Alat tulis dan buku','atas1',0],
 ts25:['TS25',[1243,374,1292,412],'#ffffff','Di antara Kedai Buku dengan Kelas 1K','atas1',0],
 k1k:['Kelas 1K',[1292,264,1425,412],U,'Murid Tahun Satu','atas2',0],
 k1b:['Kelas 1B',[1425,264,1565,412],U,'Murid Tahun Satu','atas2',0],
 rbt:['Bilik RBT',[1565,264,1724,412],U,'Reka Bentuk dan Teknologi','atas2',0],
 pranilam:['Pranilam',[1724,264,1880,412],U,'Kelas prasekolah','atas2',0],
 laluan1:['Laluan Ganti Menunggu',[718,455,787,810],'#dedee2','Menghubungkan blok atas dengan blok utama','laluan',0],
 laluan2:['Laluan Ganti Menunggu',[1627,455,1695,810],'#dedee2','Menghubungkan blok atas dengan blok utama','laluan',0],
 wakaf:['Wakaf Rehat',[787,553,910,706],'#b0e673','Tempat redup untuk duduk berehat','wakaf',0],
 pejabat:['Pejabat',[410,807,718,985],'#f5b041','Pusat pentadbiran dan urusan sekolah','utama',1],
 k5k:['Kelas 5K',[784,851,923,985],U,'Murid Tahun Lima','utama',1],
 guru:['Bilik Guru',[923,851,1112,985],U,'Ruang kerja guru','utama',1],
 jqaf:['Bilik J-QAF',[1112,851,1280,985],U,'Jawi, al-Quran, bahasa Arab dan fardu ain','utama',1],
 k6k:['Kelas 6K',[1280,851,1447,985],U,'Murid Tahun Enam','utama',1],
 sains:['Makmal Sains',[1447,851,1620,985],'#e4f5a4','Menjalankan eksperimen','utama',1],
 sguru:['Bilik Selesa Guru',[1620,851,1788,985],'#fdf06c','Ruang rehat guru','utama',1],
 pss:['Pusat Sumber Sekolah',[410,807,718,985],'#2f7df3','Membaca dan mencari maklumat','utama',0],
 k2k:['Kelas 2K',[784,851,923,985],U,'Murid Tahun Dua','utama',0],
 k2d:['Kelas 2D',[923,851,1112,985],U,'Murid Tahun Dua','utama',0],
 k4k:['Kelas 4K',[1112,851,1280,985],U,'Murid Tahun Empat','utama',0],
 k3k:['Kelas 3K',[1280,851,1447,985],U,'Murid Tahun Tiga','utama',0],
 iqaf:['Bilik IQAF',[1447,851,1620,985],'#a6ea70','Ruang pembelajaran IQAF','utama',0],
 smurid:['Bilik Selesa Murid',[1620,851,1788,985],'#fdf06c','Ruang rehat murid','utama',0],
 tangga:['Tangga',[1442,729,1505,810],'#c3c3c8','Memudahkan pergerakan murid dan guru','utama',0],
 dewan:['Dewan Terbuka',[782,1053,1136,1204],'#cfcbfa','Perhimpunan, sukan dan majlis sekolah','dewan',0],
 komputer:['Makmal Komputer',[1274,1040,1787,1205],'#f2b070','Meneroka dunia digital','komputer',0],
 tapak:['Tapak Perhimpunan Kecemasan',[153,1228,1777,1335],'#c8271d','Bertenang, ikut arahan guru, dan berkumpul di sini','tapak',0]};
// petak seperti dalam pelan asal (baris atas/bawah dilukis berasingan)
const P2={pejabat:[410,807,718,903],pss:[410,903,718,985]};
for(const k of['k5k','guru','jqaf','k6k','sains','sguru']){const q=R[k][1];P2[k]=[q[0],851,q[2],915]}
for(const k of['k2k','k2d','k4k','k3k','iqaf','smurid']){const q=R[k][1];P2[k]=[q[0],915,q[2],985]}
export const petak=k=>P2[k]||R[k][1];
// lukis pelan 2D. c sudah diskalakan kepada koordinat pelan; aktif = id yang menyala
export function lukisPelan(c,{teks=true,aktif=[],garis=3}={}){
 const kt=(q,w,g=garis)=>{c.fillStyle=w;c.fillRect(q[0],q[1],q[2]-q[0],q[3]-q[1]);if(g){c.strokeStyle='#1d1d22';c.lineWidth=g;c.strokeRect(q[0],q[1],q[2]-q[0],q[3]-q[1])}};
 kt([619,412,1880,455],'#dedee2');kt([626,810,1788,851],'#dedee2');kt([561,743,627,807],'#dedee2');kt([720,851,784,985],U);
 for(const k in R)kt(petak(k),R[k][2]);kt([626,807,720,851],'#dedee2',0);c.beginPath();c.moveTo(626,807);c.lineTo(626,851);c.lineTo(720,851);c.stroke();
 c.beginPath();c.moveTo(848,553);c.lineTo(848,706);for(const[a,b,d,e]of[[1274,1075,1787,1075],[1274,1169,1787,1169],[1686,1040,1686,1205],[1735,1169,1735,1205]]){c.moveTo(a,b);c.lineTo(d,e)}c.stroke();
 if(teks){c.textAlign='center';c.textBaseline='middle';for(const k in R){const[n]=R[k],q=petak(k),w=q[2]-q[0],h=q[3]-q[1],tg=k.startsWith('laluan');let s=tg?22:k=='tapak'?64:30;c.fillStyle=k=='tapak'||k=='pss'?'#fff':'#16161a';const kata=n.replace('Kelas ','').toUpperCase();let L=[kata];c.font=`700 ${s}px Ou`;if(!tg&&c.measureText(kata).width>w-10&&kata.includes(' ')){const i=kata.lastIndexOf(' ');L=[kata.slice(0,i),kata.slice(i+1)]}
   const mx=Math.max(...L.map(l=>c.measureText(l).width));s=Math.min(s,s*((tg?h:w)-10)/mx,(tg?w:h)*.82/L.length);c.font=`700 ${s}px Ou`;c.save();c.translate((q[0]+q[2])/2,(q[1]+q[3])/2);if(tg)c.rotate(-Math.PI/2);L.forEach((l,i)=>c.fillText(l,0,(i-(L.length-1)/2)*s*1.05+s*.06));c.restore()}c.textBaseline='alphabetic'}
 for(const k of aktif){const q=petak(k);c.strokeStyle='#ff9d00';c.lineWidth=18;c.strokeRect(q[0]-4,q[1]-4,q[2]-q[0]+8,q[3]-q[1]+8)}}
